# Mobile test automation with Appium and WebdriverIO

[![CI](https://github.com/Aitalucas/appium-webdriverio/actions/workflows/ci.yml/badge.svg)](https://github.com/Aitalucas/appium-webdriverio/actions/workflows/ci.yml)

A study project for automated Android testing, written in TypeScript and using the Page Object pattern.

## What is tested

| Suite | Application | Scenarios |
|---|---|---|
| Settings | The Android Settings app | The app opens; the "Network" option is displayed |
| Demo | WebdriverIO's [native-demo-app](https://github.com/webdriverio/native-demo-app) (v2.2.0) | Login: invalid email, short password, valid login. Sign up: mismatched passwords, valid sign up. Forms: text input, switch, dropdown, active and inactive buttons. Swipe: horizontal carousel, vertical swipe to a hidden message. Drag and drop: wrong target, correct target, complete puzzle. Webview: site loads, navigation to Getting Started |

## Tech stack

- WebdriverIO 10
- Appium with the UiAutomator2 driver
- Mocha (test framework) and Spec Reporter
- TypeScript

## Prerequisites

- Node.js and npm
- Android SDK, with the `ANDROID_HOME` environment variable set
- JDK, with the `JAVA_HOME` environment variable set
- A running Android emulator (the project uses the name `Pixel_7_API_34`)
- The emulator language set to English, since the Settings test looks for the text "Network"

- Internet access on the emulator, for the Webview tests

The demo suite lets Appium download a Chromedriver that matches the emulator's WebView (`chromedriver_autodownload`).

## Installation

1. Install the dependencies:

   ```bash
   npm install
   ```

2. For the Demo suite, download the APK from the [releases page](https://github.com/webdriverio/native-demo-app/releases) and save it as:

   ```
   apps/android.wdio.native.app.v2.2.0.apk
   ```

## Running the tests

With the emulator running:

```bash
npm test            # Settings tests
npm run test:demo   # demo app tests
```

WebdriverIO starts and stops the Appium server automatically, so you don't need to launch it separately.

## Project structure

```
├── apps/                  # APKs under test
├── test/
│   ├── pageobjects/       # selectors and actions for each screen
│   │   ├── drag.page.ts
│   │   ├── forms.page.ts
│   │   ├── login.page.ts
│   │   ├── settings.page.ts
│   │   ├── swipe.page.ts
│   │   └── webview.page.ts
│   ├── support/           # shared helpers
│   │   └── home.ts        # starts and ends each spec file on the home screen
│   └── specs/             # tests
│       ├── demo/
│       │   ├── drag.spec.ts
│       │   ├── forms.spec.ts
│       │   ├── login.spec.ts
│       │   ├── swipe.spec.ts
│       │   └── webview.spec.ts
│       └── settings.spec.ts
├── wdio.conf.ts           # main configuration (Settings)
├── wdio.demo.conf.ts      # demo app configuration
├── tsconfig.json
└── package.json
```

## Adding a test

1. Create or update the screen's Page Object in `test/pageobjects/`. Prefer *accessibility id* selectors (`~name`).
2. Write the test in `test/specs/` (Settings) or `test/specs/demo/` (demo app).
3. Run the corresponding suite.
