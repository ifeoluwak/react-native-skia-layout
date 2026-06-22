import type {
  AlignContentType,
  AlignItemsType,
  BoxLayout,
  FlexWrapType,
  JustifyContentType,
} from './SkiaLayout.nitro';

export type NodeLayoutProps = {
  flex?: number;

  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: number;

  width?: number;
  height?: number;

  margin?: number | BoxLayout;
  padding?: number | BoxLayout;

  position?: 'relative' | 'absolute' | 'static';

  left?: number;
  top?: number;
  right?: number;
  bottom?: number;
};

export type ContainerLayoutProps = NodeLayoutProps & {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  gap?: number;
  wrap?: FlexWrapType;
  justifyContent?: JustifyContentType;
  alignContent?: AlignContentType;
  alignItems?: AlignItemsType;
};
