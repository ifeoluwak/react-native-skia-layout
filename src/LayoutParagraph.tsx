import {
  Group,
  Paragraph,
  Rect,
  Skia,
  TextAlign,
  type SkParagraph,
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

const INTRINSIC_MEASURE_WIDTH = 100_000;

type ParagraphMeasurement = {
  paragraph: SkParagraph;
  borderBoxWidth: number;
  contentWidth: number;
  height: number;
  useFlexWidth: boolean;
};

function buildParagraph(
  text: string,
  paraStyle: SkParagraphStyle | undefined,
  textStyle: SkTextStyle | undefined,
  customFont: SkTypefaceFontProvider | undefined
): SkParagraph {
  let builder: SkParagraphBuilder;
  if (customFont) {
    builder = Skia.ParagraphBuilder.Make(
      paraStyle ?? { textAlign: TextAlign.Left },
      customFont
    );
  } else {
    builder = Skia.ParagraphBuilder.Make(
      paraStyle ?? { textAlign: TextAlign.Left }
    );
  }

  return builder
    .pushStyle(textStyle ?? {})
    .addText(text)
    .build();
}

function measureParagraph(
  text: string,
  paraStyle: SkParagraphStyle | undefined,
  textStyle: SkTextStyle | undefined,
  customFont: SkTypefaceFontProvider | undefined,
  borderBoxWidth: number,
  padH: number,
  padV: number
): ParagraphMeasurement {
  const paragraph = buildParagraph(text, paraStyle, textStyle, customFont);
  const contentWidth = Math.max(0, borderBoxWidth - padH);

  if (contentWidth > 0) {
    paragraph.layout(contentWidth);
  }

  return {
    paragraph,
    borderBoxWidth,
    contentWidth,
    height: paragraph.getHeight() + padV,
    useFlexWidth: false,
  };
}

function measureShrinkWrap(
  text: string,
  paraStyle: SkParagraphStyle | undefined,
  textStyle: SkTextStyle | undefined,
  customFont: SkTypefaceFontProvider | undefined,
  padH: number,
  padV: number,
  parentWidth: number
): ParagraphMeasurement {
  const paragraph = buildParagraph(text, paraStyle, textStyle, customFont);
  paragraph.layout(INTRINSIC_MEASURE_WIDTH);

  // has to be max of parent width
  const contentWidth = Math.min(parentWidth, paragraph.getLongestLine());
  const borderBoxWidth = contentWidth + padH;

  return {
    paragraph,
    borderBoxWidth,
    contentWidth,
    height: paragraph.getHeight() + padV,
    useFlexWidth: false,
  };
}

export default function LayoutParagraph2(
  props: {
    text: string;
    paraStyle?: SkParagraphStyle;
    textStyle?: SkTextStyle;
    customFont?: SkTypefaceFontProvider;
  } & Omit<NodeLayoutProps, 'flexGrow' | 'flexShrink' | 'flexBasis'> & {
      debug?: boolean;
      debugColor?: string;
    }
) {
  const { ref, requestLayout, version } = useContext(LayoutContext);
  const self = useMemo(() => skiaLayoutNative.createNode(), []);

  const parentWidth = ref?.getComputedLayout().width ?? 0;
  const allocatedWidth = self.getComputedLayout().width;

  const padH = horizontalInset(props.padding);
  const padV = verticalInset(props.padding);
  const paddingBox = resolveBoxLayout(props.padding ?? 0);
  const paddingLeft = paddingBox.left ?? 0;
  const paddingTop = paddingBox.top ?? 0;

  const measurement = useMemo((): ParagraphMeasurement | null => {
    const { text, paraStyle, textStyle, customFont, width, flex } = props;

    if (width !== undefined) {
      return measureParagraph(
        text,
        paraStyle,
        textStyle,
        customFont,
        width,
        padH,
        padV
      );
    }

    if (flex !== undefined) {
      if (allocatedWidth <= 0) {
        return null;
      }

      return {
        ...measureParagraph(
          text,
          paraStyle,
          textStyle,
          customFont,
          allocatedWidth,
          padH,
          padV
        ),
        useFlexWidth: true,
      };
    }

    if (allocatedWidth > 0) {
      return measureParagraph(
        text,
        paraStyle,
        textStyle,
        customFont,
        allocatedWidth,
        padH,
        padV
      );
    }

    if (parentWidth > 0) {
      return measureParagraph(
        text,
        paraStyle,
        textStyle,
        customFont,
        parentWidth,
        padH,
        padV
      );
    }

    return measureShrinkWrap(
      text,
      paraStyle,
      textStyle,
      customFont,
      padH,
      padV,
      parentWidth
    );
  }, [allocatedWidth, parentWidth, padH, padV, props]);

  useLayoutEffect(() => {
    if (ref) {
      ref.insertChild(self);
      requestLayout();
    }
    return () => ref?.removeChild(self);
  }, [self, ref, requestLayout]);

  useLayoutEffect(() => {
    if (!self) {
      return;
    }

    if (props.flex !== undefined) {
      self.setFlex(props.flex);
    }

    if (measurement) {
      if (!measurement.useFlexWidth) {
        self.setWidth(measurement.borderBoxWidth);
      }
    //   console.log('setting height --->', measurement.height);
      self.setHeight(measurement.height);
    }

    if (props.padding !== undefined) {
      self.setLayoutPadding(resolveBoxLayout(props.padding));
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
  }, [self, props, measurement, requestLayout]);

  const layout = self.getComputedLayout() ?? {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  };

//   console.log('measurement', measurement);

  if (!measurement || version === 0) {
    return null;
  }

  return (
    <Group transform={[{ translateX: layout.x }, { translateY: layout.y }]}>
      {props.debug && (
        <Rect
          x={0}
          y={0}
          width={layout.width}
          height={layout.height}
          color={props.debugColor ?? 'rgba(255,0,0,0.2)'}
          style="stroke"
          strokeWidth={1}
        />
      )}
      {measurement && (
        <Paragraph
          paragraph={measurement.paragraph}
          x={paddingLeft}
          y={paddingTop}
          width={measurement.contentWidth}
        />
      )}
    </Group>
  );
}
