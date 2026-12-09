import { browser, expect } from '@wdio/globals'
import webviewPage from '../../pageobjects/webview.page.ts'

// Needs internet access on the emulator: the WebView loads the live webdriver.io site
describe('Demo app webview', () => {
  before(async () => {
    await webviewPage.open()
  })

  after(async () => {
    await webviewPage.close()
  })

  it('should load the WebdriverIO website', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining('webdriver.io'))
    await expect(browser).toHaveTitle(expect.stringContaining('WebdriverIO'))
  })

  it('should navigate to the Getting Started page', async () => {
    await webviewPage.getStartedLink.click()
    await expect(browser).toHaveUrl(expect.stringContaining('/docs/gettingstarted'))
  })
})
