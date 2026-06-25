import {
  Circle,
  Group,
  Rect,
  type CircleProps,
} from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition } from './helpers';

export default function LayoutCircle(
  props: CircleProps &
    Omit<
      NodeLayoutProps,
      | 'width'
      | 'height'
      | 'flex'
      | 'flexGrow'
      | 'flexShrink'
      | 'flexBasis'
      | 'padding'
    > & { debug?: boolean; debugColor?: string }
) {
  const { ref, requestLayout, version } = useContext(LayoutContext);
  const self = useMemo(() => skiaLayoutNative.createNode(), []);

  const { r, color, position, left, top, right, bottom, margin } = props;

  useLayoutEffect(() => {
    if (ref) {
      ref.insertChild(self);
      requestLayout();
    }
    return () => ref?.removeChild(self);
  }, [self, ref, requestLayout]);

  useLayoutEffect(() => {
    if (self) {
      if (position !== undefined) {
        self.setLayoutPosition(resolvePosition(position));
      }
      if (left !== undefined) {
        self.setLeft(left);
      }
      if (top !== undefined) {
        self.setTop(top);
      }
      if (right !== undefined) {
        self.setRight(right);
      }
      if (bottom !== undefined) {
        self.setBottom(bottom);
      }
      if (r) {
        self.setWidth(2 * r);
        self.setHeight(2 * r);
      }
      if (margin !== undefined) {
        self.setLayoutMargin(resolveBoxLayout(margin));
      }
      requestLayout();
    }
  }, [self, r, margin, position, left, top, right, bottom, requestLayout]);

  const layout = self?.getComputedLayout() ?? {
    x: 0,
    y: 0,
  };

  if (!r || version === 0) {
    return null;
  }

  return (
    <Group transform={[{ translateX: layout.x }, { translateY: layout.y }]}>
      {props?.debug && (
        <Rect
          x={0}
          y={0}
          width={layout.width}
          height={layout.height}
          color={props?.debugColor ?? 'rgba(255,0,0,0.2)'}
          style="stroke"
          strokeWidth={1}
        />
      )}
      <Circle cx={r} cy={r} r={r} color={color} />
    </Group>
  );
}
