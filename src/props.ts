export type BoxLayout = {
  top?: number;
  left?: number;
  bottom?: number;
  right?: number;
};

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
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  justifyContent?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignContent?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'stretch'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
};
