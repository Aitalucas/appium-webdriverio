import { $ } from '@wdio/globals'

class FormsPage {
  get formsTab() {
    return $('~Forms')
  }

  get textInput() {
    return $('~text-input')
  }

  get textResult() {
    return $('~input-text-result')
  }

  get switchButton() {
    return $('~switch')
  }

  get switchText() {
    return $('~switch-text')
  }

  get dropdown() {
    return $('~Dropdown')
  }

  get dropdownValue() {
    return $('android=new UiSelector().resourceId("text_input")')
  }

  get activeButton() {
    return $('~button-Active')
  }

  get inactiveButton() {
    return $('~button-Inactive')
  }

  get alertMessage() {
    return $('id=android:id/message')
  }

  get alertOkButton() {
    return $('id=android:id/button1')
  }

  async selectOption(option: string) {
    await this.dropdown.click()
    const item = $(`android=new UiSelector().text("${option}")`)
    await item.waitForDisplayed()
    await item.click()
  }

  async open() {
    await this.formsTab.waitForDisplayed({ timeout: 30000 })
    await this.formsTab.click()
    await this.textInput.waitForDisplayed()
  }
}

export default new FormsPage()
