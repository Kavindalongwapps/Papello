describe("Dashboard page", ()=> {

    it("Functions", ()=>  {

        cy.viewport(1920, 1080)
      
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //view products button
        cy.get(':nth-child(1) > .q-card > .q-card__actions > .q-btn > .q-btn__content > .block').click()
        cy.get('.h1-heading.mb-25').should('have.text', "Products")
        cy.go('back');
        //cy.get('meta[name="description"]').should('have.attr', 'content', 'Papello UI');

        //Getting started button
        cy.wait(2000)
        cy.get(':nth-child(2) > .q-card > .q-card__actions > .q-btn > .q-btn__content > .block').click()
        cy.go('back');

        //Order history
        cy.wait(2000)
        cy.get(':nth-child(3) > .q-card > .q-card__actions > .q-btn > .q-btn__content > .block').click()
        cy.get('.h1-heading').should('have.text', "All Orders")
        cy.go('back');
        

        //Popular products create order button
        cy.wait(2000)
        cy.get(':nth-child(1) > :nth-child(1) > .q-card > .q-card__section > .q-btn').click()
        cy.get('.q-field__native.row.items-center').should("have.text", 'Posters & Prints')
 



    })


})