import { NitroModules } from 'react-native-nitro-modules';
import type { SkiaLayout } from './SkiaLayout.nitro';

export const skiaLayoutNative =
  NitroModules.createHybridObject<SkiaLayout>('SkiaLayout');
