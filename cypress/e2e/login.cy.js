describe('Login Form Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
    cy.contains('button', 'Giriş').click()
  })

  it('should login successfully with correct credentials', () => {
    cy.get('#email').type('apo@a.c')
    cy.get('#password').type('Apo123456?')
    cy.get('#termsAccepted').check()
    
    cy.contains('button', 'Giriş Yap').should('not.be.disabled').click()
    
    cy.contains('Sisteme başarıyla giriş yaptınız.').should('be.visible')
  })

  it('should show error message with wrong credentials', () => {
    cy.get('#email').type('yanlis@email.com')
    cy.get('#password').type('Yanlis12345?')
    cy.get('#termsAccepted').check()
    cy.contains('button', 'Giriş Yap').click()
    cy.contains('Email ya da şifre yanlış').should('be.visible')
  })

  it('should keep submit button disabled if validation fails', () => {
    cy.get('#email').type('kuralauymayanemail')
    cy.get('#password').type('kisa')
    cy.contains('button', 'Giriş Yap').should('be.disabled')
  })
})