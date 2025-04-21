describe("UsersGroups Page", ()=> {

    it('Functions', ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()


        //Navigate to Users/Groups
        cy.get('[href="/users"] > .q-item > .q-item__section--main').click()
        cy.get('.h1-heading').should("have.text", 'Users/Groups')

        //Create user
        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click()
        cy.get(":nth-child(3)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container").type('Testingpapello1@yopmail.com') //Email
        cy.get(':nth-child(4)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container').click() //Role
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()


        cy.get(':nth-child(5)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container').click() //Permission group
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()
        cy.get('.bg-active-btn > .q-btn__content > .block').click() //Invite & Close
        cy.wait(2000)
        cy.get('.q-notification__message').should('have.text', "User invited successfully!")
        

        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click()
        cy.get('.q-card__actions > .bg-white > .q-btn__content > .block').click() //Cancel
        


    })
})