describe("Shipping Page", ()=> {

    it('Functions', ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(6)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(7)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigating shipping page
        cy.get('[href="/shipping"] > .q-item > .q-item__section--main').click()
        cy.get('.h1-heading').should("have.text", 'Shipping')

        //Create Zone
        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click()
        cy.get(':nth-child(1)>:nth-child(2)>.q-field>.q-field__inner>:nth-child(1)>.q-field__control-container').type("Testing Zone") //Zone name
        cy.get(':nth-child(2)>:nth-child(2)>.q-field>.q-field__inner>:nth-child(1)>.q-field__control-container').click() //Zone regions
        cy.get('.q-card>:nth-child(1)>.q-field__inner>.q-field__control>.q-field__control-container').type("Sri lanka")
        cy.get(':nth-child(2)>.q-checkbox__inner>.q-checkbox__bg>.q-checkbox__svg').click()
        cy.wait(2000)

        //Shipping methods//
        cy.get('div.col > :nth-child(2) > .q-btn > .q-btn__content > .block').click()
        cy.wait(2000)
        cy.get('#q-portal--dialog--3 > .q-dialog > .q-dialog__inner > .q-card > :nth-child(2) > :nth-child(1) > .col').click()
        cy.get('.full-width > .q-btn > .q-btn__content > .block').click() //Continue
        cy.wait(2000)


        //Create Shipping Method//
        //Free shipping
        cy.get(":nth-child(2)>.q-field__inner>:nth-child(1)>.q-field__control-container") //.clear().type("Free Shipping") //Name
        cy.get('.q-field__control>:nth-child(2)').click()
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click() //Free shiping requires
        cy.get(':nth-child(2) > .q-btn--unelevated > .q-btn__content > .block').click() //Create

        //Flat rate
        cy.get(':nth-child(2) > :nth-child(2) > .q-btn > .q-btn__content > .block').click()
        cy.get('#q-portal--dialog--5 > .q-dialog > .q-dialog__inner > .q-card > :nth-child(2) > :nth-child(2) > .col').click()
        cy.get('.full-width > .q-btn > .q-btn__content > .block').click() //Continue

        //cy.get('#f_1508b4ec-f5b6-47b3-ab92-f80f3db0e163').type("test") //Name
        //cy.get(':nth-child(4)>.q-field__inner>.q-field__control>:nth-child(2)').click() //Tax status
        //cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        //cy.get(':nth-child(6)>.q-field__inner>.q-field__control>:nth-child(2)').type("300") //Cost
        //cy.get(':nth-child(11)>.q-field__inner>.q-field__control>:nth-child(2)').click() // Calculation type
        //cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click() //Per class
        //cy.get(':nth-child(2)>:nth-child(2)>.q-item__label').click() //Per order

        //Shipping class costs//
        cy.get(':nth-child(1)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "6x6" Letter" shipping class cost
        cy.get(':nth-child(1)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(2)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "8x6" Large Letter" shipping class cost
        cy.get(':nth-child(2)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(3)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "10x8" Large Letter" shipping class cost
        cy.get(':nth-child(3)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(4)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A4 Large Letter" shipping class cost
        cy.get(':nth-child(4)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(5)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "12x10" Large Letter" shipping class cost
        cy.get(':nth-child(5)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(6)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "Notebook Wrap" shipping class cost
        cy.get(':nth-child(6)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(7)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "Planner Wrap" shipping class cost
        cy.get(':nth-child(7)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(8)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "8x6" Box Wrap" shipping class cost
        cy.get(':nth-child(8)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(9)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "8x8" Box Wrap" shipping class cost
        cy.get(':nth-child(9)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(10)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A4 Box Wrap" shipping class cost
        cy.get(':nth-child(10)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(11)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A3 Box Wrap" shipping class cost
        cy.get(':nth-child(11)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(12)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A2 Box Wrap" shipping class cost 
        cy.get(':nth-child(12)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(13)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A1 Box Wrap" shipping class cost 
        cy.get(':nth-child(13)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(14)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "10x10" Box Wrap" shipping class cost 
        cy.get(':nth-child(14)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(15)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "10x12" Box Wrap" shipping class cost 
        cy.get(':nth-child(15)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(16)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "11x14" Box Wrap" shipping class cost 
        cy.get(':nth-child(16)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(17)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "16x8" Box Wrap" shipping class cost 
        cy.get(':nth-child(17)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(18)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "20x10" Box Wrap" shipping class cost 
        cy.get(':nth-child(18)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(19)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "Extendable Large Box" shipping class cost 
        cy.get(':nth-child(19)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(20)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "Single Mug Box" shipping class cost 
        cy.get(':nth-child(20)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(21)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "Double Mug Box" shipping class cost 
        cy.get(':nth-child(21)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(22)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "12x12" Box Wrap" shipping class cost 
        cy.get(':nth-child(22)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(23)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A3 Mailing Tube - 2"" shipping class cost 
        cy.get(':nth-child(23)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(24)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A3 Mailing Tube - 4"" shipping class cost 
        cy.get(':nth-child(4)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(25)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A2 Mailing Tube - 2"" shipping class cost 
        cy.get(':nth-child(25)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(26)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A2 Mailing Tube - 4"" shipping class cost 
        cy.get(':nth-child(26)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(27)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "25" Mailing Tube - 2"" shipping class cost 
        cy.get(':nth-child(27)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(28)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "A1 Mailing Tube - 4"" shipping class cost  
        cy.get(':nth-child(28)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(29)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "27" Tube - 4"" shipping class cost  
        cy.get(':nth-child(29)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(30)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "Small Paper Bag" shipping class cost  
        cy.get(':nth-child(30)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee

        cy.get(':nth-child(31)>.row>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)') // "Sample Pack" shipping class cost 
        cy.get(':nth-child(31)>.row>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(2)') //Additional item fee



        cy.get(':nth-child(2) > .q-btn--unelevated > .q-btn__content > .block').click() //create

        cy.get('.q-card__actions > .q-btn > .q-btn__content > .block').click()  //Save

        //cy.get(':nth-child(1) > .text-right > .tbl-actions > .q-mr-sm') //Edit
        //cy.get(':nth-child(1) > .text-right > .tbl-actions > :nth-child(2)') //Delete
    

        
    })


    it("Classes", ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(6)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(7)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigating shipping page
        cy.get('[href="/shipping"] > .q-item > .q-item__section--main').click()
        cy.get('.h1-heading').should("have.text", 'Shipping')

        cy.get(':nth-child(2) > .cursor-pointer').click()
        cy.wait(2000) //classes
        cy.get('.q-mb-lg > .q-btn > .q-btn__content > .block').click()

        cy.get(':nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type('Testing Class') //Shipping class
        cy.get(':nth-child(5)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing class description") //Description 
        cy.get('.q-card__actions > .q-btn > .q-btn__content > .block').click() //Add Class
        cy.get('.q-notification__message').should("have.text", 'Class added successfully !')
        cy.wait(2000)

        //Edit shipping class//
        cy.get(':nth-child(31) > .q-td > .tbl-actions > .q-mr-sm').click()
        cy.get(':nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('Testing Class') //Shipping class
        cy.get(':nth-child(5)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type("Testing class description") //Description
        cy.get('.q-card>:nth-child(4)>.q-btn>:nth-child(2)').click() //Update class
        cy.get('.q-notification__message').should("have.text", 'Class updated successfully !')
        cy.wait(4000)

        cy.get(':nth-child(32) > .q-td > .tbl-actions > :nth-child(2)').click() //Delete
        cy.get('.q-card>:nth-child(3)>.q-btn>:nth-child(2)').click()
        cy.get('.q-notification__message').should("have.text", 'Delete class successfully !')




    })
})