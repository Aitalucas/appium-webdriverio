import { expect } from '@wdio/globals'
import loginPage from '../../pageobjects/login.page.ts'

describe('Demo app login', () => {
  before(async () => {
    await loginPage.open()
  })

  it('should reject an invalid email', async () => {
    await loginPage.login('invalid-email', 'password12345')
    await expect(loginPage.errorMessage('Please enter a valid email address')).toBeDisplayed()
  })

  it('should reject a short password', async () => {
    await loginPage.login('test@example.com', '123')
    await expect(loginPage.errorMessage('Please enter at least 8 characters')).toBeDisplayed()
  })

  it('should log in with valid credentials', async () => {
    await loginPage.login('test@example.com', 'password12345')
    await expect(loginPage.alertMessage).toHaveText('You are logged in!')
    await loginPage.alertOkButton.click()
  })

  it('should reject passwords that do not match on sign up', async () => {
    await loginPage.signUp('test@example.com', 'password12345', 'different12345')
    await expect(loginPage.errorMessage('Please enter the same password')).toBeDisplayed()
  })

  it('should sign up with valid data', async () => {
    await loginPage.signUp('test@example.com', 'password12345', 'password12345')
    await expect(loginPage.alertMessage).toHaveText('You successfully signed up!')
    await loginPage.alertOkButton.click()
  })
})
