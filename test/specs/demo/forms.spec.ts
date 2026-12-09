import { driver, expect } from '@wdio/globals'
import formsPage from '../../pageobjects/forms.page.ts'

describe('Demo app forms', () => {
  before(async () => {
    await formsPage.open()
  })

  it('should mirror the typed text', async () => {
    await formsPage.textInput.setValue('Hello Appium')
    await expect(formsPage.textResult).toHaveText('Hello Appium')
  })

  it('should toggle the switch', async () => {
    await expect(formsPage.switchText).toHaveText('Click to turn the switch ON')
    await formsPage.switchButton.click()
    await expect(formsPage.switchText).toHaveText('Click to turn the switch OFF')
  })

  it('should select a dropdown option', async () => {
    await formsPage.selectOption('Appium is awesome')
    await expect(formsPage.dropdownValue).toHaveText('Appium is awesome')
  })

  it('should show an alert when tapping the active button', async () => {
    await formsPage.activeButton.click()
    await expect(formsPage.alertMessage).toHaveText('This button is active')
    await formsPage.alertOkButton.click()
    await expect(formsPage.alertMessage).not.toBeDisplayed()
  })

  it('should do nothing when tapping the inactive button', async () => {
    await formsPage.inactiveButton.click()
    // Give an unexpected alert time to appear before checking
    await driver.pause(1000)
    await expect(formsPage.alertMessage).not.toBeDisplayed()
  })
})
