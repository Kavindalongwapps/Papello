describe('file upload use cases', () => {
    
    it('simple file upload', ()=> {
        cy.viewport(1920, 1080)
      
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigating to add product page
        cy.get('[href="/add-products"] > .q-item > .q-item__section--main').click()


        const yourFixturePath = 'testimage.jpg';
        cy.get(':nth-child(1)>.q-img__content>.absolute-full>.absolute-full input[type="file"]').attachFile(yourFixturePath)
        //test
    //     const special = 'file.spss';
    //     cy.fixture(yourFixturePath, 'binary')
    //     .then(Cypress.Blob.binaryStringToBlob)
    //      .then((fileContent) => {
    //   cy.get('#fileUpload').attachFile({ fileContent, fileName: 'yourFixturePath', mimeType: 'application/octet-stream', encoding: 'utf-8' });
    })

})