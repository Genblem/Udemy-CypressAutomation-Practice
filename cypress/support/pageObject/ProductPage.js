import CartPage from "./CartPage";

class ProductPage {
    pageValidation() 
    {
         cy.contains("Shop Name").should("be.visible"); //ตรวจสอบชื่อร้านค้า ว่าถูกต้องไหม
    }

    getCardCount()
    {
        return cy.get("app-card")
    }

    selectFirstProduct()
    {
        cy.get("app-card").eq(0).contains("button", "Add").click();
    }

    gotoCart()
    {
        cy.contains("a", "Checkout").click();
        return new CartPage();
    }

    selectProduct(productName)
    {
        cy.get("app-card")
      .filter(`:contains("${productName}")`)
      .then(($element) => {
        cy.wrap($element).should("have.length", 1);
        cy.wrap($element).contains("button", "Add").click();
      });
    }
}

export default ProductPage;