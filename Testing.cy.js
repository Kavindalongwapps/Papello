describe("Add product", ()=> {


it("Functions", ()=>  {

    cy.viewport(1920, 1080)
  
    cy.visit("https://staging.papello.com/auth/login")
    cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
    cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
    cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

    //Navigating to add product page
    cy.get('[href="/add-products"] > .q-item > .q-item__section--main').click()

  // Select the papertype dropdown

  cy.get(':nth-child(17) > :nth-child(6) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()//Paper type //AT
  
  cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click() 

  cy.get(':nth-child(17) > :nth-child(7) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container').click()

  cy.wait(2000)
  
  cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

  cy.get(':nth-child(17) > :nth-child(8) > .q-field > .q-field__inner > .q-field__control').click()

  cy.wait(2000)
  
  cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()


})

 
})