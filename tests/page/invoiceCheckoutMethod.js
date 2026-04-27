const locator = require('../locator/invoiceCheckout');
const overallData = require('../data/overalldata.json');

const waitHalfSecond = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
};

class InvoiceCheckoutFlow {
  constructor(page) {
    this.page = page;
  }

  get getbbData() {
    return {
      ...overallData.shippingData,
      ...overallData.CCDetail,
    };
  }

  async shippingPaymentModle() {
    const data = this.getbbData;
    const targetPage = this.page;

    await targetPage.locator(locator.englishLangButton).click();
    await waitHalfSecond();

    await this.domestic();
    
    await targetPage.locator(locator.cardNumberInput).click();
    await waitHalfSecond();
    await targetPage.locator(locator.cardNumberInput).type(data.cardNumber);
    await waitHalfSecond();

    await targetPage.locator(locator.cardHolderNameInput).click();
    await waitHalfSecond();
    await targetPage.locator(locator.cardHolderNameInput).type(data.cardHolderName);
    await waitHalfSecond();

    await targetPage.locator(locator.expiryInput).click();
    await waitHalfSecond();
    await targetPage.locator(locator.expiryInput).type(data.expiry);
    await waitHalfSecond();

    await targetPage.locator(locator.cvvInput).click();
    await waitHalfSecond();
    await targetPage.locator(locator.cvvInput).type(data.cvv);
    await waitHalfSecond();
  }

  async domestic() {
    
    await targetPage.locator(locator.selectZoneButton).click();
    await waitHalfSecond();
    await targetPage.locator(locator.shippingZoneDropdown).locator(locator.oldAirportZoneOption).click();
    await waitHalfSecond();

    await targetPage.locator(locator.shippingAddressInput).click();
    await waitHalfSecond();
    await targetPage.locator(locator.shippingAddressInput).type(data.shippingAddress);
    await waitHalfSecond();

    await targetPage.locator(locator.shippingBuildingInput).click();
    await waitHalfSecond();
    await targetPage.locator(locator.shippingBuildingInput).type(data.shippingBuilding);
    await waitHalfSecond();

    await targetPage.locator(locator.shippingUnitInput).click();
    await waitHalfSecond();
    await targetPage.locator(locator.shippingUnitInput).type(data.shippingUnit);
    await waitHalfSecond();

  }

  async international(){
    await page.getByRole('button', { name: 'Select Country' }).click();
    await page.getByRole('textbox', { name: 'Search countries...' }).click();
    await page.getByRole('textbox', { name: 'Search countries...' }).fill('india');
    await page.locator('#country_dropdown_menu').getByText('India').click();
    await page.getByRole('textbox', { name: 'Address Line 1' }).click();
    await page.getByRole('textbox', { name: 'Address Line 1' }).fill('1234');
    await page.getByRole('textbox', { name: 'Address Line 2' }).click();
    await page.getByRole('textbox', { name: 'Address Line 2' }).fill('5678');
    await page.getByRole('textbox', { name: 'Zip Code' }).click();
    await page.getByRole('textbox', { name: 'Zip Code' }).fill('383420');
  }
}

module.exports = { InvoiceCheckoutFlow };

