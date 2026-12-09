import { driver, $ } from '@wdio/globals'

class DragPage {
  readonly pieces = ['l1', 'c1', 'r1', 'l2', 'c2', 'r2', 'l3', 'c3', 'r3']

  get dragTab() {
    return $('~Drag')
  }

  get screen() {
    return $('~Drag-drop-screen')
  }

  get renewButton() {
    return $('~renew')
  }

  get successTitle() {
    return $('android=new UiSelector().textContains("Congratulations")')
  }

  piece(position: string) {
    return $(`~drag-${position}`)
  }

  target(position: string) {
    return $(`~drop-${position}`)
  }

  async open() {
    await this.dragTab.waitForDisplayed({ timeout: 30000 })
    await this.dragTab.click()
    await this.screen.waitForDisplayed()
  }

  async dragTo(piecePosition: string, targetPosition: string) {
    const piece = this.piece(piecePosition)
    await piece.waitForDisplayed()

    const target = this.target(targetPosition)
    const { x, y } = await target.getLocation()
    const { width, height } = await target.getSize()

    await driver.execute('mobile: dragGesture', {
      elementId: await piece.elementId,
      endX: Math.round(x + width / 2),
      endY: Math.round(y + height / 2)
    })
  }
}

export default new DragPage()
