import {
  Group,
  Path,
  Rect,
  Skia,
  type PathProps,
} from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition } from './helpers';

export default function LayoutPath(
  props: Pick<PathProps, 'path' | 'color' | 'strokeWidth'> &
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

  const { path, position, left, top, right, bottom, margin } = props;

  useLayoutEffect(() => {
    if (ref) {
      ref.insertChild(self);
      requestLayout();
    }
    return () => ref?.removeChild(self);
  }, [self, ref, requestLayout]);

  useLayoutEffect(() => {
    if (self && path) {
      if (typeof path === 'string') {
        const skpath = Skia.Path.MakeFromSVGString(path);
        if (skpath) {
          self.setWidth(skpath.getBounds().width);
          self.setHeight(skpath.getBounds().height);
        }
      } else {
        self.setWidth(path.getBounds().width);
        self.setHeight(path.getBounds().height);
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
  }, [self, path, position, left, top, right, bottom, margin, requestLayout]);

  const layout = self?.getComputedLayout() ?? {
    x: 0,
    y: 0,
  };

  if (!path || version === 0) {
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
      <Path {...props} />
    </Group>
  );
}
