module.exports = {
  ccButton: '//button[@id="creditcardpaybtn"]',
  confirmButton: '//input[@id="acssubmit"]',
  authResultSelect: "//select[@id='selectAuthResult']",
  authenticated: "//select[@id='selectAuthResult']//option[normalize-space()='(Y) Authentication/Account Verification Successful']",
  unauthenticated: "//select[@id='selectAuthResult']//option[normalize-space()='(N) Not Authenticated /Account Not Verified Transaction denied']",
  cancelledAuthentication: "//select[@id='selectAuthResult']//option[normalize-space()='(N) Authentication Cancelled']",
  authenticationNotAvailable: "//select[@id='selectAuthResult']//option[normalize-space()='(U) Authentication not available']",
  authenticationRejected: "//select[@id='selectAuthResult']//option[normalize-space()='(R) Authentication rejected']",
  authenticationServerError: "//select[@id='selectAuthResult']//option[normalize-space()='(E) Authentication Server Error']",
  apiGatewayAsmPolicyError: "//select[@id='selectAuthResult']//option[normalize-space()='(AI) API Gateway ASM Policy Error']",
  englishLangButton: '#english_lang',
  selectZoneButton: 'role=button[name="Select Zone"]',
  shippingZoneDropdown: '#shipping_zone_dropdown_menu',
  oldAirportZoneOption: 'text=- Old Airport',
  shippingAddressInput: 'role=textbox[name="E.g. 340"]',
  shippingBuildingInput: 'role=textbox[name="E.g. 58"]',
  shippingUnitInput: 'role=textbox[name="E.g. 3"]',
  cardNumberInput: 'role=textbox[name="Card Number"]',
  cardHolderNameInput: 'role=textbox[name="TODO"]',
  expiryInput: 'role=textbox[name="MM/YY"]',
  cvvInput: '#cvv'
};

