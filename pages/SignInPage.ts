import { Page, Locator } from '@playwright/test';

export default class SignInPage{
    readonly page: Page
    readonly email: Locator
    readonly password: Locator
    readonly signIn : Locator
    readonly signInLink: Locator
    

    constructor(page : Page) {
        this.page = page,
        this.email = this.page.getByPlaceholder('Email')
        this.password = this.page.getByPlaceholder('Password')
        this.signIn = this. page.getByRole('button', { name: 'Sign in' })
        this.signInLink = this.pageByRole('link', { name: 'Sign in' })
    
    }


    async signIntoApp(stremail: string, strpass: string){
      //await this.page.waitForTimeout(10000)
      await this.email.fill(stremail) 
      await this.password.fill(strpass)
      await this.signIn.click() 
    }

    
}
    