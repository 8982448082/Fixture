const{test,expect}=require('./Fixtures/loginFixture.js');
test('Add item to cart' ,async({loginPage})=>{

    await loginPage.click('.inventory_item button'); // Add to cart
  await loginPage.click('.shopping_cart_link'); // Go to cart

  await expect(loginPage.locator('.cart_item')).toBeVisible(); // Verify item is in cart
  console.log('Item successfully added to cart');
});