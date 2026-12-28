# Moon Jumper for Android

An Android WebView wrapper for the original Moon Jumper browser game.

## Features
- Full-screen immersive gameplay with hardware-accelerated WebView.
- JavaScript, DOM storage and WebAssembly-capable browser runtime.
- Touch input passed to the game, Android Back navigation and loading progress.
- Tap-to-retry network error state.
- HTTPS-only navigation; external HTTPS links open in the browser.
- GitHub Actions workflow builds a debug APK.

## Build locally
Requirements: JDK 17, Android SDK platform 35 and Gradle 8.9.

```bash
gradle assembleDebug
```

APK: `app/build/outputs/apk/debug/app-debug.apk`

## Install
Download the APK artifact from the repository Actions run, then install it on your Android device. Android may ask you to allow installs from the app used to download the APK.

## Important
The app loads the official hosted game at https://t9t9.github.io/Moon-Jumper/. An internet connection is required. This wrapper does not bundle the original game or claim offline support. The original game and assets remain the property of their creator. This independent Android wrapper is not an official release by the original creator.

Original project: https://github.com/t9t9/Moon-Jumper
