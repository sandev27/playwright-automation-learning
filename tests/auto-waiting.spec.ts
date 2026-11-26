import { expect,test } from '@playwright/test'

test.beforeEach(async ({ page }, testInfo) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()

    await page.pause()
    testInfo.setTimeout(testInfo.timeout + 3000)
})

test('Auto-waiting', async({page}) => {
    const dialogWithDelayForm = page.locator('nb-card', {hasText: 'Open Dialog With Delay' })
    await dialogWithDelayForm.getByRole('button', {name: '3 seconds'}).click()
    const dialogContainer = page.locator('nb-dialog-container')
    //await dialogContainer.getByRole('button', {name: 'ok'}).click()
    //const dialogheader = await dialogcontainer.locator('nb-card-header').textContent()
    await expect(dialogContainer.locator('nb-card-header')).toHaveText('Friendly reminder')
})

test('Alternative Waits', async({page}) => {
    const dialogWithDelayForm = page.locator('nb-card', {hasText: 'Open Dialog With Delay' })
    await dialogWithDelayForm.getByRole('button', {name: '3 seconds'}).click()
    const dialogContainer = page.locator('nb-dialog-container')
    
    //Wait for the element
    // await dialogContainer.waitFor()
    // await page.waitForSelector('nb-dialog-container')

    //Wait for APT response
    //await page.waitForResponse('**/delay/*')

    //const dialogheaderText = await dialogContainer.locator('nb-card-header').allTextContents()
    //expect(dialogheaderText).toContain('Friendly reminder')

    await expect(dialogContainer.locator('nb-card-header'))
    .toHaveText('Friendly reminder')
})

test('Timeouts', async({page}) => {
    //test.setTimeout(120000)
    test.slow()
    const dialogWithDelayForm = page.locator('nb-card', {hasText: 'Open Dialog with Delay'})
    await dialogWithDelayForm.getByRole('button', {name: '3 seconds'}).click()
    const dialogContainer = page.locator('nb-dialog-container')

    await dialogContainer.getByRole('button', {name: 'ok'}).click({timeout:4000})
})