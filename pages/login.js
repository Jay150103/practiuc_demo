console.log("its completed");
//bjncjbcjajcajckacnjj
console.log("javascript");

import {test,expect} from "@playwright/test";
test("test demo ",async ({page}) =>{
    console.log("hiii");
    await page.goto("https://www.linkedin.com/in/jay-kadu-28202a2a1/");
    const userName = page.locator('//input[@class="input__input"]');
    const password =  page.locator('class="input__input"');
    await expect(page).toHaveURL("https://www.linkedin.com/in/jay-kadu-28202a2a1/");
})