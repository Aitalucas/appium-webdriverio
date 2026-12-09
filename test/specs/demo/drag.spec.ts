import { driver, expect } from '@wdio/globals'
import dragPage from '../../pageobjects/drag.page.ts'

describe('Demo app drag and drop', () => {
  before(async () => {
    await dragPage.open()
  })

  beforeEach(async () => {
    await dragPage.renewButton.click()
    await dragPage.piece('l1').waitForDisplayed()
  })

  it('should keep the piece when dropped on the wrong target', async () => {
    await dragPage.dragTo('l1', 'r3')
    // Give the app time to react before checking that nothing changed
    await driver.pause(1000)
    await expect(dragPage.piece('l1')).toBeDisplayed()
  })

  it('should place the piece when dropped on its target', async () => {
    await dragPage.dragTo('l1', 'l1')
    await expect(dragPage.piece('l1')).not.toBeDisplayed()
  })

  it('should show a success message when the puzzle is complete', async () => {
    for (const position of dragPage.pieces) {
      await dragPage.dragTo(position, position)
    }
    await expect(dragPage.successTitle).toBeDisplayed()
  })
})
