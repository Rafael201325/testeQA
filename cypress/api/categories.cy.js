describe('API Base - Categorias', () => {
  it('Contrato base - POST /graphql deve retornar a categoria raiz do catalogo', () => {
    cy.fixture('api').then(({ rootCategory }) => {
      const query = `
        query Category($id: String!) {
          categoryList(filters: { ids: { eq: $id } }) {
            id
            name
            children_count
          }
        }
      `;

      cy.graphqlRequest(query, { id: rootCategory.id }).then(({ status, body }) => {
        const [category] = body.data.categoryList;

        expect(status).to.eq(200);
        expect(body.errors).to.be.undefined;
        expect(category.id).to.eq(Number(rootCategory.id));
        expect(category.name).to.eq(rootCategory.name);
        expect(Number(category.children_count)).to.be.greaterThan(0);
      });
    });
  });

  it('Contrato base - POST /graphql deve retornar lista vazia ao consultar categoria inexistente', () => {
    cy.fixture('api').then(({ invalidSearch }) => {
      const query = `
        query Category($id: String!) {
          categoryList(filters: { ids: { eq: $id } }) {
            id
            name
          }
        }
      `;

      cy.graphqlRequest(query, { id: invalidSearch.categoryId }).then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.errors).to.be.undefined;
        expect(body.data.categoryList).to.be.empty;
      });
    });
  });

  it('Validacao tecnica - POST /graphql deve retornar erro ao consultar campo inexistente', () => {
    const query = `
      query InvalidCategory {
        categoryList(filters: { ids: { eq: "2" } }) {
          id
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
