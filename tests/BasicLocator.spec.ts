import test from '@playwright/test'
test("Locator using CSS",async({page})=>{
    await page.goto("https://login.salesforce.com/?locale=in")
    await page.locator("#username").fill("dilipkumar.rajendran@testleaf.com")
    await page.locator("[name='pw']").fill("TestLeaf@2025")
    await page.locator("input[id='Login']").click()
    await page.waitForTimeout(12000)
    let title = await page.title()
    console.log(title)
 })