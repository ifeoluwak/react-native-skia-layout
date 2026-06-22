import type { HybridObject } from 'react-native-nitro-modules';

export interface SkiaLayout extends HybridObject<{
  ios: 'c++';
  android: 'c++';
}> {
  createNode(): SkiaNode;
  calculateLayout(rootNode: SkiaNode): void;
}

export type BoxLayout = {
  top?: number;
  left?: number;
  bottom?: number;
  right?: number;
};

export type NodeComputedLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export enum LayoutDirection {
  ROW,
  COLUMN,
  ROW_REVERSE,
  COLUMN_REVERSE,
}
export enum LayoutPosition {
  ABSOLUTE,
  RELATIVE,
  STATIC,
}
export enum FlexWrapType {
  NO_WRAP,
  WRAP,
  WRAP_REVERSE,
}
export enum JustifyContentType {
  FLEX_START,
  FLEX_END,
  CENTER,
  SPACE_BETWEEN,
  SPACE_AROUND,
  SPACE_EVENLY,
}

export enum AlignContentType {
  FLEX_START,
  FLEX_END,
  CENTER,
  STRETCH,
  SPACE_BETWEEN,
  SPACE_AROUND,
  SPACE_EVENLY,
}

export enum AlignItemsType {
  FLEX_START,
  FLEX_END,
  CENTER,
  STRETCH,
  BASELINE,
}

export interface SkiaNode extends HybridObject<{
  ios: 'c++';
  android: 'c++';
}> {
  insertChild(child: SkiaNode): void;
  removeChild(child: SkiaNode): void;
  setFlex(n: number): void;
  setFlexGrow(n: number): void;
  setFlexShrink(n: number): void;
  setFlexBasis(n: number): void;
  setLeft(n: number): void;
  setTop(n: number): void;
  setRight(n: number): void;
  setBottom(n: number): void;
  setMeasuredSize(width: number, height: number): void;
  setLayoutDirection(dir: LayoutDirection): void;
  setLayoutPadding(p: BoxLayout): void;
  setLayoutMargin(m: BoxLayout): void;
  setLayoutPosition(p: LayoutPosition): void;
  setGap(gap: number): void;
  setWidth(w: number): void;
  setHeight(h: number): void;
  setWrap(w: FlexWrapType): void;
  setJustifyContent(type: JustifyContentType): void;
  setAlignContent(type: AlignContentType): void;
  setAlignItems(type: AlignItemsType): void;
  getComputedLayout(): NodeComputedLayout;
}
