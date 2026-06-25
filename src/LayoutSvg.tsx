import {
  Group,
  ImageSVG,
  Rect,
  type ImageSVGProps,
} from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition } from './helpers';

export default function LayoutSvg(
  props: Omit<ImageSVGProps, 'x' | 'y'> &
    Omit<
      NodeLayoutProps,
      'width' | 'height' | 'padding' | 'flexGrow' | 'flexShrink' | 'flexBasis'
    > & { debug?: boolean; debugColor?: string }
) {
  const { ref, requestLayout, version } = useContext(LayoutContext);
  const self = useMemo(() => skiaLayoutNative.createNode(), []);

  useLayoutEffect(() => {
    if (ref) {
      ref.insertChild(self);
      requestLayout();
    }
    return () => ref?.removeChild(self);
  }, [self, ref, requestLayout]);

  useLayoutEffect(() => {
    if (self) {
      if (props.svg?.__typename__ === 'SVG') {
        self.setWidth(props.svg.width());
        self.setHeight(props.svg.height());
      } else if (props.rect) {
        self.setWidth(props.rect.width);
        self.setHeight(props.rect.height);
      } else if (props.width && props.height) {
        self.setWidth(props.width);
        self.setHeight(props.height);
      }

      if (props.flex !== undefined) {
        self.setFlex(props.flex);
      }

      if (props.position !== undefined) {
        self.setLayoutPosition(resolvePosition(props.position));
      }
      if (props.left !== undefined) {
        self.setLeft(props.left);
      }
      if (props.top !== undefined) {
        self.setTop(props.top);
      }
      if (props.right !== undefined) {
        self.setRight(props.right);
      }
      if (props.bottom !== undefined) {
        self.setBottom(props.bottom);
      }
      if (props.margin !== undefined) {
        self.setLayoutMargin(resolveBoxLayout(props.margin));
      }
      requestLayout();
    }
  }, [self, props, requestLayout]);

  const layout = self?.getComputedLayout() ?? {
    x: 0,
    y: 0,
  };

  //   console.log('layout rect', layout);

  if (!props.svg || version === 0) {
    return null;
  }

  return (
    <Group transform={[{ translateX: layout.x }, { translateY: layout.y }]}>
      {props.debug && (
        <Rect
          x={0}
          y={0}
          width={layout.width}
          height={layout.height}
          color={props.debugColor ?? 'rgba(255,0,0,0.2)'}
          style="stroke"
          strokeWidth={1}
        />
      )}
      <ImageSVG
        {...props}
        x={0}
        y={0}
        width={layout.width}
        height={layout.height}
      />
    </Group>
  );
}
