describe("Product page", ()=> {

    it("Functions", ()=>  {

        cy.viewport(1920, 1080)
      
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        cy.get('[href="/products"] > .q-item > .q-item__section--main').click()
        cy.get(':nth-child(1) > :nth-child(2) > :nth-child(1) > .q-card > .q-card__section > :nth-child(1) > .q-toggle > .q-toggle__inner').click()
        cy.wait(2000)
        cy.go('back')
        cy.get(':nth-child(1) > :nth-child(2) > .q-card > .q-card__section > .q-my-sm').should('have.text', "Framed Prints")

        cy.get('[href="/products"] > .q-item > .q-item__section--main').click()
        cy.get(':nth-child(1) > :nth-child(2) > :nth-child(1) > .q-card > .q-card__section > :nth-child(1) > .q-toggle > .q-toggle__inner').click()
        cy.wait(2000)
        cy.go('back')
        cy.contains("Framed Prints").should('not.exist');


    })

})