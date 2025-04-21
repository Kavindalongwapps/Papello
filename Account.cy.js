describe("Account Page", ()=> {

    it('Functions', ()=> {

        cy.viewport(1920, 1080)
      
        //Login
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigate to Account page
        cy.get('[href="/account"] > .q-item > .q-item__section--main').click()
        cy.get('.h1-heading').should("have.text", 'Account')
        cy.wait(2000)

        //Change Email
        cy.get(":nth-child(1)>:nth-child(2)>.q-form>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container").clear().type("Kmsandalanka605@gmail.com")
        //cy.get(':nth-child(1) > .q-pt-none > .q-form > .q-btn > .q-btn__content').click()
        cy.wait(2000)

        //Billing information
        cy.get(':nth-child(2)>:nth-child(2)>.q-form>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type("Testing Papello") //Company Name
        cy.get(':nth-child(2)>:nth-child(2)>.q-form>:nth-child(4)>.q-field__inner>:nth-child(1)>.q-field__control-container').clear().type("Kavinda") //First Name
        cy.get(':nth-child(6)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('Sandalanka') //Last Name
        cy.get(':nth-child(6)>.q-field__inner>.q-field__control>.q-field__control-container').click() //Country

        cy.get(':nth-child(10)>.q-field__inner>.q-field__control>.q-field__control-container').click()  //County / State / Region
        cy.get(':nth-child(7)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(12)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('London') //City
        cy.get(':nth-child(14)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('B/18 Main Street') //Street Address
        cy.get(':nth-child(16)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('Test Town') //Street Address 2
        cy.get(':nth-child(18)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('ABC 123') //ZIP / Postal Code
        cy.get(':nth-child(20)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('Testing') //VAT/Tax Identifier (Optional)
        cy.get(':nth-child(22)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('EU IOSS') //EU IOSS
        cy.get(':nth-child(24)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type('EU OSS') //EU OSS
        cy.get(':nth-child(2) > .q-pt-none > .q-form > .q-btn > .q-btn__content').click() //Update
        //cy.get('.q-notification__message').should("have.text", 'Billing information updated successfully.')
        cy.wait(3000)

        //Currency information
        cy.get(':nth-child(3)>:nth-child(2)>.q-form>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').click()
        cy.get('.q-item__label').click()
        //cy.get(':nth-child(3) > .q-pt-none > .q-form > .q-btn > .q-btn__content').click() //Update
        cy.get('.q-notification__message').should("have.text", 'Billing information updated successfully.')
        cy.wait(3000)

        //Your Brand
        cy.get(':nth-child(4)>:nth-child(2)>.q-form>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').clear().type("Testing Brand") //Brand name
        cy.get(':nth-child(4)>:nth-child(2)>.q-form>:nth-child(4)>.q-field__inner>:nth-child(1)>.q-field__control-container').clear().type("https://dash.papello.com/") //Website
        cy.get(':nth-child(4) > .q-pt-none > .q-form > .q-btn > .q-btn__content').click() //Update 
        cy.get('.q-notification__message').should("have.text", 'Brand information updated successfully.')
        cy.wait(3000)

        //Update Password
        cy.get('.q-form>:nth-child(1)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123") //Current Password
        cy.get(':nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)').type("Testing@123") //New Password
        cy.get(':nth-child(3)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)').type("Testing@123") //Confirm Password
        cy.get(':nth-child(5) > .q-pt-none > .q-form > .q-btn > .q-btn__content').click()
        cy.get('.q-notification__message').should("have.text", 'Password updated successfully.') 





    })

})