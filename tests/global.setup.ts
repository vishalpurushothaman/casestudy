import {test as setup, expect} from '@playwright/test'
import {STORAGE_STATE} from '../playwright.config'
import {users} from '../testData/user.json'

setup('Login Page', async ({page}) => {

  await page.goto('https://practicesoftwaretesting.com/');
  await page.locator('[data-test="nav-sign-in"]').click();
  await page.locator('[data-test="email"]').click();
  await page.locator('[data-test="email"]').fill('vishalpurushothaman1@gmail.com');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('Krishnannn25@');
  await page.screenshot({ path: './screenshots/login.png', fullPage: true})
  await page.locator('[data-test="login-submit"]').click();
  

  
  //page.waitForTimeout(10000)
  const userName = page.getByText('Vishal Purushothaman', {exact : true})
  await expect(userName).toBeVisible({ timeout: 10000})

  await page.locator('[data-test="nav-home"]').click();

  await page.context().storageState({path: STORAGE_STATE})
  //await expect(page.locator('.img-fluid')).toBeVisible()

})