describe('file upload use cases', () => {
    
    it('Testing Functions', ()=> {
        cy.viewport(1920, 1080)
      
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        cy.get('.q-toolbar > :nth-child(2) > .q-btn > .q-btn__content').click()
        cy.get('[style="margin: 0px -16px;"] > :nth-child(1) > :nth-child(1) > :nth-child(2) > .q-btn').click()
        //cy.get(':nth-child(1)>.q-img__content>.absolute-full>.absolute-full').click()

        cy.wait(3000)
        cy.get('.button-wrapper > .q-btn > .q-btn__content > .block').click() //Edit template
        cy.get(':nth-child(3).q-field>.q-field__inner>.q-field__control>.q-field__control-container').clear().type("600") //Production File Size - Width - (pixels)
        cy.get(':nth-child(5).q-field>.q-field__inner>.q-field__control>.q-field__control-container').clear().type("600") //Production File Size - Height - (pixels)
        cy.get(':nth-child(3)>.row>:nth-child(3)>:nth-child(2)').click() //Save

        cy.wait(2000)
        cy.get('.button-wrapper > .q-btn > .q-btn__content > .block').click() //Edit template
        cy.get(':nth-child(1)>:nth-child(1)>:nth-child(3)>.row>:nth-child(2)>:nth-child(2)').click() //Cancel

    })

})