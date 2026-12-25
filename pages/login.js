console.log("its completed");
//bjncjbcjajcajckacnjj
console.log("javascript");

import {test,expect} from "@playwright/test";
test("test for github jus practise",async ({page}) =>{
    console.log("hiii");
    await page.goto("https://www.linkedin.com/in/jay-kadu-28202a2a1/");
    await expect(page).toHaveURL("https://www.linkedin.com/in/jay-kadu-28202a2a1/");
})