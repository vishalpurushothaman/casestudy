import { Page, Locator } from '@playwright/test';

export default class CreateArticle{
    readonly page: Page
    readonly articleTitle: Locator
    readonly aboutArticle: Locator 
    readonly markdownArticle: Locator
    //tags: Locator
    readonly publishArticle: Locator
    //signUpBtn: Locator


    constructor(page: Page) {
        this.page = page
        this.articleTitle = this.page.getByRole('textbox', { name: 'Article Title' })
        this.aboutArticle =  this.page.getByRole('textbox', { name: 'What\'s this article about?' })
        this.markdownArticle = this.page.getByRole('textbox', { name: 'Write your article (in' })
        this.publishArticle = this.page.getByRole('button', { name : 'Publish Article'})
    }

    async articlePublish() {
        this.publishArticle.click()

    }


}