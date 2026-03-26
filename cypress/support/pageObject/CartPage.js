import ConfirmationPage from "./ConfirmationPage";

class CartPage {
    checkOutItem() {
            cy.contains("Checkout").click();
            return new ConfirmationPage;
    }

    sumOfProduct() {
        let sum = 0;

    return cy.get("tr td:nth-child(4) strong")
      .each(($el) => {
        const amount = Number($el.text().split(" ")[1].trim());
        sum = sum + amount;
      })

      .then(function () {
        return sum;
      });
    }
}

export default CartPage;