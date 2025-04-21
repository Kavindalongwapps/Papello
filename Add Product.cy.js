describe("Add product", ()=> {

    it("Functions", ()=>  {

        cy.viewport(1920, 1080)
      
        cy.visit("https://staging.papello.com/auth/login")
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
        cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
        cy.get('.q-pt-md > .q-btn > .q-btn__content').click()

        //Navigating to add product page
        cy.get('[href="/add-products"] > .q-item > .q-item__section--main').click()

        //Product category
        cy.get('.col-12>:first-child>:first-child>:nth-child(2)>.q-field__inner').click()
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(4)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type("Testing Product") //Product title
        cy.get(':nth-child(6)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type("Label 0102") //Product label
        cy.get(':nth-child(7)>:nth-child(1)>.q-field>.q-field__inner>:nth-child(1)>:nth-child(1)').type("4200") //Recommended Size X (pixels) integer
        cy.get(':nth-child(7)>:nth-child(2)>.q-field>.q-field__inner>:nth-child(1)>:nth-child(1)').type("4800") //Recommended Size Y (pixels) integer
        cy.get(':nth-child(9)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type("4200x4800px (300dpi)") //Recommend Size String
        cy.get(':nth-child(11)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type("SKU - 2233") //Product SKU
        cy.get(':nth-child(13)>.q-field__inner>.q-field__control>:nth-child(1)').click() //Shipping Class
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click() //""

        cy.get(':nth-child(15)>:nth-child(1).q-field__inner>.q-field__control>:nth-child(2)').type("520") //Price 


        //Attributes//
        cy.get(':nth-child(17)>:nth-child(1)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Size AT
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()
    
        
        cy.get(':nth-child(17)>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Color AT
        cy.wait(2000)
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()
        
        cy.get(':nth-child(17)>:nth-child(3)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Finish AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(4)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Mount //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()
    
        cy.get(':nth-child(17)>:nth-child(5)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Pages //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(6)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Paper type //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(7)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Paper Weight //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(8)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Aspect Ratio //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(9)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //T-Shirt Colour //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(10)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Brand //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(11)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Edge //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(12)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Frame //AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()

        cy.get(':nth-child(17)>:nth-child(13)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Info AT
        cy.wait(2000);
        cy.get('.q-menu>.q-virtual-scroll__content>:first-child').click()


        //Variations//
        cy.wait(3000)
        cy.get(':nth-child(19)>:nth-child(1)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() // Frame color VA
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(3)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Foil color //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()


        cy.get(':nth-child(19)>:nth-child(4)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Color //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(5)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //T-Shirt Size  //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(6)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Canvas Wrap //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(7)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click()  //Hanger Colour //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(8)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Mount Colour //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(9)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Color Test //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(10)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click()  //Gift box //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(11)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click()  //Thread //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.get(':nth-child(19)>:nth-child(12)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Hoodie Size //VR
        cy.wait(2000) 
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()

        cy.wait(2000)

        cy.get('.q-checkbox__inner').click()
        cy.get('.row>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type('1500') //Price table
        cy.get(':nth-child(1) > .q-btn > .q-btn__content').click()
        //cy.get(".row>.q-field>.q-field__inner>.q-field__control>:nth-child(2)").type("1500")

         
        cy.get('.add-bttn > .q-btn > .q-btn__content > .block').click() //Add new product btn
        cy.get('.q-notification__message').should("have.text", 'Successfully created')


    })

    /*it.skip("Add product without required details", ()=> {

      cy.get('.q-notification__message').should("have.text", 'Please fill all the required fields') 


    })*/
})