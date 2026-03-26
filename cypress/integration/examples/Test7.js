/// <reference types="cypress" />

const cypress = require("cypress")

 
describe('My Second Test Suite', function() 
{
 
it(' FirstTest case',function() {
 
cy.visit(Cypress.env('url')+"/AutomationPractice/")
 
// cy.get('div.mouse-hover-content').invoke('show')
cy.contains('Top').click({force: true})
cy.url().should('include', 'top')
 
 
})

})