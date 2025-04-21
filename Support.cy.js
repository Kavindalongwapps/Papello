describe("Account Page", ()=> {

    it('Functions', ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()
        cy.wait(2000)

        //Navigate to the support page
        cy.get('[href="/support"] > .q-item > .q-item__section--main').click()
        cy.get('.h1-heading').should("have.text", 'Support')
        cy.wait(2000)

        cy.get(':nth-child(2) > :nth-child(1) > .q-card > .q-card__actions > .q-btn > .q-btn__content').click() //Knowledge Base
        cy.wait(2000)
        cy.get(':nth-child(2) > :nth-child(1) > .q-card > .q-card__actions > .q-btn > .q-btn__content').click() //Getting started
        cy.wait(2000)
        cy.get(':nth-child(2) > :nth-child(1) > .q-card > .q-card__actions > .q-btn > .q-btn__content').click() //Need to chat
        cy.wait(2000)
        cy.get(':nth-child(3) > :nth-child(1) > .q-card > .q-card__actions > .q-btn > .q-btn__content').click() //Production Status
        cy.wait(2000)
        cy.get(':nth-child(2) > .q-card > .q-card__actions > .q-btn > .q-btn__content > .block').click() //Changelog & Roadmap
        cy.wait(2000)
        cy.get(':nth-child(3) > :nth-child(3) > .q-card > .q-card__actions > .q-btn > .q-btn__content').click() //Mailing List
        cy.wait(2000)

        cy.get('[href="https://papello.com/download-centre/"] > .q-item > .side-bar-text').click() //Templates
        cy.wait(2000)

        cy.get('[href="https://help.papello.com/"] > .q-item > .side-bar-text').click() //Knowledge base



    })
})