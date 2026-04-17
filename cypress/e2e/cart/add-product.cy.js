import cartPage from '../../support/pages/CartPage';
import productPage from '../../support/pages/ProductPage';

describe('Carrinho', () => {
  it('deve adicionar produto ao carrinho com sucesso', () => {
    cy.fixture('product').then(({ simpleProduct }) => {
      productPage.visitProduct(simpleProduct.path);
      productPage.assertProductIsVisible(simpleProduct.name);

      productPage.addToCart(simpleProduct.quantity);
      productPage.assertProductAddedToCart(simpleProduct.name);

      productPage.goToCartFromSuccessMessage();
      cartPage.assertProductIsInCart(simpleProduct.name);
      cartPage.assertCartSummaryIsVisible();
    });
  });
});
