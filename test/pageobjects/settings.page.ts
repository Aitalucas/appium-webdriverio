import { driver, $ } from '@wdio/globals'

class SettingsPage {
  readonly packageName = 'com.android.settings'

  get networkOption() {
    return $('android=new UiSelector().textContains("Network")')
  }

  async waitForOpen() {
    await driver.waitUntil(
      async () => (await driver.getCurrentPackage()) === this.packageName,
      { timeout: 15000, timeoutMsg: 'The Settings app did not open' }
    )
  }
}

export default new SettingsPage()
