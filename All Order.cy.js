describe("All Order", ()=> {

    it("Functions", ()=>  {

        cy.viewport(1920, 1080)
        //Log in
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigate to all order page
        cy.get('[href="/orders"] > .q-item > .q-item__section--main').click()

        //Pagination
        cy.get(':nth-child(4) > .q-btn__content').click()
        cy.wait(3000)

        cy.get(':nth-child(5) > .q-btn__content').click()
        cy.wait(3000)

        cy.get(':nth-child(2) > .q-btn__content').click()
        cy.wait(3000)

        //Bulk slips
        cy.get(':nth-child(1) > .q-table--col-auto-width > .q-checkbox').click()
        cy.get(':nth-child(2) > .q-table--col-auto-width > .q-checkbox').click()
        cy.get(':nth-child(3) > .q-table--col-auto-width > .q-checkbox').click()
        cy.get(':nth-child(4) > .q-table--col-auto-width > .q-checkbox').click()
        cy.get(':nth-child(5) > .q-table--col-auto-width > .q-checkbox').click()
        cy.get('.justify-between > .col-auto > .q-btn > .q-btn__content').click()
        cy.wait(3000)

    
        //Navigate to single order
        cy.get(':nth-child(6) > .text-left.td-data').click()

        //Shipped status
        cy.get('.q-field__native').click()
        cy.wait(2000)
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()
        cy.get('.q-ml-md > .q-btn > .q-btn__content').click()
        cy.get('.q-chip > :nth-child(1) > .q-chip__content > :nth-child(1)').should("have.text", 'Shipped')
        cy.wait(2000)

        //Cancelled status
        cy.get('.q-field__native').click()
        cy.wait(2000)
        cy.get(':nth-child(3)>:nth-child(2)>.q-item__label').click()
        cy.get('.q-ml-md > .q-btn > .q-btn__content').click()
        cy.get('.q-chip__content > .ellipsis').should("have.text", 'Cancelled')

        //Refunded status
        cy.get('.q-field__native').click()
        cy.wait(2000)
        cy.get(':nth-child(4)>:nth-child(2)>.q-item__label').click()
        cy.get('.q-ml-md > .q-btn > .q-btn__content').click()
        cy.get('.q-chip__content > .ellipsis').should("have.text", 'Refunded')

        //On-hold status
        cy.get('.q-field__native').click()
        cy.wait(2000)
        cy.get(':nth-child(5)>:nth-child(2)>.q-item__label').click()
        cy.get('.q-ml-md > .q-btn > .q-btn__content').click()
        cy.get('.q-chip__content > .ellipsis').should("have.text", 'On-hold')

        //In Production status
        cy.get('.q-field__native').click()
        cy.wait(2000)
        cy.get(':nth-child(2)>:nth-child(2)>.q-item__label').click()
        cy.get('.q-ml-md > .q-btn > .q-btn__content').click()
        cy.get('.q-chip__content > .ellipsis').should("have.text", 'In Production')

        //Invoice download
        cy.get(':nth-child(1) > .q-btn > .q-btn__content').click()

        //Packaging slip download
        cy.get('.order-section-btns > :nth-child(2) > .q-btn > .q-btn__content').click()


    })
})