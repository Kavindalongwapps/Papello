describe("Create Order", ()=> {

    it("Salaes channel order", ()=>  {

        cy.viewport(1920, 1080)
        //Log in
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Sales channel
        cy.get('[href="/sales-channels"] > .q-item > :nth-child(3)').click()
        cy.get(':nth-child(7) > :nth-child(5) > div > .q-btn > .q-btn__content').click()
        cy.wait(2000)
        cy.get('.q-breadcrumbs--last > .q-breadcrumbs__el').should("have.text", 'etsy - Papernote')
        cy.get(':nth-child(4) > :nth-child(6) > div > .q-btn > .q-btn__content').click() //Sales channel order xpath
        cy.get('.q-card__section.col > .q-btn > .q-btn__content').click()
        cy.get(':nth-child(1) > div.row > :nth-child(3) > .q-btn > .q-btn__content > .block').click()

        //Navigate to basket page
        cy.get('.mb-25 > .q-btn > .q-btn__content > .block').click()

        //Add artwork
        cy.get('.h1-heading').should("have.text", 'Basket')
        cy.get('.upload-img').click()
        cy.get(':nth-child(1) > :nth-child(2) > :nth-child(1) > .q-card > span > .q-img > .q-img__container > .q-img__image').click()
        
        //Navigate to checkout
        cy.get('.bg-active-btn').click()
        cy.get('.h1-heading').should("have.text", 'Customer address')

        //Shipping method
        cy.get('.q-notification__message').should("have.text", 'Order created successfully!')
        cy.get('.q-mt-xl > :nth-child(1) > :nth-child(1)').click()
        cy.get('.continue-bttn > .q-btn').click()
        cy.wait(4000)

        //Summary page
        cy.get('.q-notification__message').should("have.text", 'Successfully saved')
        cy.get('.h1-heading').should("have.text", 'Summary')

        //Do Payment
        cy.get('.bttn-container > .q-btn > .q-btn__content').click()
        cy.wait(4000)

        //Complete order
        cy.get('.q-notification__message').should("have.text", 'Order completed successfully!')
        cy.get('.h1-heading').should("have.text", 'All Orders')




    })
})