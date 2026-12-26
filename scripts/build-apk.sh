#!/bin/bash
# Builds a release-signed APK on this computer: npm run build:apk
# Needs `eas login` (the signing key is kept in the Expo account), JDK 17 and the Android SDK.
set -euo pipefail
cd "$(dirname "$0")/.."

export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
if [ -x /usr/libexec/java_home ]; then
  JAVA_HOME="$(/usr/libexec/java_home -v 17)"
  export JAVA_HOME
fi
# Phones and tablets only; leaving out the Intel builds halves the build time
export ORG_GRADLE_PROJECT_reactNativeArchitectures="armeabi-v7a,arm64-v8a"

# EAS puts the signing key in its working folder, so always remove it afterwards
EAS_LOCAL_BUILD_WORKINGDIR="$(mktemp -d)"
export EAS_LOCAL_BUILD_WORKINGDIR
trap 'rm -rf "$EAS_LOCAL_BUILD_WORKINGDIR"' EXIT

version="$(node -p "require('./app.json').expo.version")"
output="desktop/release/ContraSafe-$version.apk"
mkdir -p desktop/release

eas build --local --platform android --profile preview --non-interactive --output "$output"
echo "APK ready: $output"
