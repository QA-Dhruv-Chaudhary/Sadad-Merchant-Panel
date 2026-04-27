const { test } = require('@playwright/test');
const { InvoiceCheckoutFlow } = require('../page/invoiceCheckoutMethod');
const { InvoiceCreateFlow } = require('../page/invoiceCreateMethod');

test('Invoice - Complete Flow', async ({ page }) => {
  const create = new InvoiceCreateFlow(page);
  await create.fullflow();
  // const checkout = new InvoiceCheckoutFlow(create.paymentPage);
  // await checkout.shippingPaymentModle();
});

