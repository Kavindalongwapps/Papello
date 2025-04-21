describe("Attributes Page", ()=> {

    it('Attributes', ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigate to attributes page
        cy.get('[href="/attributes"] > .q-item > .q-item__section--main').click()
        cy.get('.h1-heading').should("have.text", 'Product Attributes')
        cy.wait(3000)

        //Create Attribute+
        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click() //Create Attribute Btn
        cy.get(".q-card>:nth-child(1)").should("have.text", 'Create attributeX')
        cy.get(":nth-child(3)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container").type("Testing") //Attribute Name
        cy.get(':nth-child(4)>.q-field__inner>.q-field__control>.q-field__control-container').type("Term1, Term2, Term3") //Add Terms
        cy.get(':nth-child(6)>.q-field__inner>.q-field__control>.q-field__control-container').click() //Select Categories
        cy.get(":nth-child(1)>:nth-child(2)>.q-item__label").click()
        cy.get(".q-card__actions>.q-btn>:nth-child(2)").click() //Add new attribute
        //cy.get('.q-notification__message').should('have.text', "Attribute added successfully !") 

        //Add another term
        cy.get(':nth-child(13) > .text-right > .tbl-actions > :nth-child(1)').click() //+ btn
        cy.get(':nth-child(4)>.q-field__inner>.q-field__control>.q-field__control-container').type("Term1") //Add Terms
        cy.get(".q-card__actions>.q-btn>:nth-child(2)").click() //Add new attribute 

        //Edit Terms
        cy.get(':nth-child(13) > .text-right > .tbl-actions > :nth-child(2)').click()
        cy.get(':nth-child(2)>.term-row>:nth-child(2)').click() //Delete icon
        cy.get('.q-card>:nth-child(3)>.q-btn >:nth-child(2)').click() //delete btn
        cy.get('.q-notification__message').should('have.text', "Delete term successfully !") 

        //Delete attribute
        cy.get(':nth-child(13) > .text-right > .tbl-actions > :nth-child(3)').click() //delete icon
        cy.get('.q-card >:nth-child(3)>.q-btn>:nth-child(2)').click() //delete btn 



    })

    it("Variations", ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigate to attributes page
        cy.get('[href="/attributes"] > .q-item > .q-item__section--main').click()

        //Variations//
        cy.get(':nth-child(2) > .cursor-pointer').click()
        cy.wait(3000)

        //Create Variation
        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click()
        cy.get('.q-card > :nth-child(1) > .h1-heading').should("have.text", 'Create variation')
        cy.get(":nth-child(3)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container").type("Testing Variation") //Variation Name
        cy.get(":nth-child(4)>.q-field__inner>.q-field__control>.q-field__control-container").type("Variation1, Variation2, Variation3") //Add Variants
        cy.get('.q-card__actions > .q-btn > .q-btn__content > .block').click()
        cy.get('.q-notification__message').should('have.text', "Variation added successfully !")

        cy.wait(3000)
        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click()
        cy.get('.q-card > :nth-child(1) > .q-btn > .q-btn__content').click() //Close button
        

        //Add another term
        cy.wait(3000)
        cy.get(':nth-child(1) > .text-right > .tbl-actions > :nth-child(1)').click()
        cy.get(":nth-child(4)>.q-field__inner>.q-field__control>.q-field__control-container").type("Variation 4") //Add another Variant
        cy.get('.q-card__actions > .q-btn > .q-btn__content > .block').click()

        //Edit/Delete term
        cy.get(':nth-child(1) > .text-right > .tbl-actions > :nth-child(2)').click()
        cy.get(':nth-child(5) > .term-row > :nth-child(4) > .q-icon').click()
        cy.get('.q-card >:nth-child(3)>.q-btn>:nth-child(2)').click()




    })


    it("Categories", ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigate to attributes page
        cy.get('[href="/attributes"] > .q-item > .q-item__section--main').click()
        cy.wait(2000)

        //Categories
        cy.get('.q-col-gutter-sm > :nth-child(3) > .cursor-pointer').click()
        cy.wait(2000)

        //Create category
        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click()
        cy.get('.q-card > :nth-child(1) > .h1-heading').should("have.text", 'Create category')
        cy.get(':nth-child(3)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Test Category")
        cy.get(":nth-child(4)>.q-field__inner>.q-field__control>.q-field__control-container").type("Category Description")

        cy.get('.text-active') //Upload image
        const yourFixturePath = 'testimage.jpg';
        cy.get("input[type='file']").attachFile(yourFixturePath)

        cy.wait(2000)
        cy.get('.q-card__actions > .q-btn > .q-btn__content > .block').click()

        cy.get('.q-notification__message').should('have.text', "Category added successfully!")


    })
})