import ProductPage from "./ProductPage";

class HomePage {

visitProcess(url)
{
    cy.visit(url)
}

 login(username,password)
 {
     cy.get("#username.form-control").type(username); // กรอก user
    cy.get("#password.form-control").type(password); // กรอก pass
    cy.contains("Sign In").click(); // คลิ๊กที่ปุ่ม Sign in (ตรวจสอบชื่อปุ่มใช้ .contains)
    return new ProductPage();
 }
 
 
}

export default HomePage;
