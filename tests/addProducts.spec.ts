import { test, expect } from '@playwright/test';
import {items} from '../testData/items.json'
import ProductListPage from '../pages/ProductListPage';
import CartPage from '../pages/CartPage';




test.describe('Add a products', () => {
   let productListPage : ProductListPage 
   let cartPage : CartPage

   test.beforeEach(async ({page})=> {

    await page.goto('https://practicesoftwaretesting.com/')
    productListPage = new ProductListPage (page)
    cartPage = new CartPage(page)
})

    test('test...', async ({ page})=> {
        
        
       await productListPage.addItemToCart(items[0].name)
       
       await productListPage.validateSuccessMsg()
       

    //   await productListPage.addItemToCart(items[1].name)
       
    //    await productListPage.validateSuccessMsg()
       //Validating Cart Page
         await cartPage.navigateCart()
       // await cartPage.shoppingContinue()
        await cartPage.validateItems()
        const itemCount = await (await cartPage.isItemsAdded()).count()
        console.log("Items count..", itemCount)



        await cartPage.deleteProduct('Pliers')
        
        //console.log((await cartPage.validateDeleteMsg()).innerText())
        // console.log(DelMsg)

        
    })
    // test('Validate Cart page...', async( { page }) => {

    //     await cartPage.navigateCart()
    //     await cartPage.validateItems()


    //     // await listPage.addItemToCart(items[0].name)
    //     // await listPage.addItemToCart(items[1].name)
    //     const itemCount = await (await cartPage.isItemsAdded()).count()
    //     console.log("Items count..", itemCount)
    //     // expect(itemCount).toEqual(2)
    //     // expect(itemCount).toBeGreaterThan(0)
    //     // if(itemCount > 0) {
    //     //     await cartPage.checkOut()

    //     // }

    // })

})