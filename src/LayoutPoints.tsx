import {
  Group,
  Points,
  Rect,
  type PointsProps,
} from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition } from './helpers';

export default function LayoutPoints(
  props: Pick<PointsProps, 'points' | 'mode' | 'color' | 'strokeWidth'> &
    Omit<
      NodeLayoutProps,
      | 'flex'
      | 'flexGrow'
      | 'flexShrink'
      | 'flexBasis'
      | 'width'
      | 'height'
      | 'padding'
    > & { debug?: boolean; debugColor?: string }
) {
  const { ref, requestLayout, version } = useContext(LayoutContext);
  const self = useMemo(() => skiaLayoutNative.createNode(), []);

  const { points, margin, position, left, top, right, bottom } = props;

  useLayoutEffect(() => {
    if (ref) {
      ref.insertChild(self);
      requestLayout();
    }
    return () => ref?.removeChild(self);
  }, [self, ref, requestLayout]);

  useLayoutEffect(() => {
    if (self && points) {
      if (points.length > 0) {
        const minX = Math.min(...points.map((p) => p.x));
        const maxX = Math.max(...points.map((p) => p.x));

        const minY = Math.min(...points.map((p) => p.y));
        const maxY = Math.max(...points.map((p) => p.y));

        const width = maxX - minX;
        const height = maxY - minY;

        self.setWidth(width);
        self.setHeight(height);
      }

      if (margin !== undefined) {
        self.setLayoutMargin(resolveBoxLayout(margin));
      }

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
      requestLayout();
    }
  }, [self, points, margin, position, left, top, right, bottom, requestLayout]);

  const layout = self?.getComputedLayout() ?? {
    x: 0,
    y: 0,
  };

  if (!points || version === 0) {
    return null;
  }

  // console.log('layout version', version);

  // console.log('layout path', layout);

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
      <Points {...props} />
    </Group>
  );
}
