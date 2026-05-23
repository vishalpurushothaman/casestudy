import { Page, Locator } from '@playwright/test';

export default class HomePage{
    readonly page: Page
    readonly homeBtn: Locator
    readonly newArticle: Locator
    //signInBtn: Locator
    readonly yourFeed: Locator
    readonly globalFeed: Locator
    //signUpBtn: Locator


    constructor(page: Page) {
        this.page = page
        this.homeBtn = this.page.getByRole('link', {name : 'Home'})
        this.newArticle = this.page.getByRole('link', {name: 'New article'})
        this.yourFeed = this.page.getByRole('link', {name : 'Your Feed'})
        this.globalFeed = this.page.getByRole('link', { name : 'Global Feed'})
    }

    async createArticle() { 
        this.newArticle.click()   

    }


}