package com.margelo.nitro.skialayout
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class SkiaLayout : HybridSkiaLayoutSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
