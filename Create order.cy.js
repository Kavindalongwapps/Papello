describe("Create Order", ()=> {

    it("Manual Order", ()=>  {

        cy.viewport(1920, 1080)
        //Log in
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Create order
        cy.get('.q-toolbar > :nth-child(2) > .q-btn > .q-btn__content').click()
        cy.get('.h1-heading').should("have.text", 'Create Order')
        cy.get(':nth-child(2) > :nth-child(1) > :nth-child(4) > .q-btn > .q-btn__content > .block').click()
        
        //Basket page
        cy.get('.h1-heading').should("have.text", 'Basket')
        cy.get('.upload-img').click()
        cy.get(':nth-child(1) > :nth-child(2) > :nth-child(1) > .q-card > span > .q-img > .q-img__container > .q-img__image').click()
        //cy.get('.edit-button > .q-btn__content').click()
        cy.get('.bg-active-btn').click()

        //Checkout page//
        //Customer details
        cy.get('.h1-heading').should("have.text", 'Customer address')
        cy.get('.q-notification__message').should("have.text", 'Order created successfully!')
        cy.wait(2000)
        cy.get(':nth-child(1)>:nth-child(2)>.q-field>.q-field__inner>:first-child>.q-field__control-container').type("UK")
        cy.wait(2000);
        cy.get(':nth-child(2)>:nth-child(2)>.q-item__label').click()
        cy.get(":nth-child(3)>:first-child>.q-field>.q-field__inner>:first-child>.q-field__control-container").type("Testing")
        cy.get(':nth-child(3)>:nth-child(2)>.q-field>.q-field__inner>:first-child>.q-field__control-container').type("John")
        cy.get(':nth-child(4)>:nth-child(1)>.q-field>.q-field__inner>:first-child>.q-field__control-container').type("18 street")
        cy.get(':nth-child(4)>:nth-child(2)>.q-field>.q-field__inner>:first-child>.q-field__control-container').type("Camden Town")
        cy.get(':nth-child(5)>:nth-child(1)>.q-field>.q-field__inner>:first-child>.q-field__control-container').type("London")
        cy.get(':nth-child(5) > .q-pl-sm > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.wait(2000);
        cy.get(':nth-child(8)>:nth-child(2)>.q-item__label').click()
        cy.get(':nth-child(6)>:nth-child(1)>.q-field>.q-field__inner>:first-child>.q-field__control-container').type("Abc 123")

        //Shipping method
        cy.get('.q-mt-xl > :nth-child(1) > :nth-child(1)').click()
        cy.get('.continue-bttn > .q-btn').click()
        cy.wait(4000)

        //Summary page
        cy.get('.q-notification__message').should("have.text", 'Successfully saved')
        cy.get('.h1-heading').should("have.text", 'Summary')

        //Do payment
        cy.get('.bttn-container > .q-btn').click()
        cy.wait(4000)

        //Complete order
        cy.get('.q-notification__message').should("have.text", 'Order completed successfully!')
        cy.get('.h1-heading').should("have.text", 'All Orders')



    })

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