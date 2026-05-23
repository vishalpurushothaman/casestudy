import { Page, Locator } from '@playwright/test';

export default class CartPage {
    readonly page: Page
    readonly items: Locator
    readonly contBtn: Locator
    readonly chkoutBtn: Locator
    readonly cartIcon: Locator
    readonly delete : Locator
    readonly itemName: Locator
    readonly deleteMsg : Locator
    readonly addToCart : Locator
    readonly continueShopping : Locator


    constructor(page: Page) {
        this.page = page
        this.cartIcon = this.page.locator('[data-test="nav-cart"]');
        //this.cartIcon = this.page.getByTestId('.nav-item a fa-icon svg');
        this.items = this.page.locator('tbody tr')
        this.itemName = this.page.locator('.product-title')
        this.contBtn = this.page.locator('[data-test="continue-shopping"]')
        this.chkoutBtn = this.page.locator('[data-test="proceed-1"]')
        this.delete = this.page.locator('a.btn.btn-danger')
        this.deleteMsg = this.page.locator('.toast-message')
        this.addToCart = this.page.locator('[data-test="add-to-cart"]')
        this.continueShopping = this.page.locator('[data-test="continue-shopping"]')
        //this.page.getByRole('alert', { name: 'Product deleted.' })


    }


    //Actions
    //continueShopping
    //checkout
    //remove item
    async navigateCart() {
       //await this.addToCart.click()
        
        await this.page.waitForTimeout(5000)
        await this.cartIcon.click()
        await this.page.waitForTimeout(5000)
        await this.page.waitForLoadState('networkidle')
        await this.page.screenshot({ path: './screenshots/Cartpage.png', fullPage: true})
        //await this.page.waitForTimeout(5000)
    }

    async validateItems(){
        const itemsCount = await this.items.count()
        //console.log('Items List...', await this.items.textContent())
        console.log('Items Count...', itemsCount)
        return itemsCount
    }

    async checkOut() {
        await this.chkoutBtn.click()
    }
    async shoppingContinue() {
        await this.page.waitForLoadState('networkidle')
        await this.continueShopping.click()
        //await this.page.waitForTimeout(5000)
        //await this.page.waitForLoadState('networkidle')

    }

    async deleteProduct(deleteItem: string){
            const itemsCount = await this.items.count()

            for ( let i =0; i< itemsCount; i++) {

                const itemText = await this.itemName.nth(i).textContent()
                console.log('Delete Item List', itemText)
                console.log('From main page Item List', deleteItem)
                if(itemText?.trim() === deleteItem)  {
                    console.log('Delete Item inside')
                    //const delContent = await this.delete.innerText()
                    //console.log(this.delete)
                    await this.delete.nth(i).click()
                    await this.page.screenshot({ path: './screenshots/deletepage.png', fullPage: true})
                     //await this.deleteMsg.waitFor({ state: 'visible'})
                    // console.log(await this.deleteMsg.textContent())
                    // await this.deleteMsg.isVisible()
                    
                 break
                }
                //await this.page.waitForTimeout(5000)

    }
}
    async validateDeleteMsg() {
                //console.log(await this.deleteMsg.textContent())
                await this.deleteMsg.isVisible()
                //console.log (await this.deleteMsg.textContent())
                return this.deleteMsg
            }

    async isItemsAdded(): Promise<Locator> {
        return this.items
    }

}    