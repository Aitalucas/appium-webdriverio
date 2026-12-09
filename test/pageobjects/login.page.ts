import { $ } from '@wdio/globals'

class LoginPage {
  get loginTab() {
    return $('~Login')
  }

  get emailInput() {
    return $('~input-email')
  }

  get passwordInput() {
    return $('~input-password')
  }

  get loginButton() {
    return $('~button-LOGIN')
  }

  get alertMessage() {
    return $('id=android:id/message')
  }

  get alertOkButton() {
    return $('id=android:id/button1')
  }

  get signUpTab() {
    return $('~button-sign-up-container')
  }

  get repeatPasswordInput() {
    return $('~input-repeat-password')
  }

  get signUpButton() {
    return $('~button-SIGN UP')
  }

  errorMessage(text: string) {
    return $(`android=new UiSelector().text("${text}")`)
  }

  async signUp(email: string, password: string, repeatPassword: string) {
    await this.signUpTab.click()
    await this.emailInput.setValue(email)
    await this.passwordInput.setValue(password)
    await this.repeatPasswordInput.setValue(repeatPassword)
    await this.signUpButton.click()
  }

  async open() {
    await this.loginTab.waitForDisplayed({ timeout: 30000 })
    await this.loginTab.click()
    await this.emailInput.waitForDisplayed()
  }

  async login(email: string, password: string) {
    await this.emailInput.setValue(email)
    await this.passwordInput.setValue(password)
    await this.loginButton.click()
  }
}

export default new LoginPage()
