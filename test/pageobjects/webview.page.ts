import { driver, $, $$ } from '@wdio/globals'

class WebviewPage {
  readonly context = 'WEBVIEW_com.wdiodemoapp'

  get webviewTab() {
    return $('~Webview')
  }

  get getStartedLink() {
    // The page repeats this button, so pick the first one (top of the page)
    return $$('a.button--primary[href="/docs/gettingstarted"]')[0]
  }

  async open() {
    await this.webviewTab.waitForDisplayed({ timeout: 30000 })
    await this.webviewTab.click()

    // The web context only exists after the app has created the WebView
    await driver.waitUntil(
      async () => (await driver.getContexts()).map(String).includes(this.context),
      { timeout: 30000, timeoutMsg: 'The web context did not appear' }
    )
    await driver.switchContext(this.context)

    // From here on, selectors apply to the web page
    await driver.waitUntil(
      async () => (await driver.execute(() => document.readyState)) === 'complete',
      { timeout: 30000, timeoutMsg: 'The web page did not finish loading' }
    )
  }

  async close() {
    await driver.switchContext('NATIVE_APP')
  }
}

export default new WebviewPage()
