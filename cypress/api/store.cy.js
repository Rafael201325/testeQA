describe('API Base - Loja', () => {
  it('Contrato base - POST /graphql deve retornar configuracao basica da loja', () => {
    const query = `
      query StoreConfig {
        storeConfig {
          base_url
          secure_base_url
        }
      }
    `;

    cy.graphqlRequest(query).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.errors).to.be.undefined;
      expect(body.data.storeConfig.base_url).to.eq(Cypress.config('baseUrl') + '/');
      expect(body.data.storeConfig.secure_base_url).to.eq(Cypress.config('baseUrl') + '/');
    });
  });

  it('Validacao tecnica - POST /graphql deve retornar erro ao consultar campo inexistente', () => {
    const query = `
      query InvalidStoreConfig {
        storeConfig {
          field_that_does_not_exist
        }
      }
    `;

    cy.graphqlRequest(query).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.data).to.be.undefined;
      expect(body.errors).to.have.length.greaterThan(0);
      expect(body.errors[0].message).to.contain('Cannot query field');
    });
  });
});
