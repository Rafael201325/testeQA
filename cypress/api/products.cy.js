describe('API Base - Produtos', () => {
  it('Contrato base - POST /graphql deve retornar produto pesquisado no catalogo', () => {
    cy.fixture('product').then(({ simpleProduct }) => {
      const query = `
        query Products($search: String!) {
          products(search: $search, pageSize: 1) {
            total_count
            items {
              name
              sku
              url_key
              price_range {
                minimum_price {
                  final_price {
                    value
                    currency
                  }
                }
              }
            }
          }
        }
      `;

      cy.graphqlRequest(query, { search: simpleProduct.name }).then(({ status, body }) => {
        const [product] = body.data.products.items;

        expect(status).to.eq(200);
        expect(body.errors).to.be.undefined;
        expect(body.data.products.total_count).to.be.greaterThan(0);
        expect(product.name).to.eq(simpleProduct.name);
        expect(product.sku).to.eq(simpleProduct.sku);
        expect(product.price_range.minimum_price.final_price.value).to.be.greaterThan(0);
        expect(product.price_range.minimum_price.final_price.currency).to.eq('USD');
      });
    });
  });

  it('Contrato base - POST /graphql deve retornar lista vazia ao pesquisar produto inexistente', () => {
    cy.fixture('api').then(({ invalidSearch }) => {
      const query = `
        query Products($search: String!) {
          products(search: $search, pageSize: 1) {
            total_count
            items {
              name
              sku
            }
          }
        }
      `;

      cy.graphqlRequest(query, { search: invalidSearch.productName }).then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.errors).to.be.undefined;
        expect(body.data.products.total_count).to.eq(0);
        expect(body.data.products.items).to.be.empty;
      });
    });
  });

  it('Validacao tecnica - POST /graphql deve retornar erro quando variavel obrigatoria nao for enviada', () => {
    const query = `
      query Products($search: String!) {
        products(search: $search, pageSize: 1) {
          total_count
          items {
            name
            sku
          }
        }
      }
    `;

    cy.graphqlRequest(query).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.data).to.be.undefined;
      expect(body.errors).to.have.length.greaterThan(0);
      expect(body.errors[0].message).to.contain('Variable "$search" of required type "String!" was not provided');
    });
  });
});
