#include <yoga/Yoga.h>

#include "HybridSkiaNodeSpec.hpp"

namespace margelo::nitro::skialayout {
    class HybridSkiaNode: public HybridSkiaNodeSpec {
        public:
            HybridSkiaNode();
            ~HybridSkiaNode();

            YGNodeRef rootNode;


            void insertChild(const std::shared_ptr<HybridSkiaNodeSpec>& child) override;
            void removeChild(const std::shared_ptr<HybridSkiaNodeSpec>& child) override;
            void setFlex(double n) override;
            void setFlexGrow(double n) override;
            void setFlexShrink(double n) override;
            void setFlexBasis(double n) override;
            void setLeft(double n) override;
            void setTop(double n) override;
            void setRight(double n) override;
            void setBottom(double n) override;
            void setMeasuredSize(double width, double height) override;
            void setLayoutDirection(LayoutDirection dir) override;
            void setLayoutPadding(const BoxLayout& p) override;
            void setLayoutMargin(const BoxLayout& m) override;
            void setLayoutPosition(LayoutPosition p) override;
            void setGap(double gap) override;
            void setWidth(double w) override;
            void setHeight(double h) override;
            void setWrap(FlexWrapType w) override;
            void setJustifyContent(JustifyContentType type) override;
            void setAlignContent(AlignContentType type) override;
            void setAlignItems(AlignItemsType type) override;
            NodeComputedLayout getComputedLayout() override;
    };
};
