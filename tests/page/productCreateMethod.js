const overallData = require('../data/overalldata.json');
const productData = require('../data/product.json');
const productCreateLocator = require('../locator/productCreate');

class ProductCreateFlow {
  constructor(page) {
    this.page = page;
    this.checkoutPage = null;
  }

  get auth() {
    return overallData.auth;
  }

  get product() {
    return productData.product;
  }

  getBy(name) {
    return this.page.locator(productCreateLocator[name]);
  }

  async createProductAndOpenCheckout() {
    // Blank for now (framework placeholder).
    // Keep spec/method wiring working by returning a page instance.
    this.checkoutPage = this.page;
    return this.checkoutPage;
  }
}

module.exports = { ProductCreateFlow };

