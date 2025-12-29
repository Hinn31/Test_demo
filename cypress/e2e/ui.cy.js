describe('UI Test', () => {
  it('changes text when button is clicked', () => {
    cy.visit('index.html');

    cy.get('#title').should('contain', 'Hello');

    cy.get('#btn').click();

    cy.get('#title').should('contain', 'Clicked!');
  });
});
