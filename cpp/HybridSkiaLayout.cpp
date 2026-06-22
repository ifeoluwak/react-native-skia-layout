#include "HybridSkiaLayout.hpp"

#include "HybridSkiaNode.hpp"

namespace margelo::nitro::skialayout {

    HybridSkiaLayout::HybridSkiaLayout(): HybridObject(TAG) {};

    std::shared_ptr<HybridSkiaNodeSpec> HybridSkiaLayout::createNode() {
        // if (rootLayout == nullptr) {
        //     rootLayout = std::make_shared<HybridSkiaNode>();
        //     return rootLayout;
        // }
        std::shared_ptr<HybridSkiaNode> node = std::make_shared<HybridSkiaNode>();
        return node;
    }

    void HybridSkiaLayout::calculateLayout(const std::shared_ptr<HybridSkiaNodeSpec>& rootNode) {
        if (rootNode == nullptr) {
            throw std::runtime_error("Root layout is not set");
        }
        auto node = std::dynamic_pointer_cast<HybridSkiaNode>(rootNode);
        YGNodeCalculateLayout(node->rootNode, YGUndefined, YGUndefined, YGDirectionLTR);
    }
}
