describe('Sign In', () => {

    before(() => {
      // Visit the website URL
      cy.visit('https://staging.papello.com/auth/login'); 
    });
  
      it('login', () => {
  
          cy.viewport(1920, 1080)
      
         // cy.visit("https://staging.papello.com/auth/login")
          cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("kmsandalanka605@gmail.com")
          cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("Testing@123")
          cy.get('.q-pt-md > .q-btn > .q-btn__content').click()
  
          cy.title().should('eq', 'Papello');
  
          cy.wait(3000)
  
          
          })
        
  
      
         it('should display an error message with invalid credentials', () => {
              // Visit the login page
  
             
              cy.visit('https://staging.papello.com/auth/login');
  
           
              //Email only enter
              cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type('kmsandalanka605@gmail.com');
              cy.get('.q-pt-md > .q-btn > .q-btn__content').click()
  
              // Verify that an error message is displayed
              cy.wait(3000)
              cy.get('.q-notification__message').should("have.text", 'The password field is required.');
  
              
              cy.wait(3000)
              cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').clear();
  
              
              // Enter an invalid username
              cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type('testing@gmail.com'); 
          
              // Enter an invalid password
              cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container').type("123456", { log: false });
          
              // Click the login button
              cy.get('.q-pt-md > .q-btn > .q-btn__content').click()
  
              // Verify that an error message is displayed
              cy.get('.q-notification__message').should('be.visible')
                .and('contain', 'The provided credentials are incorrect.');
  
            })

            it("Forget password", ()=>{

                cy.visit('https://staging.papello.com/auth/login');
                cy.get('.no-underline').click()
                cy.wait(3000)
                cy.get('.q-field__control-container').type('Kmsandalanka605@gmail.com')
                cy.get('.q-btn__content').click() //Reset button

                cy.wait(3000)
                cy.get('.q-notifications__list.q-notifications__list--top.fixed.column.no-wrap.items-center').should("be.visible").and('contain', 'Reset link sent to email.');
        
            
              //Enter invalid email in forget password
                cy.get('.no-underline').click()
                cy.get('.q-field__control-container').type("Kmsandalanka605")
                cy.get('.block').click()

                cy.wait(2000)
                cy.get('.q-notifications__list.q-notifications__list--top.fixed.column.no-wrap.items-center').should("be.visible").and('contain', 'An error occurred during password reset initiation.');
            })

            it("Sign up papello", ()=> {

              cy.viewport(1920, 1080)
              cy.visit('https://staging.papello.com/auth/login');
              cy.get(".sign-up").click()
              cy.wait(2000)
              cy.get('.q-pb-sm > .q-btn > .q-btn__content').click()
              cy.wait(2000)
          
              cy.get(':nth-child(6)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type("Testing Papello") //Name
              cy.get(':nth-child(7)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing13541111@yopmail.com') //Email
              cy.get(':nth-child(8)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing@1') //Password
              cy.get('.q-checkbox__inner').click()
              cy.get('.q-btn__content').click()
              cy.get('.q-notification__message').should("be.visible").and('contain', "Registration successful!")
              cy.wait(2000)
          
          
              //Signup without Name
              cy.get(".sign-up").click()
          
              cy.get('.q-pb-sm > .q-btn > .q-btn__content').click()
              cy.wait(2000)
              cy.get(':nth-child(6)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').should('have.value', '');
              cy.get(':nth-child(7)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing2@yopmail.com')
              cy.get(':nth-child(8)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing@1')
              cy.get('.q-checkbox__inner').click()
              //cy.get('.q-btn__content').should('have.attr', 'aria-disabled', 'true');
              //cy.get('.q-notification__message').should("be.visible").and('contain', "Please fill in all required fields.")
          
              //Signup without email
              cy.get(':nth-child(6)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing')
              cy.get(':nth-child(7)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').clear()
              cy.get(':nth-child(8)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing@')
              //cy.get('.q-checkbox__inner').click()
              //cy.get('.q-btn__content').should('be.disabled');//
              //cy.get('.q-notification__message').should("be.visible").and('contain', "Please fill in all required fields") 
          
              //Sign up with Invalid email
              cy.get(".sign-up").click()
              cy.get('.q-pb-sm >.q-btn >.q-btn__content').click()
              cy.get(':nth-child(6)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type("Testing Papello") //Name
              cy.get(':nth-child(7)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing13541mail') //Email
              cy.get(':nth-child(8)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing@1') //Password
              cy.get('.q-checkbox__inner').click() //checkbox
              cy.get('.q-btn__content').click()
              cy.get('.q-notification__message').should("be.visible").and('contain', "The email field must be a valid email address.")
          
              //Sign up with existing email The email has already been taken.
              cy.get(".sign-up").click()
              cy.get('.q-pb-sm > .q-btn > .q-btn__content').click()
              cy.wait(2000)
              cy.get(':nth-child(6)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type("Testing Papello")
              cy.get(':nth-child(7)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing13541111@yopmail.com')
              cy.get(':nth-child(8)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)').type('Testing@1')
              cy.get('.q-checkbox__inner').click()
              cy.get('.q-btn__content').click()
              cy.wait(2000)
              cy.get('.q-notification__message').should("be.visible").and('contain', "The email has already been taken.")
              
          })
  
        })