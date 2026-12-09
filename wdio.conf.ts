import { goHome, openFromHome } from './test/support/home.ts'

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./test/specs/*.ts'],
  maxInstances: 1,

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Pixel_7_API_34',
    'appium:appPackage': 'com.android.settings',
    'appium:appActivity': '.Settings',
    'appium:noReset': true,
    'appium:autoLaunch': false
  }],

  // Each spec file starts and ends on the phone's home screen
  before: async () => openFromHome('com.android.settings'),
  after: async () => goHome(),

  services: ['appium'],

  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: { ui: 'bdd', timeout: 120000 },

  logLevel: 'info'
}