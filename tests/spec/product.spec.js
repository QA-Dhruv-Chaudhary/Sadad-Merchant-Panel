const { test } = require('@playwright/test');
const { ProductCreateFlow } = require('../page/productCreateMethod');
const { ProductCheckoutFlow } = require('../page/productCheckoutMethod');

test('Product - Create & Checkout', async ({ page }) => {
  const createFlow = new ProductCreateFlow(page);
  const checkoutPage = await createFlow.createProductAndOpenCheckout();

  const checkoutFlow = new ProductCheckoutFlow(checkoutPage);
  await checkoutFlow.fillShippingAndCardDetails();
});

