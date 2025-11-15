const{test,expect}=require('./Fixtures/loginFixture');

test('Login Test' ,async({loginPage})=>{
    await expect(loginPage.locator('.title')).toHaveText('Products');
});