import { NitroModules } from 'react-native-nitro-modules';
import type { SkiaLayout } from './SkiaLayout.nitro';

const SkiaLayoutHybridObject =
  NitroModules.createHybridObject<SkiaLayout>('SkiaLayout');

export function multiply(a: number, b: number): number {
  return SkiaLayoutHybridObject.multiply(a, b);
}
