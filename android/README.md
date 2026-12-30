# Peachy Place on Android

Share only the signed `Peachy-Place.apk` with testers. It contains the game and an Android WebView host. It uses no Android permissions and needs no server. Android 10 or later and a current Android System WebView are required. Browser saves and Android saves are separate. Uninstalling the app or clearing its data removes local progress.

## Install and test

1. Transfer the APK to your Android device. Open it with your file manager. Android may ask you to allow installs from that source. You can turn the setting off again after installation.
2. Launch Peachy Place in airplane mode. Open Style, change an option, rotate the screen, and press Android Back to close the dialog.
3. Use the photo button and look in **Pictures/Peachy Place** for the PNG.
4. Close the app completely and reopen it. Confirm that the changed option persists.

The package ID is `io.github.salaar646.peachyplace`. An Android developer with USB debugging enabled can also use `adb install -r Peachy-Place.apk` from the APK's directory.

## Build a test APK

On Linux, install the Android SDK platform 36 and Build Tools 36.0.0, a JDK (tested with OpenJDK 21), Bash, OpenSSL, zip, and unzip. Set `ANDROID_HOME` to the SDK root. In the repository root run

```sh
android/build.sh
```

The script reads the root `index.html`, `*.css` and `*.js` files. Keep non-game tests in `.cjs` files or a subdirectory. By default the APK is written beside the repository. An alternative destination can be supplied as the first argument. The script checks alignment, signature and each packaged asset before replacing an existing APK.

**Signing continuity matters.** The first run creates a private test keystore and its password file in `$PEACHY_SIGN_DIR`, defaulting to `$XDG_DATA_HOME/peachy-signing` or `~/.local/share/peachy-signing`. Back up that directory securely outside the repository. For updates use the same signing directory and increment the manifest's version code. A different key prevents installing directly over the previous app. Use a separately managed release signing process before store publication.

With Playwright and Chromium installed, run `node android/check-assets.cjs` (optionally followed by an APK path) for an offline browser check of the packaged files. Set `CHROMIUM` if Chromium is installed outside `/usr/bin/chromium`. The test simulates the Android photo bridge. Verify installation and native behavior separately on a phone.
