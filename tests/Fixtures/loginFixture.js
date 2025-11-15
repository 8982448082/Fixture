const base =require('@playwright/test').test;
const {expect} = require('@playwright/test');

exports.test = base.extend({
    loginPage: async ({browser}, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();


        await page.goto('https://www.saucedemo.com/');
        await page.fill('#user-name', 'problem_user');
        await page.fill('#password', 'secret_sauce');
        await page.click('#login-button');

        console.log('Login successful');

        await use(page);
        await context.close();
    }});

exports.expect = expect;