class ConfirmationPage {
  submitFormDetails() {
    cy.get("#country").click().type("india");
    cy.get(".suggestions ul li a").click();
    cy.contains("Purchase").click();
    
  }

  getAlertMessage() {
    return cy.get(".alert-success")
  }
}

export default ConfirmationPage;
