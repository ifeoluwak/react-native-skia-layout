import {
  AlignContentType,
  AlignItemsType,
  FlexWrapType,
  JustifyContentType,
  LayoutDirection,
  LayoutPosition,
} from './SkiaLayout.nitro';
import type { BoxLayout, ContainerLayoutProps } from './props';

export function horizontalInset(box?: BoxLayout | number) {
  if (typeof box === 'number') {
    return box * 2;
  }
  return (box?.left ?? 0) + (box?.right ?? 0);
}

export function verticalInset(box?: BoxLayout | number) {
  if (typeof box === 'number') {
    return box * 2;
  }
  return (box?.top ?? 0) + (box?.bottom ?? 0);
}

export function resolvePosition(position?: 'relative' | 'absolute' | 'static') {
  if (position === 'relative') {
    return LayoutPosition.RELATIVE;
  } else if (position === 'absolute') {
    return LayoutPosition.ABSOLUTE;
  } else {
    return LayoutPosition.STATIC;
  }
}

export function resolveBoxLayout(boxInsets: number | BoxLayout) {
  return typeof boxInsets === 'number'
    ? {
        left: boxInsets,
        top: boxInsets,
        right: boxInsets,
        bottom: boxInsets,
      }
    : boxInsets;
}

export function resolveDirection(
  direction: 'row' | 'column' | 'row-reverse' | 'column-reverse'
) {
  if (direction === 'row') {
    return LayoutDirection.ROW;
  } else if (direction === 'column') {
    return LayoutDirection.COLUMN;
  } else if (direction === 'row-reverse') {
    return LayoutDirection.ROW_REVERSE;
  } else if (direction === 'column-reverse') {
    return LayoutDirection.COLUMN_REVERSE;
  }
  return LayoutDirection.ROW;
}

export function resolveWrap(wrap: NonNullable<ContainerLayoutProps['wrap']>) {
  if (wrap === 'nowrap') {
    return FlexWrapType.NO_WRAP;
  } else if (wrap === 'wrap-reverse') {
    return FlexWrapType.WRAP_REVERSE;
  }
  return FlexWrapType.WRAP;
}

export function resolveJustifyContent(
  justifyContent: NonNullable<ContainerLayoutProps['justifyContent']>
) {
  switch (justifyContent) {
    case 'flex-end':
      return JustifyContentType.FLEX_END;
    case 'center':
      return JustifyContentType.CENTER;
    case 'space-between':
      return JustifyContentType.SPACE_BETWEEN;
    case 'space-around':
      return JustifyContentType.SPACE_AROUND;
    case 'space-evenly':
      return JustifyContentType.SPACE_EVENLY;
    default:
      return JustifyContentType.FLEX_START;
  }
}

export function resolveAlignContent(
  alignContent: NonNullable<ContainerLayoutProps['alignContent']>
) {
  switch (alignContent) {
    case 'flex-end':
      return AlignContentType.FLEX_END;
    case 'center':
      return AlignContentType.CENTER;
    case 'stretch':
      return AlignContentType.STRETCH;
    case 'space-between':
      return AlignContentType.SPACE_BETWEEN;
    case 'space-around':
      return AlignContentType.SPACE_AROUND;
    case 'space-evenly':
      return AlignContentType.SPACE_EVENLY;
    default:
      return AlignContentType.FLEX_START;
  }
}

export function resolveAlignItems(
  alignItems: NonNullable<ContainerLayoutProps['alignItems']>
) {
  switch (alignItems) {
    case 'flex-end':
      return AlignItemsType.FLEX_END;
    case 'center':
      return AlignItemsType.CENTER;
    case 'stretch':
      return AlignItemsType.STRETCH;
    case 'baseline':
      return AlignItemsType.BASELINE;
    default:
      return AlignItemsType.FLEX_START;
  }
}
