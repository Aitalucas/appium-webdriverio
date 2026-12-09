import { expect } from '@wdio/globals'
import swipePage from '../../pageobjects/swipe.page.ts'

describe('Demo app swipe', () => {
  before(async () => {
    await swipePage.open()
  })

  it('should show the next card when swiping the carousel', async () => {
    await swipePage.waitForCurrentCard('FULLY OPEN SOURCE')
    await swipePage.swipeCarouselLeft()
    await swipePage.waitForCurrentCard('GREAT COMMUNITY')
  })

  it('should find the hidden message when swiping up', async () => {
    await swipePage.swipeUpUntilVisible(swipePage.hiddenMessage)
    await expect(swipePage.hiddenMessage).toBeDisplayed()
  })
})
