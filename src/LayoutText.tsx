import { Group, Rect, Text, type TextProps } from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition } from './helpers';

export default function LayoutText(
  props: Omit<TextProps, 'x' | 'y'> &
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
      if (props.text && props.font) {
        const bounds = props.paint
          ? props.font?.measureText(props.text, props.paint)
          : props.font?.measureText(props.text);
        if (bounds) {
          self.setWidth(bounds.width);
          self.setHeight(bounds.height);
        }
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

  if (!props.text || !props.font) {
    return null;
  }

  const layout = self?.getComputedLayout() ?? {
    x: 0,
    y: 0,
  };

  if (!props.text || !props.font || version === 0) {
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
          color={props.debugColor}
          style="stroke"
          strokeWidth={1}
        />
      )}
      <Text {...props} x={0} y={layout.height} />
    </Group>
  );
}
