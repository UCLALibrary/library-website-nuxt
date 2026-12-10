describe('robots.txt', () => {
  it('is available at the root route ', () => {
    cy.request('/robots.txt')
      .then(({ status, body }) => {
        expect(status).to.eq(200)
        expect(body).to.include('User-agent:')
      })
  })
})
