import HomePage from "../../support/pageObject/homePage";

describe("End to End ecommerce Test", function () {
  before(function () {
    //run before all test in this block
    cy.fixture("example").then(function (data) {
      this.data = data;
      this.homepage = new HomePage();
    });
  });

  it("Submit Order", function () {
    const productName = this.data.productName;

    this.homepage.visitProcess(
      "https://rahulshettyacademy.com/loginpagePractise/#",
    );
    const productPage = this.homepage.login(this.data.user, this.data.pass);
    productPage.pageValidation();
    productPage.getCardCount().should("have.length", 4); // ตรวจสอบสินค้าครบตามจำนวนไหม;
    productPage.selectProduct(productName);
    productPage.selectFirstProduct();
    const cartPage = productPage.gotoCart();
    cartPage.sumOfProduct().then(function (sum) {
      expect(sum).to.be.lessThan(200000);
    });
    const confirmationPage = cartPage.checkOutItem();
    confirmationPage.submitFormDetails();
    confirmationPage.getAlertMessage().should("contain", "Sqquccess");
  });
});
