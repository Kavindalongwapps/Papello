describe('file upload use cases', () => {
    
    it('simple file upload', ()=> {
        cy.viewport(1920, 1080)
      
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigating to add product page
        cy.get('.q-toolbar > :nth-child(3) > .q-btn').click()
        cy.get('.upload-img').click()


        const yourFixturePath = 'testimage.jpg';
        cy.get("input[type='file']").attachFile(yourFixturePath)
       
    })

})