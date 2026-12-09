import { driver, expect } from '@wdio/globals'
import settingsPage from '../pageobjects/settings.page.ts'

describe('Android Settings app', () => {
  before(async () => {
    await settingsPage.waitForOpen()
  })

  it('should open the Settings app', async () => {
    expect(await driver.getCurrentPackage()).toBe(settingsPage.packageName)
  })

  it('should display a menu option', async () => {
    await expect(settingsPage.networkOption).toBeDisplayed()
  })
})
