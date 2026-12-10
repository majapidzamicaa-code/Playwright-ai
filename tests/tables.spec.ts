import {test, expect} from '@playwright/test'

test("static web table", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const StaticWebPage = page.locator('table[name=BookTable]')

    const rows = StaticWebPage.locator('tr')

    console.log(await rows.count())

    console.log(await rows.first().textContent())
    console.log(await rows.last().textContent())
    console.log(await rows.nth(2).textContent())

    const exactRow = rows.filter({hasText: 'Learn Java'})
    const price = exactRow.locator('td').last()
    await expect(price).toHaveText('500')

    await expect(exactRow).toHaveCount(1)


})

test ("static web tabele 2", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const StaticTable = page.locator('table[name=BookTable]')

    await expect(StaticTable).toBeVisible()

    const rows2= StaticTable.locator('tr')

    const Mukeshrows = rows2.filter({hasText:'Mukesh'})

    await expect(Mukeshrows).toHaveCount(2)


    for (const row of await Mukeshrows.all()){

        console.log(await row.locator('td').nth(0).textContent())
    }

    const price1 = Mukeshrows.nth(0).locator('td').last()
    await expect(price1).toHaveText('500')
    const price2 = Mukeshrows.nth(1).locator('td').last()
    await expect(price2).toHaveText('3000')

    const MasterInJS = rows2.filter({hasText:"Master In JS"})
    await  expect(MasterInJS.locator('td').nth(1)).toHaveText('Amit')












})