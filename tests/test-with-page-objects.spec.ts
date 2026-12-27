import { test } from '@playwright/test'
import { PageManager } from '../page-objects/page-manager'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')

})

test('Navigate to form layouts page', async ({ page }) => {
  
    const pom = new PageManager(page)
    await pom.navigateTo.formLayoutsPage()
    await pom.navigateTo.datepickerPage()
    await pom.navigateTo.toasterPage()
    await pom.navigateTo.smartTablePage()
})

test('Parameterized page object methods', async({ page }) => 
    {
    const pom = new PageManager(page) 
    await pom.navigateTo.formLayoutsPage()
    await pom.formLayoutsPage.submitUsingTheGridForm('san@example.com', 'welcome', 'option 2')
    await pom.formLayoutsPage.submitInlineForm('sandev','san@example.com', true)
    await pom.navigateTo.datepickerPage()
    await pom.datepickerPage.selectCommonDatepickerDateFromToday(5)
    await pom.datepickerPage.selectDatePickerWithRangeFromToday(7,20)
   })