import { driver } from '@wdio/globals'

const HOME_KEYCODE = 3

export async function goHome() {
  await driver.execute('mobile: pressKey', { keycode: HOME_KEYCODE })
  // Keeps the home screen visible long enough to be noticed
  await driver.pause(1000)
}

export async function openFromHome(appId: string) {
  // Close any previous instance so the app always starts on its first screen
  await driver.terminateApp(appId)
  await goHome()
  await driver.activateApp(appId)
}
