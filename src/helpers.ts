import { LayoutDirection, LayoutPosition, type BoxLayout } from './SkiaLayout.nitro';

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
