const { test } = require('@playwright/test');
const { bbtestFlow } = require('../page/bbtestMethod');

test('BB Test - Complete Invoice Flow', async ({ page }) => {
  const flow = new bbtestFlow(page);
  await flow.onlyPayment();
  await flow.shippingPayment();
});
