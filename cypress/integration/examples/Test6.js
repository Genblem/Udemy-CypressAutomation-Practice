/// <reference types="cypress" />
 
describe('My Second Test Suite', function() 
{
 
it(' FirstTest case',function() {
 
//Check boxes
cy.visit(Cypress.env('url')+"/AutomationPractice/")
 
cy.get('tr td:nth-child(2)').each(($el, index, $list) => {
    // 1. ดึงข้อความจาก Element ปัจจุบัน ($el)
    const text = $el.text();

    // 2. ตรวจสอบว่าข้อความมีคำว่า "Python" หรือไม่
    if (text.includes("Python")) {
        // 3. ถ้าเจอ "Python" ให้หา Element ถัดไป
        cy.get('tr td:nth-child(2)').eq(index).next().then(($price) => {
            // 4. ดึงข้อความจาก Element ถัดไป
            const priceText = $price.text();

            // 5. ตรวจสอบว่าข้อความที่ดึงมาตรงกับ '25' หรือไม่
            expect(priceText).to.equal('25');
        });
    }
})
})
 
 
})