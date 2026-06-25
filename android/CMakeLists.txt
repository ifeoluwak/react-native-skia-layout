project(skialayout)
cmake_minimum_required(VERSION 3.9.0)

set(PACKAGE_NAME skialayout)
set(CMAKE_VERBOSE_MAKEFILE ON)
set(CMAKE_CXX_STANDARD 20)

# Define C++ library and add all sources
add_library(${PACKAGE_NAME} SHARED
  src/main/cpp/cpp-adapter.cpp
  ../cpp/HybridSkiaLayout.cpp
  ../cpp/HybridSkiaNode.cpp
)

# Set up local includes
include_directories("src/main/cpp" "../cpp")

# Links RN (ReactAndroid::reactnative, includes Yoga) + NitroModules
include(${CMAKE_SOURCE_DIR}/../nitrogen/generated/android/skialayout+autolinking.cmake)

# Yoga headers from React Native's bundled fork (RN 0.76+)
if(DEFINED REACT_NATIVE_DIR)
  target_include_directories(${PACKAGE_NAME} PRIVATE "${REACT_NATIVE_DIR}/ReactCommon/yoga")
endif()

find_library(LOG_LIB log)

# Link all libraries together
target_link_libraries(
        ${PACKAGE_NAME}
        ${LOG_LIB}
        android # <-- Android core
)
