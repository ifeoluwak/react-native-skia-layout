import { Text, View, StyleSheet, Platform, Button } from 'react-native';
import {
  FlexCanvas,
  FlexLayout,
  LayoutCircle,
  LayoutImage,
  LayoutOval,
  LayoutParagraph,
  LayoutParagraph2,
  LayoutPath,
  LayoutRect,
  LayoutRoundedRect,
  LayoutSvg,
  LayoutText,
} from 'react-native-skia-layout';
import {
  AlignItemsType,
  FlexWrapType,
  JustifyContentType,
  LayoutDirection,
  LayoutPosition,
} from '../../src/SkiaLayout.nitro';
import {
  Canvas,
  Circle,
  matchFont,
  Oval,
  TextDirection,
  useImage,
  useSVG,
  vec,
} from '@shopify/react-native-skia';
import LayoutPoints from '../../src/LayoutPoints';
import { useState } from 'react';

const size = 50;
const r = size * 0.2;

const rrct = {
  rect: { x: 0, y: 0, width: size, height: size },
  topLeft: { x: 0, y: 0 },
  topRight: { x: r, y: r },
  bottomRight: { x: 0, y: 0 },
  bottomLeft: { x: r, y: r },
};

export default function App() {
  const [showBoxType, setShowBoxType] = useState<
    'row' | 'column' | 'row-column' | 'row-wrap' | 'absolute' | 'text-box'
  >('row');

  // const image = useImage(require('./profile.jpg'));

  // const svg = useSVG(require('./Ghostscript_Tiger.svg'));

  return (
    <View style={styles.container}>
      {showBoxType === 'row' && <RowBox />}
      {showBoxType === 'column' && <ColumnBox />}
      {showBoxType === 'row-column' && <RowColumnBox />}
      {showBoxType === 'row-wrap' && <RowWrapBox />}
      {showBoxType === 'absolute' && <AbsoluteBox />}
      {showBoxType === 'text-box' && <ContentBox />}

      <Button title="Row Box" onPress={() => setShowBoxType('row')} />
      <Button title="Column Centered Box" onPress={() => setShowBoxType('column')} />
      <Button
        title="Row Column Box"
        onPress={() => setShowBoxType('row-column')}
      />
      <Button title="Row Wrap Box" onPress={() => setShowBoxType('row-wrap')} />
      <Button title="Absolute Box" onPress={() => setShowBoxType('absolute')} />
      <Button title="Text Box" onPress={() => setShowBoxType('text-box')} />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlexCanvas width={340} height={600}>
        <FlexLayout
          direction="row"
          justifyContent={JustifyContentType.SPACE_BETWEEN}
          alignItems={AlignItemsType.CENTER}
          gap={10}
          wrap={FlexWrapType.WRAP}
        >
          <LayoutCircle r={10} color="red" />
          <LayoutCircle r={10} color="blue" />
          <LayoutCircle r={10} color="green" />

          <LayoutPath
            path="M 37 0 L 48 23 L 73 27 L 55 45 L 59 70 L 37 58 L 14 70 L 18 45 L 0 27 L 25 23 L 37 0 Z"
            color="lightblue"
          />
          <LayoutRect width={40} height={40} color="red" />
          <LayoutPath
            path="M 37 0 L 48 23 L 73 27 L 55 45 L 59 70 L 37 58 L 14 70 L 18 45 L 0 27 L 25 23 L 37 0 Z"
            color="lightgreen"
            strokeWidth={10}
          />
          {/* <LayoutPath
            path="M 37 0 L 48 23 L 73 27 L 55 45 L 59 70 L 37 58 L 14 70 L 18 45 L 0 27 L 25 23 L 37 0 Z"
            color="purple"
            strokeWidth={10}
          /> */}
        </FlexLayout>
        <FlexLayout
          direction="column"
          justifyContent={JustifyContentType.FLEX_START}
          gap={10}
          // padding={{ top: 40 }}
          // wrap={FlexWrapType.WRAP}
          flex={1}
          // flexGrow={1}
          // position={LayoutPosition.ABSOLUTE}
          // left={10}
          // top={-10}
        >
          {/* <LayoutCircle r={10} color="red" debug /> */}
          <LayoutCircle r={10} color="blue" debug />
          <LayoutOval width={45} height={65} color="green" debug />
          <FlexLayout
            direction="row"
            justifyContent={JustifyContentType.SPACE_BETWEEN}
            alignItems={AlignItemsType.CENTER}
            flex={1}
            wrap={FlexWrapType.WRAP}
            gap={10}
            // padding={{ left: 10, right: 10 }}
            // margin={{ top: 10 }}
            // flexGrow={1}
            debug
          >
            <LayoutRoundedRect width={40} height={40} color="red" r={10} />
            <LayoutRoundedRect width={40} height={40} color="red" r={10} />
            {/* <LayoutRoundedRect width={300} height={40} color="red" r={10} /> */}
            <LayoutRoundedRect rect={rrct} color="lightblue" />
            <LayoutPoints
              points={[vec(0, 0), vec(66, 66)]}
              color="lightblue"
              mode="lines"
              strokeWidth={4}
              debug
            />
            <LayoutRoundedRect width={40} height={40} color="red" r={10} />
            <LayoutRoundedRect width={60} height={60} color="red" r={10} />
            <LayoutOval width={45} height={60} color="green" />
            <LayoutImage image={image} width={50} height={50} />
            <LayoutSvg
              svg={svg}
              rect={{ x: 0, y: 0, width: 120, height: 100 }}
              debug
            />
          </FlexLayout>
          <ContentBox />
          {/* <FlexLayout direction="row" gap={10} flex={1}>
            <LayoutParagraph2 text="Good morning" flex={1} debug />
            <LayoutParagraph2 text="Hey how are you?" flex={1} debug />
          </FlexLayout> */}
        </FlexLayout>
      </FlexCanvas>

      {/* <Canvas style={{ width: 200, height: 200 }}>
        <Circle cx={30} cy={30} r={10} color="red" />
        <Circle cx={70} cy={70} r={10} color="red" />
        <Oval x={0} y={0} width={128} height={256} color="lightblue" />
      </Canvas> */}

      <Button title="Show Row Box" onPress={() => setShowBoxType('row')} />
      <Button
        title="Show Column Box"
        onPress={() => setShowBoxType('column')}
      />
    </View>
  );
}

const ContentBox = () => {
  const fontFamily = Platform.select({ ios: 'Baskerville', default: 'serif' });
  const fontStyle = {
    fontFamily,
    fontSize: 20,
    fontStyle: 'italic',
    fontWeight: 'bold',
  };
  const font = matchFont(fontStyle);
  return (
    <FlexCanvas width={340} height={400}>
      <FlexLayout direction="column" flex={1} gap={10}>
        <LayoutParagraph2 text="Hello, world!" />
        <LayoutParagraph2
          text="Lorem Ipsum dolores sit amen"
          padding={{ left: 40 }}
        />
        <LayoutParagraph2
          text="hail mary, full of grace, the lord is with thee."
          // paraStyle={{ textDirection: TextDirection.RTL }}
          textStyle={{ fontSize: 32 }}
          // flex={1}
          // padding={10}
          // padding={{ left: 10, top: 20 }}
        />
        <LayoutText text="quick brown fox" font={font} />
        <LayoutText
          text="The quick brown fox jumps over the lazy dog"
          font={font}
          // position="absolute"
          // top={0}
          // left={50}
        />
      </FlexLayout>
    </FlexCanvas>
  );
};

const RowBox = () => {
  return (
    <FlexCanvas width={340} height={400}>
      <FlexLayout
        direction="row"
        justifyContent={JustifyContentType.SPACE_BETWEEN}
        alignItems={AlignItemsType.CENTER}
        gap={10}
        wrap={FlexWrapType.WRAP}
      >
        <LayoutCircle r={10} color="red" />
        <LayoutCircle r={10} color="blue" />
        <LayoutCircle r={10} color="green" />

        <LayoutPath
          path="M 37 0 L 48 23 L 73 27 L 55 45 L 59 70 L 37 58 L 14 70 L 18 45 L 0 27 L 25 23 L 37 0 Z"
          color="lightblue"
        />
        <LayoutRect width={40} height={40} color="red" />
        <LayoutPath
          path="M 37 0 L 48 23 L 73 27 L 55 45 L 59 70 L 37 58 L 14 70 L 18 45 L 0 27 L 25 23 L 37 0 Z"
          color="lightgreen"
          strokeWidth={10}
        />
        {/* <LayoutPath
            path="M 37 0 L 48 23 L 73 27 L 55 45 L 59 70 L 37 58 L 14 70 L 18 45 L 0 27 L 25 23 L 37 0 Z"
            color="purple"
            strokeWidth={10}
          /> */}
      </FlexLayout>
    </FlexCanvas>
  );
};

const ColumnBox = () => {
  return (
    <FlexCanvas width={340} height={400}>
      <FlexLayout
        direction="column"
        justifyContent={JustifyContentType.CENTER}
        alignItems={AlignItemsType.CENTER}
        gap={10}
        // padding={{ top: 40 }}
        // wrap={FlexWrapType.WRAP}
        flex={1}
        // flexGrow={1}
        // position={LayoutPosition.ABSOLUTE}
        // left={10}
        // top={-10}
      >
        {/* <LayoutCircle r={10} color="red" debug /> */}
        <LayoutCircle r={10} color="blue" debug />
        <LayoutOval width={45} height={65} color="green" debug />
        <LayoutPoints
          points={[vec(0, 0), vec(66, 66)]}
          color="lightblue"
          mode="lines"
          strokeWidth={4}
          debug
        />
        <LayoutRoundedRect width={40} height={40} color="red" r={10} />
      </FlexLayout>
    </FlexCanvas>
  );
};

const RowColumnBox = () => {
  return (
    <FlexCanvas width={340} height={400}>
      <FlexLayout
        direction="column"
        justifyContent={JustifyContentType.FLEX_START}
        gap={10}
        // padding={{ top: 40 }}
        // wrap={FlexWrapType.WRAP}
        flex={1}
        // flexGrow={1}
        // position={LayoutPosition.ABSOLUTE}
        // left={10}
        // top={-10}
      >
        {/* <LayoutCircle r={10} color="red" debug /> */}
        <LayoutCircle r={10} color="blue" debug />
        <LayoutOval width={45} height={65} color="green" debug />
        <FlexLayout
          direction="row"
          justifyContent={JustifyContentType.SPACE_BETWEEN}
          alignItems={AlignItemsType.CENTER}
          flex={1}
          wrap={FlexWrapType.WRAP}
          gap={10}
          // padding={{ left: 10, right: 10 }}
          // margin={{ top: 10 }}
          // flexGrow={1}
          debug
        >
          <LayoutRoundedRect width={40} height={40} color="red" r={10} />
          <LayoutRoundedRect width={40} height={40} color="red" r={10} />
          {/* <LayoutRoundedRect width={300} height={40} color="red" r={10} /> */}
          <LayoutRoundedRect rect={rrct} color="lightblue" />
          <LayoutPoints
            points={[vec(0, 0), vec(66, 66)]}
            color="lightblue"
            mode="lines"
            strokeWidth={4}
            debug
          />
          <LayoutRoundedRect width={40} height={40} color="red" r={10} />
        </FlexLayout>
      </FlexLayout>
    </FlexCanvas>
  );
};

const RowWrapBox = () => {
  const image = useImage(require('./profile.jpg'));

  const svg = useSVG(require('./Ghostscript_Tiger.svg'));

  return (
    <FlexCanvas width={340} height={400}>
      <FlexLayout
        direction="row"
        justifyContent={JustifyContentType.SPACE_BETWEEN}
        alignItems={AlignItemsType.CENTER}
        flex={1}
        wrap={FlexWrapType.WRAP}
        gap={10}
        // padding={{ left: 10, right: 10 }}
        // margin={{ top: 10 }}
        // flexGrow={1}
        debug
      >
        <LayoutRoundedRect width={40} height={40} color="red" r={10} />
        <LayoutRoundedRect width={40} height={40} color="red" r={10} />
        {/* <LayoutRoundedRect width={300} height={40} color="red" r={10} /> */}
        <LayoutRoundedRect rect={rrct} color="lightblue" />
        <LayoutPoints
          points={[vec(0, 0), vec(66, 66)]}
          color="lightblue"
          mode="lines"
          strokeWidth={4}
          debug
        />
        <LayoutRoundedRect width={40} height={40} color="red" r={10} />
        <LayoutRoundedRect width={60} height={60} color="red" r={10} />
        <LayoutOval width={45} height={60} color="green" />
        <LayoutImage image={image} width={50} height={50} />
        <LayoutSvg
          svg={svg}
          rect={{ x: 0, y: 0, width: 120, height: 100 }}
          debug
        />
      </FlexLayout>
    </FlexCanvas>
  );
};

const AbsoluteBox = () => {
  return (
    <FlexCanvas width={340} height={400}>
      <FlexLayout
        direction="row"
        // justifyContent={JustifyContentType.FLEX_START}
        gap={10}
        flex={1}
      >
        <LayoutRect width={120} height={120} color="red" />
        <LayoutRoundedRect
          width={75}
          height={75}
          color="green"
          r={10}
          position="absolute"
          left={75}
          top={75}
        />
      </FlexLayout>
    </FlexCanvas>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
