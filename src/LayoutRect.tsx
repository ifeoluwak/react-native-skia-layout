import { Group, Rect, type RectProps } from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition } from './helpers';

export default function LayoutRect(
  props: RectProps &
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
      if ('rect' in props) {
        if (props.rect) {
          self.setWidth(props.rect.width);
          self.setHeight(props.rect.height);
        }
      } else if ('width' in props || 'height' in props) {
        if (props.width !== undefined) self.setWidth(props.width);
        if (props.height !== undefined) self.setHeight(props.height);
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

  return (
    <Group transform={[{ translateX: layout.x }, { translateY: layout.y }]}>
      <Rect {...props} width={layout.width} height={layout.height} />
    </Group>
  );
}
