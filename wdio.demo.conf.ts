import { fileURLToPath } from 'node:url'
import { config as base } from './wdio.conf.ts'
import { openFromHome } from './test/support/home.ts'

const appVersion = process.env.DEMO_APP_VERSION ?? '2.2.0'

export const config: WebdriverIO.Config = {
  ...base,
  specs: ['./test/specs/demo/**/*.ts'],

  // The Webview tests need a Chromedriver that matches the emulator's WebView.
  // This lets Appium download it, and enables no other restricted feature.
  services: [['appium', { args: { allowInsecure: 'uiautomator2:chromedriver_autodownload' } }]],

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Pixel_7_API_34',
    'appium:app': fileURLToPath(new URL(`./apps/android.wdio.native.app.v${appVersion}.apk`, import.meta.url)),
    'appium:autoLaunch': false
  }],

  before: async () => openFromHome('com.wdiodemoapp')
}
