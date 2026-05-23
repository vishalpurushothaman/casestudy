import { Page, Locator } from '@playwright/test';

export default class ProductListPage {
    readonly page: Page
    readonly item1: Locator
    readonly item2: Locator
    readonly addToCart: Locator
    readonly itemsList: Locator
    readonly successMsg: Locator
    // readonly backToProd: Locator
    // readonly removeItem1: Locator
    // readonly cartLink: Locator
    // readonly heading: Locator
    readonly homeBtn: Locator


    constructor(page: Page) {
        this.page = page

        this.item1 = this.page.locator('.card-body').nth(1)
        this.item2 = this.page.getByAltText('Pliers')
        
        this.homeBtn =  this.page.locator('[data-test="nav-home"]')
        this.itemsList = this.page.locator('.container a div h5')
        this.successMsg = this.page.locator('.toast-message')
        this.addToCart = this.page.locator('[data-test="add-to-cart"]')
        

    }

    



        async addItemToCart(itemName: string) {


            await this.page.waitForLoadState('networkidle')
            
            //await this.page.waitForTimeout(5000)
            console.log( await this.itemsList.allTextContents())
            await this.page.screenshot({ path: './screenshots/homepage.png', fullPage: true})
            const itemsCount = await this.itemsList.count()
            //const item1 = await this.itemsList.nth(1).textContent()
            console.log(itemsCount)
            //await this.itemsList.filter({hasText: new RegExp(`^${itemName} $`) }).click()
//    await page.waitForTimeout(2000)
             const item = this.page.getByText(`${itemName}`)
             console.log('check...',item)

            for ( let i =0; i< itemsCount; i++) {
        
                const itemText = await this.itemsList.nth(i).textContent()
                console.log('Item List', itemText)
                if(itemText?.trim() === itemName)  {
                    await this.itemsList.nth(i).click()
                    await this.page.waitForLoadState('networkidle')
                    await this.page.waitForTimeout(5000)
                    await this.page.screenshot({ path: './screenshots/product.png', fullPage: true})
                    await this.addToCart.click()
                 break
        }
    }
           // await this.addToCart.click()
            //await this.homeBtn.click()
            //await this.page.waitForTimeout(5000)
            



            

        }


        async validateSuccessMsg() {
                await this.addToCart.click()
                await this.page.screenshot({ path: './screenshots/success.png', fullPage: true})
               return await this.successMsg.isVisible()

               //await this.homeBtn.click()
            }

        
        // async viewCartPage() {
        //     await this.cartLink.click()
        // }

        // async isUserValid(): Promise<Locator> {
        //     return this.heading
        // }

       


}