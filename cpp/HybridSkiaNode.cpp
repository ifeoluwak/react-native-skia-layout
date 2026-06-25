#include <yoga/Yoga.h>

#include "HybridSkiaNode.hpp"

namespace margelo::nitro::skialayout {
    HybridSkiaNode::HybridSkiaNode(): HybridObject(TAG) {
        rootNode = YGNodeNew();
        YGNodeStyleSetFlexDirection(rootNode, YGFlexDirectionColumn);
    }

    HybridSkiaNode::~HybridSkiaNode() {
        YGNodeFree(rootNode);
    }
    
    void HybridSkiaNode::insertChild(const std::shared_ptr<HybridSkiaNodeSpec>& child) {
        auto node = std::dynamic_pointer_cast<HybridSkiaNode>(child);
        if (node == nullptr) {
            throw std::runtime_error("Child is not a HybridSkiaNode");
        }
        auto childrenCount = YGNodeGetChildCount(rootNode);
        YGNodeInsertChild(rootNode, node->rootNode, childrenCount);
    }

    void HybridSkiaNode::removeChild(const std::shared_ptr<HybridSkiaNodeSpec>& child) {
        auto node = std::dynamic_pointer_cast<HybridSkiaNode>(child);
        if (node == nullptr) {
            throw std::runtime_error("Child is not a HybridSkiaNode");
        }
        YGNodeRemoveChild(rootNode, node->rootNode);
    }

    void HybridSkiaNode::setFlex(double n) {
        YGNodeStyleSetFlex(rootNode, (float)n);
    }

    void HybridSkiaNode::setFlexGrow(double n) {
        YGNodeStyleSetFlexGrow(rootNode, (float)n);
    };
    void HybridSkiaNode::setFlexShrink(double n) {
        YGNodeStyleSetFlexShrink(rootNode, (float)n);
    };
    void HybridSkiaNode::setFlexBasis(double n) {
        YGNodeStyleSetFlexBasis(rootNode, (float)n);
    };
    void HybridSkiaNode::setLeft(double n) {
        YGNodeStyleSetPosition(rootNode, YGEdgeLeft, (float)n);
    };
    void HybridSkiaNode::setTop(double n) {
        YGNodeStyleSetPosition(rootNode, YGEdgeTop, (float)n);
    };
    void HybridSkiaNode::setRight(double n) {
        YGNodeStyleSetPosition(rootNode, YGEdgeRight, (float)n);
    };
    void HybridSkiaNode::setBottom(double n) {
        YGNodeStyleSetPosition(rootNode, YGEdgeBottom, (float)n);
    };
    void HybridSkiaNode::setMeasuredSize(double width, double height) {
        YGNodeStyleSetWidth(rootNode, (float)width);
        YGNodeStyleSetHeight(rootNode, (float)height);
    };
    void HybridSkiaNode::setLayoutDirection(LayoutDirection dir) {
        if (dir == LayoutDirection::ROW) {
            YGNodeStyleSetFlexDirection(rootNode, YGFlexDirectionRow);
        } else if (dir == LayoutDirection::COLUMN) {
            YGNodeStyleSetFlexDirection(rootNode, YGFlexDirectionColumn);
        } else if (dir == LayoutDirection::ROW_REVERSE) {
            YGNodeStyleSetFlexDirection(rootNode, YGFlexDirectionRowReverse);
        } else if (dir == LayoutDirection::COLUMN_REVERSE) {
            YGNodeStyleSetFlexDirection(rootNode, YGFlexDirectionColumnReverse);
        }
    };
    void HybridSkiaNode::setLayoutPadding(const BoxLayout& p) {
        if (p.top.has_value()) {
            YGNodeStyleSetPadding(rootNode, YGEdgeTop, (float)p.top.value());
        }
        if (p.left.has_value()) {
            YGNodeStyleSetPadding(rootNode, YGEdgeLeft, (float)p.left.value());
        }
        if (p.bottom.has_value()) {
            YGNodeStyleSetPadding(rootNode, YGEdgeBottom, (float)p.bottom.value());
        }
        if (p.right.has_value()) {
            YGNodeStyleSetPadding(rootNode, YGEdgeRight, (float)p.right.value());
        }
    };
    void HybridSkiaNode::setLayoutMargin(const BoxLayout& m) {
        if (m.top.has_value()) {
            YGNodeStyleSetMargin(rootNode, YGEdgeTop, (float)m.top.value());
        }
        if (m.left.has_value()) {
            YGNodeStyleSetMargin(rootNode, YGEdgeLeft, (float)m.left.value());
        }
        if (m.bottom.has_value()) {
            YGNodeStyleSetMargin(rootNode, YGEdgeBottom, (float)m.bottom.value());
        }
        if (m.right.has_value()) {
            YGNodeStyleSetMargin(rootNode, YGEdgeRight, (float)m.right.value());
        }
    };
    void HybridSkiaNode::setLayoutPosition(LayoutPosition p) {
        if (p == LayoutPosition::ABSOLUTE) {
            YGNodeStyleSetPositionType(rootNode, YGPositionTypeAbsolute);
        } else if (p == LayoutPosition::RELATIVE) {
            YGNodeStyleSetPositionType(rootNode, YGPositionTypeRelative);
        } else if (p == LayoutPosition::STATIC) {
            YGNodeStyleSetPositionType(rootNode, YGPositionTypeStatic);
        }
    };
    void HybridSkiaNode::setGap(double gap) {
        YGNodeStyleSetGap(rootNode, YGGutterAll, (float)gap);
    };
    void HybridSkiaNode::setWidth(double w) {
        YGNodeStyleSetWidth(rootNode, (float)w);
    };
    void HybridSkiaNode::setHeight(double h) {
        YGNodeStyleSetHeight(rootNode, (float)h);
    };
    void HybridSkiaNode::setWrap(FlexWrapType w) {
        if (w == FlexWrapType::NO_WRAP) {
            YGNodeStyleSetFlexWrap(rootNode, YGWrapNoWrap);
        } else if (w == FlexWrapType::WRAP) {
            YGNodeStyleSetFlexWrap(rootNode, YGWrapWrap);
        } else if (w == FlexWrapType::WRAP_REVERSE) {
            YGNodeStyleSetFlexWrap(rootNode, YGWrapWrapReverse);
        }
    };
    void HybridSkiaNode::setJustifyContent(JustifyContentType type) {
        if (type == JustifyContentType::FLEX_START) {
            YGNodeStyleSetJustifyContent(rootNode, YGJustifyFlexStart);
        } else if (type == JustifyContentType::FLEX_END) {
            YGNodeStyleSetJustifyContent(rootNode, YGJustifyFlexEnd);
        } else if (type == JustifyContentType::CENTER) {
            YGNodeStyleSetJustifyContent(rootNode, YGJustifyCenter);
        } else if (type == JustifyContentType::SPACE_BETWEEN) {
            YGNodeStyleSetJustifyContent(rootNode, YGJustifySpaceBetween);
        } else if (type == JustifyContentType::SPACE_AROUND) {
            YGNodeStyleSetJustifyContent(rootNode, YGJustifySpaceAround);
        } else if (type == JustifyContentType::SPACE_EVENLY) {
            YGNodeStyleSetJustifyContent(rootNode, YGJustifySpaceEvenly);
        }
    };
    void HybridSkiaNode::setAlignContent(AlignContentType type) {
        if (type == AlignContentType::FLEX_START) {
            YGNodeStyleSetAlignContent(rootNode, YGAlignFlexStart);
        } else if (type == AlignContentType::FLEX_END) {
            YGNodeStyleSetAlignContent(rootNode, YGAlignFlexEnd);
        } else if (type == AlignContentType::CENTER) {
            YGNodeStyleSetAlignContent(rootNode, YGAlignCenter);
        } else if (type == AlignContentType::STRETCH) {
            YGNodeStyleSetAlignContent(rootNode, YGAlignStretch);
        } else if (type == AlignContentType::SPACE_EVENLY) {
            YGNodeStyleSetAlignContent(rootNode, YGAlignSpaceEvenly);
        }
    };
    void HybridSkiaNode::setAlignItems(AlignItemsType type) {
        if (type == AlignItemsType::FLEX_START) {
            YGNodeStyleSetAlignItems(rootNode, YGAlignFlexStart);
        } else if (type == AlignItemsType::FLEX_END) {
            YGNodeStyleSetAlignItems(rootNode, YGAlignFlexEnd);
        } else if (type == AlignItemsType::CENTER) {
            YGNodeStyleSetAlignItems(rootNode, YGAlignCenter);
        } else if (type == AlignItemsType::STRETCH) {
            YGNodeStyleSetAlignItems(rootNode, YGAlignStretch);
        } else if (type == AlignItemsType::BASELINE) {
            YGNodeStyleSetAlignItems(rootNode, YGAlignBaseline);
        }
    };

    NodeComputedLayout HybridSkiaNode::getComputedLayout() {
        NodeComputedLayout layout;
        layout.x = YGNodeLayoutGetLeft(rootNode);
        layout.y = YGNodeLayoutGetTop(rootNode);
        layout.width = YGNodeLayoutGetWidth(rootNode);
        layout.height = YGNodeLayoutGetHeight(rootNode);
        return layout;
    }
}
