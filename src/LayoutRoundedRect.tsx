import {
  Group,
  RoundedRect,
  type RoundedRectProps,
} from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition } from './helpers';

export default function LayoutRoundedRect(
  props: RoundedRectProps &
    Omit<
      NodeLayoutProps,
      'width' | 'height' | 'padding' | 'flexGrow' | 'flexShrink' | 'flexBasis'
    >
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
      if ('width' in props && 'height' in props) {
        self.setWidth(props.width);
        self.setHeight(props.height);
      } else if ('rect' in props && 'rect' in props.rect) {
        self.setWidth(props.rect.rect.width);
        self.setHeight(props.rect.rect.height);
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

  if (version === 0) {
    return null;
  }

  if ('rect' in props && 'rect' in props.rect) {
    return (
      <Group transform={[{ translateX: layout.x }, { translateY: layout.y }]}>
        <RoundedRect
          {...props}
          rect={{
            ...props.rect,
            rect: {
              x: 0,
              y: 0,
              width: layout.width,
              height: layout.height,
            },
          }}
        />
      </Group>
    );
  }
  return (
    <Group transform={[{ translateX: layout.x }, { translateY: layout.y }]}>
      <RoundedRect {...props} width={layout.width} height={layout.height} />
    </Group>
  );
}
