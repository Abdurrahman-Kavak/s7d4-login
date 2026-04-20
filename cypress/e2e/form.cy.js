describe('Login Form Testleri', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
    cy.contains('Giriş').click()
  })

  it('Başarılı form doldurulduğunda submit edilebilir ve success sayfası açılır', () => {
    cy.get('input[name="email"]').type('apo@a.c')
    cy.get('input[name="password"]').type('Apo123456?')
    cy.get('input[name="termsAccepted"]').check()

    cy.get('button[type="submit"]').should('not.be.disabled').click()

    cy.contains('Sisteme başarıyla giriş yaptınız.').should('be.visible')
  })

  describe('Hatalı durumlarda beklenen hata mesajları görünüyor ve buton disabled kalıyor', () => {
    it('Email yanlış girildiğinde', () => {
      cy.get('input[name="email"]').type('yanlisemail')
      
      cy.get('.invalid-feedback').should('have.length', 1)
      cy.contains('Geçerli bir email adresi giriniz').should('be.visible')
      cy.get('button[type="submit"]').should('be.disabled')
    })

    it('Email ve password yanlış girildiğinde', () => {
      cy.get('input[name="email"]').type('yanlisemail')
      cy.get('input[name="password"]').type('kisa')

      cy.get('.invalid-feedback').should('have.length', 2)
      cy.contains('En az 8 karakter, en az 1 büyük harf, en az 1 küçük harf, en az 1 sayı ve en az 1 özel karakter içermelidir').should('be.visible')
      cy.get('button[type="submit"]').should('be.disabled')
    })

    it('Email ve password doğru ama kuralları kabul etmedim', () => {
      cy.get('input[name="email"]').type('apo@a.c')
      cy.get('input[name="password"]').type('Apo123456?')
      
      cy.get('button[type="submit"]').should('be.disabled')
    })
  })
})