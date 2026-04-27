const productData = require('../data/product.json');
const productCheckoutLocator = require('../locator/productCheckout');

class ProductCheckoutFlow {
  constructor(page) {
    this.page = page;
  }

  get checkout() {
    return productData.checkout;
  }

  getBy(name) {
    return this.page.locator(productCheckoutLocator[name]);
  }

  async fillShippingAndCardDetails() {
    // Blank for now (framework placeholder).
  }
}

module.exports = { ProductCheckoutFlow };

