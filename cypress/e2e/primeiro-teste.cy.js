describe('Meu Primeiro Teste E2E', () => {
  it('Deve visitar a página e clicar em um botão', () => {

    cy.visit('https://example.cypress.io')

    cy.contains('Kitchen Sink')

    cy.contains('type').click()

    cy.url().should('include', '/commands/actions')
  })
})