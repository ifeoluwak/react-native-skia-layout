import { createContext } from 'react';
import type { SkiaNode } from './SkiaLayout.nitro';

export const LayoutContext = createContext<{
  ref: SkiaNode | null;
  register?: (node: SkiaNode, parent: SkiaNode) => void;
  requestLayout: () => void;
  version: number; // force re-render of the children
}>({ ref: null, register: undefined, requestLayout: () => {}, version: 0 });
