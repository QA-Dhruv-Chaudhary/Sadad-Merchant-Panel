const locator = require('../locator/bbtest');
const bbData = require('../data/bbtest.json');

const waitHalfSecond = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
};

class bbtestFlow {
  constructor(page) {
    this.page = page;
    this.paymentPage = null;
  }

  get getbbData() {
    return bbData.bbtestFlow[0];
  }

  getBy(name) {
    return this.page.locator(locator[name]);
  }

  async gotoLoginPage() {
    const data = this.getbbData;
    await this.page.goto(data.loginUrl);
    await waitHalfSecond();
  }

  async enterLoginCredentials() {
    const data = this.getbbData;
    await this.getBy('mobileNumberInput').click();
    await waitHalfSecond();
    await this.getBy('mobileNumberInput').fill(data.mobileNumber);
    await waitHalfSecond();
    await this.getBy('passwordInput').click();
    await waitHalfSecond();
    await this.getBy('passwordInput').fill(data.password);
    await waitHalfSecond();
    await this.getBy('loginButton').click();
    await waitHalfSecond();
  }

  async handleOtpStep() {
    const data = this.getbbData;
    await this.getBy('otpInputs').first().click();
    await waitHalfSecond();
    await this.getBy('otpInputs').first().fill(data.otp1);
    await waitHalfSecond();
    await this.getBy('otpInputs').nth(1).fill(data.otp2);
    await waitHalfSecond();
    await this.getBy('otpInputs').nth(2).fill(data.otp3);
    await waitHalfSecond();
    await this.getBy('otpInputs').nth(3).fill(data.otp4);
    await waitHalfSecond();
    await this.getBy('otpInputs').nth(4).fill(data.otp5);
    await waitHalfSecond();
    await this.getBy('otpInputs').nth(5).fill(data.otp6);
    await waitHalfSecond();
  }

  async completeLogin() {
    await this.gotoLoginPage();
    await this.enterLoginCredentials();
    await this.handleOtpStep();
  }

  async navigateToInvoicePage() {
    await this.getBy('serviceDropdownArrow').first().click();
    await waitHalfSecond();
    await this.getBy('onlinePaymentOption').click();
    await waitHalfSecond();
    await this.getBy('invoiceLink').click();
    await waitHalfSecond();
  }

  async fillInvoiceBasicDetails() {
    const data = this.getbbData;
    await this.getBy('createInvoiceButton').click();
    await waitHalfSecond();
    await this.getBy('descriptionInput').click();
    await waitHalfSecond();
    await this.getBy('descriptionInput').fill(data.description);
    await waitHalfSecond();
    await this.getBy('amountInput').click();
    await waitHalfSecond();
    await this.getBy('amountInput').fill(data.amount);
    await waitHalfSecond();
    await this.getBy('quantityInput').click();
    await waitHalfSecond();
    await this.getBy('quantityInput').fill(data.quantity);
    await waitHalfSecond();
    await this.getBy('phoneInput').click();
    await waitHalfSecond();
    await this.getBy('phoneInput').fill(data.invoicePhone);
    await waitHalfSecond();
    await this.getBy('clientNameInput').click();
    await waitHalfSecond();
    await this.getBy('clientNameInput').press('ControlOrMeta+a');
    await waitHalfSecond();
    await this.getBy('clientNameInput').fill(data.clientName);
    await waitHalfSecond();
  }

  async fillShippingDetails() {
    const data = this.getbbData;
    await this.getBy('addShippingLabel').click();
    await waitHalfSecond();
    await waitHalfSecond();
    await this.getBy('shippingWeightInput').click();
    await waitHalfSecond();
    await this.getBy('shippingWeightInput').fill(data.shippingWeight);
    await waitHalfSecond();
    await this.getBy('shippingTypeInput').click();
    await waitHalfSecond();
    await this.getBy('shippingTypeInput').fill(data.shippingType);
    await waitHalfSecond();
    await this.getBy('sendInvoiceButton').click();
    await waitHalfSecond();
  }

  async submitInvoiceandCopyLink() {
    //await this.getBy('todayFilter').click();
    //await waitHalfSecond();
    await waitHalfSecond();
    await this.getBy('firstInvoiceCopyLink').click();
  }

  async pasteIntoNewTab(){
    const oldBaseUrl = 'https://aks-invoice.sadadqa.com/';
    const newBaseUrl = 'https://aks-invoice-py.sadadqa.com/';

    await this.page.context().grantPermissions(['clipboard-read']);

    const copiedInvoiceLink = await this.page.evaluate(async () => {
      return navigator.clipboard.readText();
    });

    const newTab = await this.page.context().newPage();
    await newTab.goto(copiedInvoiceLink, { waitUntil: 'domcontentloaded' });
    await waitHalfSecond();

    const editModeUrl = newTab.url();
    const newLink = editModeUrl.startsWith(oldBaseUrl)
      ? editModeUrl.replace(oldBaseUrl, newBaseUrl)
      : editModeUrl;

    await newTab.goto(newLink, { waitUntil: 'domcontentloaded' });
    await waitHalfSecond();
    this.paymentPage = newTab;
  }

  async shippingPayment(){
    const data = this.getbbData;
    const targetPage = this.paymentPage || this.page;

    await targetPage.locator(locator.englishLangButton).click();
    await waitHalfSecond();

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

  async creteandPayment() {
    await this.completeLogin();
    await this.navigateToInvoicePage();
    await this.fillInvoiceBasicDetails();
    await this.fillShippingDetails();
    await this.submitInvoiceandCopyLink();
    await this.pasteIntoNewTab();
  }

  async onlyPayment(){
    await this.completeLogin();
    await this.navigateToInvoicePage();
    await this.submitInvoiceandCopyLink();
    await this.pasteIntoNewTab();
    await this.shippingPayment();
  }
}

module.exports = { bbtestFlow };
