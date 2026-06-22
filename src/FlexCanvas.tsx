import {
  type ReactNode,
  useRef,
  useCallback,
  useState,
  useLayoutEffect,
  useMemo,
} from 'react';
import { Canvas } from '@shopify/react-native-skia';

import { LayoutContext } from './LayoutContext';
import type { SkiaNode } from './SkiaLayout.nitro';
import { skiaLayoutNative } from './SkiaLayout.native';

let start;

export default function FlexCanvas({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children?: ReactNode;
  // style?: ViewStyle;
  // ref?: Ref<SkiaView>;
}) {
  const scheduledRef = useRef(false);
  const [version, forceUpdate] = useState(0);

  const self = useMemo(() => skiaLayoutNative.createNode(), []);

  const requestLayout = useCallback(() => {
    if (scheduledRef.current) return;

    scheduledRef.current = true;

    // requestAnimationFrame

    // requestAnimationFrame((timeStamp) => {
    //  if (start === undefined) {
    //     start = timeStamp;
    //  }
    //  const elapsed = timeStamp - start;

    //  console.log('elapsed', elapsed);

    //   scheduledRef.current = false;

    //   if (self) {
    //     console.log('calculateLayout called');
    //     skiaLayoutNative.calculateLayout(self);
    //   }

    //   forceUpdate((v) => v + 1);
    // });

    queueMicrotask(() => {
      scheduledRef.current = false;

      if (self) {
        console.log('calculateLayout called');
        skiaLayoutNative.calculateLayout(self);
      }

      forceUpdate((v) => v + 1);
    });
  }, [self]);

  useLayoutEffect(() => {
    if (self && width && height) {
      self.setWidth(width);
      self.setHeight(height);
    }
  }, []);

  const register = useCallback((node: SkiaNode, parent: SkiaNode) => {
    console.log('git here 1111');
    parent.insertChild(node);
  }, []);

  // console.log('rootRef', rootRef.current);

  const layout = self?.getComputedLayout() ?? {
    x: 0,
    y: 0,
    width,
    height,
  };

  // console.log('layout --->', layout);

  return (
    <Canvas
      style={{
        width: width,
        height: height,
        backgroundColor: 'gold',
      }}
    >
      <LayoutContext value={{ register, ref: self, requestLayout, version }}>
        {children}
      </LayoutContext>
    </Canvas>
  );
}
