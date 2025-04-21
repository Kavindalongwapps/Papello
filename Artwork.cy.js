describe("Artwork Page", ()=> {

    it("Functions", ()=>  {

        cy.viewport(1920, 1080)
      
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()
        cy.wait(2000)

        //Navigate to Artwork page
        cy.get('[href="/artworks"] > .q-item > .q-item__section--main').click()
        cy.get('.h1-heading').should("have.text",'Artwork')
        cy.wait(2000)

        //Upload image
        const yourFixturePath = 'testimage.jpg';
        cy.get("input[type='file']").attachFile(yourFixturePath)
        cy.wait(4000)
        cy.get('.q-notification__message').should("have.text", 'Successfully added all artworks')
        cy.wait(4000)

        cy.get(':nth-child(1) > :nth-child(1) > :nth-child(1) > .q-card > span > .q-img > .q-img__container > .q-img__image').click() //Single artwork
        cy.get('.col-12 > :nth-child(3) > .q-btn > .q-btn__content').click() //Delete
        cy.get('.q-card>:nth-child(3)>.q-btn>:nth-child(2)').click()
        cy.get('.q-notification__message').should("have.text", 'Artwork deleted successfully.')

        //Search Artwork
        cy.get('.search-container>.q-field>.q-field__inner>.q-field__control>:nth-child(2)').type('Testimage{enter}').click()
        cy.contains('testimage').should('be.visible');
        cy.get('.search-container > .q-field > .q-field__inner > .q-field__control > .q-field__append > .q-icon').click()

        //Sort by filter
        cy.get('.q-field__append > .q-icon').click()
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()
        cy.wait(3000)
        cy.get('.q-field__control > :nth-child(2) > .q-icon').click() //Newest

        cy.wait(2000)
        cy.get('.q-field__append > .q-icon').click()
        cy.get(':nth-child(2)>:nth-child(2)>.q-item__label').click()
        cy.wait(3000)
        cy.get('.q-field__control > :nth-child(2) > .q-icon').click() //Oldest

        cy.wait(2000)
        cy.get('.q-field__append > .q-icon').click()
        cy.get(':nth-child(3)>:nth-child(2)>.q-item__label').click()
        cy.wait(3000)
        cy.get('.q-field__control > :nth-child(2) > .q-icon').click() //Recently used
        cy.get('.q-field__append > .q-icon').click()



    })
})