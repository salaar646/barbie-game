#!/usr/bin/env bash
# Compile an offline, permission-free APK for direct testing. No Gradle or downloads.
set -euo pipefail
umask 077
src=$(cd "$(dirname "$0")" && pwd)
repo=$(dirname "$src")
apk=${1:-"$(dirname "$repo")/Peachy-Place.apk"}
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}
tools=${ANDROID_BUILD_TOOLS:-"$sdk/build-tools/36.0.0"}
platform=${ANDROID_PLATFORM_JAR:-"$sdk/platforms/android-36/android.jar"}
keys=${PEACHY_SIGN_DIR:-"${XDG_DATA_HOME:-$HOME/.local/share}/peachy-signing"}
key="$keys/test.p12"
pass="$keys/password"
if [[ ! -x "$tools/aapt2" || ! -r "$platform" ]]; then
  echo "Install Android SDK platform 36 and Build Tools 36.0.0 and set ANDROID_HOME." >&2
  exit 1
fi
if [[ "$(realpath -m "$keys")/" == "$repo/"* ]]; then
  echo "Keep signing files outside the repository." >&2
  exit 1
fi
mkdir -p "$(dirname "$apk")"
work=$(mktemp -d "$(dirname "$apk")/.apk-build.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
mkdir -p "$work/assets" "$work/classes" "$work/dex"
cp "$repo"/{index.html,*.js,*.css} "$work/assets/"
"$tools/aapt2" compile --dir "$src/res" -o "$work/res.zip"
"$tools/aapt2" link -o "$work/base.apk" -I "$platform" --manifest "$src/AndroidManifest.xml" \
  -A "$work/assets" "$work/res.zip"
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -source 11 -target 11 -Xlint:-options \
  -classpath "$platform" -d "$work/classes" "$src"/src/io/github/salaar646/peachyplace/*.java
"$tools/d8" --release --min-api 29 --lib "$platform" --output "$work/dex" \
  "$work"/classes/io/github/salaar646/peachyplace/*.class
zip -qj "$work/base.apk" "$work/dex/classes.dex"
"$tools/zipalign" 4 "$work/base.apk" "$work/aligned.apk"

if [[ ! -e "$key" && ! -e "$pass" ]]; then
  mkdir -p "$keys"
  openssl rand -hex 32 > "$pass"
  keytool -genkeypair -storetype PKCS12 -keystore "$key" -alias peachy \
    -storepass:file "$pass" -keyalg RSA -keysize 3072 -validity 11000 \
    -dname "CN=Peachy Place Test Build" -startdate "2025/01/01 00:00:00"
  echo "Created a new test signing key in $keys. Back it up privately for future updates."
fi
"$tools/apksigner" sign --ks "$key" --ks-pass "file:$pass" --ks-key-alias peachy \
  --v4-signing-enabled false --out "$work/signed.apk" "$work/aligned.apk"
"$tools/apksigner" verify --verbose --print-certs "$work/signed.apk"
"$tools/zipalign" -c 4 "$work/signed.apk"
for file in "$work"/assets/*; do
  unzip -p "$work/signed.apk" "assets/$(basename "$file")" | cmp - "$file"
done
mv "$work/signed.apk" "$apk"
echo "Signed, aligned and checked all packaged game assets in $apk."
