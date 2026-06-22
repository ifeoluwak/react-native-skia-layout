import {
  Group,
  Paragraph,
  Skia,
  TextAlign,
  type SkParagraphBuilder,
  type SkParagraphStyle,
  type SkTextStyle,
  type SkTypefaceFontProvider,
} from '@shopify/react-native-skia';
import { useContext, useLayoutEffect, useMemo } from 'react';
import { skiaLayoutNative } from './SkiaLayout.native';
import { LayoutContext } from './LayoutContext';
import type { NodeLayoutProps } from './props';
import {
  horizontalInset,
  resolveBoxLayout,
  resolvePosition,
  verticalInset,
} from './helpers';

export default function LayoutParagraph(
  props: {
    text: string;
    paraStyle?: SkParagraphStyle;
    textStyle?: SkTextStyle;
    customFont?: SkTypefaceFontProvider;
  } & Omit<NodeLayoutProps, 'flexGrow' | 'flexShrink' | 'flexBasis'>
) {
  const { ref, requestLayout } = useContext(LayoutContext);
  const self = useMemo(() => skiaLayoutNative.createNode(), []);

  const parentWidth = ref?.getComputedLayout().width ?? 0;

  // Text lays out in the content box: parent minus margin (outside) and padding (inside).
  const borderBoxWidth = parentWidth;
  const contentWidth = borderBoxWidth - horizontalInset(props.padding); // where to draw the text
  const paddingLeft =
    typeof props.padding === 'number'
      ? props.padding
      : (props.padding?.left ?? 0);
  const paddingTop =
    typeof props.padding === 'number'
      ? props.padding
      : (props.padding?.top ?? 0);

  const paragraph = useMemo(() => {
    if (contentWidth <= 0) {
      return null;
    }

    let resolvedParagraph: SkParagraphBuilder | null = null;
    if (props.customFont) {
      resolvedParagraph = Skia.ParagraphBuilder.Make(
        props.paraStyle ?? { textAlign: TextAlign.Left },
        props.customFont
      );
    } else {
      resolvedParagraph = Skia.ParagraphBuilder.Make(
        props.paraStyle ?? { textAlign: TextAlign.Left }
      );
    }

    const para = resolvedParagraph
      .pushStyle(props.textStyle ?? {})
      .addText(props.text)
      .build();

    para.layout(contentWidth);
    return para;
  }, [
    contentWidth,
    props.paraStyle,
    props.text,
    props.textStyle,
    props.customFont,
  ]);

  useLayoutEffect(() => {
    if (ref) {
      ref.insertChild(self);
      requestLayout();
    }
  }, [self, ref, requestLayout]);

  useLayoutEffect(() => {
    if (!self) {
      return;
    }

    if (paragraph) {
      self.setWidth(borderBoxWidth);
      self.setHeight(paragraph.getHeight() + verticalInset(props.padding)); // verticalInset is needed to account for the padding
    }

    if (props.flex !== undefined) {
      self.setFlex(props.flex);
    }

    if (props.padding !== undefined) {
      self.setLayoutPadding(resolveBoxLayout(props.padding)); // optional, won't change anything visually
    }
    if (props.margin !== undefined) {
      self.setLayoutMargin(resolveBoxLayout(props.margin));
    }
    if (props.position !== undefined) {
      self.setLayoutPosition(resolvePosition(props.position));
    }
    if (props.left !== undefined) {
      self.setLeft(props.left);
    }
    if (props.top !== undefined) {
      self.setTop(props.top);
    }
    if (props.right !== undefined) {
      self.setRight(props.right);
    }
    if (props.bottom !== undefined) {
      self.setBottom(props.bottom);
    }

    requestLayout();
  }, [self, props, paragraph, borderBoxWidth, requestLayout]);

  const layout = self?.getComputedLayout() ?? {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  };

  return (
    <Group transform={[{ translateX: layout.x }, { translateY: layout.y }]}>
      <Paragraph
        paragraph={paragraph}
        x={paddingLeft} // yoga cannot handle padding visually, so we need to subtract the padding from the x coordinate
        y={paddingTop}
        width={contentWidth}
      />
    </Group>
  );
}
