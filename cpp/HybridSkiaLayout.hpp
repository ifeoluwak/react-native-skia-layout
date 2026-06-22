#include "HybridSkiaLayoutSpec.hpp"

namespace margelo::nitro::skialayout {
    class HybridSkiaLayout: public HybridSkiaLayoutSpec {
        public:
      HybridSkiaLayout();

            std::shared_ptr<HybridSkiaNodeSpec> createNode() override;
            void calculateLayout(const std::shared_ptr<HybridSkiaNodeSpec>& rootNode) override;


            std::shared_ptr<HybridSkiaNodeSpec> rootLayout = nullptr;
    };
};
