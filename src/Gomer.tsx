import { Button, Text, View } from 'react-native';
import React, {
  Children,
  type ReactElement,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import type { SkiaNode, SkiaLayout } from './SkiaLayout.nitro';

type Layout = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  parent: Layout;
  children: Layout[] | Map<string, Layout>;
};

type LayoutNode = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  parent: LayoutNode;
};

// type LayoutNode2 = {
//   yogaNode: YogaNode;
//   measure?: () => Size;
// };

function mapToTree(map: Map<unknown, unknown>): Record<string, unknown> {
  const tree: Record<string, unknown> = {};
  map.forEach((value, key) => {
    if (value instanceof Map) {
      tree[String(key)] = mapToTree(value);
    } else {
      tree[String(key)] = value;
    }
  });
  return tree;
}

function logMapTree(map: Map<unknown, unknown>, label = 'root') {
  console.log(label, JSON.stringify(mapToTree(map), null, 2));
}

const LayoutContext = React.createContext<{
  ref: SkiaNode | null;
  register?: (id: string, node: SkiaNode, parent: SkiaNode) => void;
}>(null);

const calculateLayout = () => {};

export default function FlexCanvas({ children }: { children: ReactNode[] }) {
  const itemsRef = useRef<SkiaNode>(null);

  const register = useCallback(
    (
      id: string,
      node: SkiaNode,
      parent: SkiaNode,
    ) => {
      console.log('git here 1111');
      parent.insertChild(id);
    },
    [],
  );

  useEffect(() => {
    if (itemsRef.current) {
      console.log('roooooot', Object.entries(itemsRef.current ?? {}))
    }
  }, [itemsRef.current])

  useEffect(() => {
    const layout = SkiaLayout.createLayout();
  }, [])

  console.log('itemsRef', itemsRef.current);

  // const [layout, setLayout] = React.useContext();
  //   const transformedChildren = Children.map(children, c => c);
  return (
    <LayoutContext value={{ register, ref: itemsRef.current }}>
      {children}
    </LayoutContext>
  );
}

function FlexRow({ children }: { children: ReactElement }) {
  const { register, ref } = useContext(LayoutContext);
  const self = useMemo(() => SkiaLayout.createNode(), []);
  //   const transformedChildren = Children.map(children, c => {
  //     return React.cloneElement(c, {
  //       style: { fontSize: 30, fontStyle: 'italic' },
  //     });
  //   });
  const idk = useId();
  useLayoutEffect(() => {
    if (register) {
      register(idk, self, ref);
      //   console.log('register');
    }
    return () => ref?.delete(idk);
  }, [register, idk, self, ref]);
  //   console.log('layout', register);
  return (
    <LayoutContext.Provider value={{ ref: self, register }}>
      {children}
      <Button
        title="Hello"
        onPress={() => {
          logMapTree(ref, 'ref');
          // ref.forEach((val, key) => {
          //   console.log('key', val, key, ref.size);
          //   val.forEach((val2, key2) => {
          //     console.log('key2', val2, key2);
          //   });
          // });
          // console.log('ggig', self, Object.entries(ref ?? {}).map(([key, value]) => ({ key, value })));
        }}
      />
    </LayoutContext.Provider>
  );
}
function FlexColumn({ children }: { children: ReactElement }) {
  const transformedChildren = Children.map(children, c => c);
  return transformedChildren;
}

const LayoutText = ({ children }) => {
  const { ref, register } = useContext(LayoutContext);

  const self = useMemo(() => SkiaLayout.createNode(), []);

  const idk = useId();
  useLayoutEffect(() => {
    if (ref && register) {
      register(idk, self, ref);
      //   console.log('register');
    }
    return () => ref?.removeChild(self);
  }, [ref, register, idk, self]);
  //   const self = useMemo(() => new Map(), []);
  // console.log("text ref parent", ref.keys())
  return <Text>{children}</Text>;
};

export const AppTwo = () => {
  return (
    <View style={{ paddingTop: 70 }}>
      <FlexCanvas>
        <FlexRow>
          <LayoutText>slfjvoieff</LayoutText>
          <LayoutText>slfjvoieff</LayoutText>

          <FlexRow>
          <LayoutText>slfjvoieff</LayoutText>
          <LayoutText>slfjvoieff</LayoutText>
        </FlexRow>
        </FlexRow>
        {/* <FlexColumn>
          <LayoutText>abchf fi</LayoutText>
          <LayoutText>dfof dfosorf wowe</LayoutText>
          <LayoutText>dfof dfosorf wowe</LayoutText>
          <LayoutText>dfof dfosorf wowe</LayoutText>
          <LayoutText>dfof dfosorf wowe</LayoutText>
          <LayoutText>dfof dfosorf wowe</LayoutText>
        </FlexColumn> */}
      </FlexCanvas>
    </View>
  );
};
