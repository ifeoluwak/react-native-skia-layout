import { useContext, useLayoutEffect, useMemo, type ReactNode } from 'react';
import { LayoutContext } from './LayoutContext';
import { skiaLayoutNative } from './SkiaLayout.native';
import { Group, Rect } from '@shopify/react-native-skia';
import type { ContainerLayoutProps } from './props';
import { resolveBoxLayout, resolvePosition, resolveDirection } from './helpers';

export default function FlexLayout({
  direction = 'row',
  flex,
  flexGrow,
  flexShrink,
  flexBasis,
  left,
  top,
  right,
  bottom,
  width,
  height,
  gap,
  wrap,
  justifyContent,
  alignContent,
  alignItems,
  padding,
  margin,
  position,
  debug = false,
  debugColor = 'rgba(255,0,0,0.2)',
  children,
}: ContainerLayoutProps & { children: ReactNode } & {
  debug?: boolean;
  debugColor?: string;
}) {
  const { ref, requestLayout, version } = useContext(LayoutContext);
  const self = useMemo(() => skiaLayoutNative.createNode(), []);
  // console.log('self in flex direction', self);

  useLayoutEffect(() => {
    if (ref) {
      ref.insertChild(self);
      requestLayout();
    }
    return () => ref?.removeChild(self);
  }, [self, ref, requestLayout]);

  useLayoutEffect(() => {
    if (self) {
      if (direction !== undefined) {
        self.setLayoutDirection(resolveDirection(direction));
      }
      if (flex !== undefined) {
        self.setFlex(flex);
      }
      if (flexGrow !== undefined) {
        self.setFlexGrow(flexGrow);
      }
      if (flexShrink !== undefined) {
        self.setFlexShrink(flexShrink);
      }
      if (flexBasis !== undefined) {
        self.setFlexBasis(flexBasis);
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
      if (width !== undefined) {
        self.setWidth(width);
      }
      if (height !== undefined) {
        self.setHeight(height);
      }
      if (gap !== undefined) {
        self.setGap(gap);
      }
      if (wrap !== undefined) {
        self.setWrap(wrap);
      }
      if (justifyContent !== undefined) {
        self.setJustifyContent(justifyContent);
      }
      if (alignContent !== undefined) {
        self.setAlignContent(alignContent);
      }
      if (alignItems !== undefined) {
        self.setAlignItems(alignItems);
      }
      if (padding !== undefined) {
        self.setLayoutPadding(resolveBoxLayout(padding));
      }
      if (margin !== undefined) {
        self.setLayoutMargin(resolveBoxLayout(margin));
      }
      if (position !== undefined) {
        self.setLayoutPosition(resolvePosition(position));
      }
      requestLayout();
    }
  }, [
    alignContent,
    alignItems,
    bottom,
    direction,
    flex,
    flexBasis,
    flexGrow,
    flexShrink,
    gap,
    height,
    justifyContent,
    left,
    margin,
    padding,
    position,
    right,
    self,
    top,
    width,
    wrap,
    requestLayout,
  ]);

  const layout = self?.getComputedLayout();

  // console.log('flex direction', layout);

  return (
    <Group transform={[{ translateX: layout?.x }, { translateY: layout?.y }]}>
      {debug && (
        <Rect
          x={0}
          y={0}
          width={layout.width}
          height={layout.height}
          color={debugColor}
          style="stroke"
          strokeWidth={1}
        />
      )}
      <LayoutContext.Provider value={{ ref: self, requestLayout, version }}>
        {children}
      </LayoutContext.Provider>
    </Group>
  );
}
