import { driver, $ } from '@wdio/globals'

class SwipePage {
  get swipeTab() {
    return $('~Swipe')
  }

  get screen() {
    return $('~Swipe-screen')
  }

  get carousel() {
    return $('android=new UiSelector().resourceId("Carousel")')
  }

  // The next card peeks in from the edge, so "displayed" is not enough:
  // a card only counts as current when its title starts on the left half.
  async waitForCurrentCard(title: string) {
    const { width } = await driver.getWindowSize()

    await driver.waitUntil(
      async () => {
        const card = this.text(title)
        return (await card.isDisplayed()) && (await card.getLocation('x')) < width / 2
      },
      { timeout: 10000, timeoutMsg: `The card "${title}" is not the current one` }
    )
  }

  get hiddenMessage() {
    return this.text('You found me!!!')
  }

  text(value: string) {
    return $(`android=new UiSelector().text("${value}")`)
  }

  async open() {
    await this.swipeTab.waitForDisplayed({ timeout: 30000 })
    await this.swipeTab.click()
    await this.screen.waitForDisplayed()
  }

  async swipeCarouselLeft() {
    await driver.execute('mobile: swipeGesture', {
      elementId: await this.carousel.elementId,
      direction: 'left',
      percent: 0.75
    })
  }

  async swipeUpUntilVisible(element: ReturnType<typeof $>, maxSwipes = 5) {
    const { width, height } = await driver.getWindowSize()

    for (let i = 0; i < maxSwipes && !(await element.isDisplayed()); i++) {
      await driver.execute('mobile: swipeGesture', {
        left: Math.round(width * 0.1),
        top: Math.round(height * 0.5),
        width: Math.round(width * 0.8),
        height: Math.round(height * 0.3),
        direction: 'up',
        percent: 1
      })
    }
  }
}

export default new SwipePage()
