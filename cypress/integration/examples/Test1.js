/// <reference types="cypress" />

describe('My First Test Suite', function() 
{
    it('My First Test case',function() {

    cy.visit("https://rahulshettyacademy.com/seleniumPractise")     
    cy.get('.search-keyword').type('ca')
    cy.wait(2000)
    //selenium get hit url in browser, cypress get acts like findElemment of selenium
    cy.get('.product').should('have.length', 5)
    cy.get('.product:visible').should('have.length',4)
    //Parent child chaining
    cy.get('.products').as('productLocator') // assign ให้ .products เป็น productLocator ซึ่งใช้แทน class ตัวอื่น ๆ ได้ 
    cy.get('@productLocator').find('.product').should('have.length', 4)
    cy.get(':nth-child(3) > .product-action > button ' ).click() // css selector 
    cy.get('@productLocator').find('.product').eq(1).contains('ADD TO CART').click().then(function() // .then(fuction()) is manaully fix the customize commands
    {
        console.log('sf') // console.log เป็น command ของ js ซึ่งไม่ใช่ cypress command จึงต้องใช้ .then เพื่อไม่ให้ console ทำงานก่อน run test    
    })
    cy.get('@productLocator').find('.product').each(($el, index, $list) => { // วนลูปหัวข้อชื่อผัก 
    const textVeg = $el.find('h4.product-name').text()
        if(textVeg.includes('Cashews')) 
        {
            cy.wrap($el).find('button').click() // ใช้ cy.wrap เพิ่ม
        }
    })

    // assert if logo text is correctly displayed
    cy.get('.brand').should('have.text', 'GREENKART')

    // this is to print  in logs
    cy.get('.brand').then(function(logoElement)
    {
        cy.log(logoElement.text())
    })

        // const logo = cy.get('.brand')
        // cy.log(cy.get('.brand').text())
        // cy.log(logo.text()) 

    //fixture
    
    } )

    } )