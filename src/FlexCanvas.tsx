import { useRef, useCallback, useState, useLayoutEffect, useMemo } from 'react';
import { Canvas, type CanvasProps } from '@shopify/react-native-skia';

import { LayoutContext } from './LayoutContext';
import type { SkiaNode } from './SkiaLayout.nitro';
import { skiaLayoutNative } from './SkiaLayout.native';

export default function FlexCanvas(
  props: CanvasProps & { width: number; height: number }
) {
  const scheduledRef = useRef(false);
  const [version, forceUpdate] = useState(0);

  const self = useMemo(() => skiaLayoutNative.createNode(), []);

  const requestLayout = useCallback(() => {
    if (scheduledRef.current) return;

    scheduledRef.current = true;

    requestAnimationFrame(() => {
      scheduledRef.current = false;

      if (self) {
        skiaLayoutNative.calculateLayout(self);
      }

      forceUpdate((v) => v + 1);
    });
  }, [self]);

  useLayoutEffect(() => {
    if (self && props.width && props.height) {
      self.setWidth(props.width);
      self.setHeight(props.height);
      requestLayout();
    }
  }, [self, props.width, props.height, requestLayout]);

  const register = useCallback((node: SkiaNode, parent: SkiaNode) => {
    parent.insertChild(node);
  }, []);

  return (
    <Canvas {...props}>
      <LayoutContext value={{ register, ref: self, requestLayout, version }}>
        {props.children}
      </LayoutContext>
    </Canvas>
  );
}
