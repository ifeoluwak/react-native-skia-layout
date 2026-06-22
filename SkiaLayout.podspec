require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "SkiaLayout"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  # Swift/C++ interop (via NitroModules) requires iOS 16+ (CxxStdlib).
  s.platforms    = { :ios => '16.0' }
  s.pod_target_xcconfig = {
    'IPHONEOS_DEPLOYMENT_TARGET' => '16.0',
  }
  s.source       = { :git => "https://github.com/ifeoluwak/react-native-skia-layout.git", :tag => "#{s.version}" }

  s.source_files = [
    "ios/**/*.{swift}",
    "ios/**/*.{m,mm}",
    "cpp/**/*.{hpp,cpp}",
  ]

  s.dependency 'React-jsi'
  s.dependency 'React-callinvoker'

  s.dependency 'Yoga'

  load 'nitrogen/generated/ios/SkiaLayout+autolinking.rb'
  add_nitrogen_files(s)

  install_modules_dependencies(s)
end
