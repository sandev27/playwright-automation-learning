import { Locator, Page } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class FormLayoutsPage extends HelperBase {
   constructor(page: Page) {
        super(page)
    }


    @step
    async submitUsingTheGridForm(email: string, password: string, optionText: string){
    const usingTheGridForm = this.page.locator('nb-card', {hasText: "Using the  Grid"})
    await usingTheGridForm.getByRole('textbox', {name: "Email"}).fill(email)
    await usingTheGridForm.getByRole('textbox', {name: "password"}).fill(password)
    await usingTheGridForm.getByLabel(optionText).check({force: true})
    await usingTheGridForm.getByRole('button', {name: "Sign in"}).click()
  }
/**
 * This method submits the inline form with the provided details
 * @param fullName - Valid full name(first name and last name)
 * @param email - Valid email address
 * @param rememberMeCheckbox - Whether to check the "Remember me" checkbox
 */
  @step  
  async submitInlineForm(fullName: string, email: string, rememberMeCheckbox: boolean){
    const inlineForm = this.page.locator('nb-card', {hasText: "Inline form"})
    await inlineForm.getByRole('textbox', {name: "Jane Doe"}).fill(fullName)
    await inlineForm.getByRole('textbox', {name: "Email"}).fill(email)
    if(rememberMeCheckbox){
        await inlineForm.getByRole('checkbox').check({force: true})

    }
    await inlineForm.getByRole('button', {name: "Submit"}).click()
  }
}