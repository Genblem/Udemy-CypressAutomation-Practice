/// <reference types="cypress" />
 
describe('My Second Test Suite', function() 
{
 
it(' FirstTest case',function() {

//rahulshettyacademy.com    
cy.visit(Cypress.env('url')+"/AutomationPractice/")

cy.get('#opentab').then(function(e1)
{
    const url=e1.prop('href')
    cy.visit(url) //qaclickacademy.com
    cy.origin(url, () => 
    {
     cy.get("div.sub-menu-bar a[href*='about']").click()        
    })
    
})

})
})
