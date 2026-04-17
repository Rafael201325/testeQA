import cartPage from '../../support/pages/CartPage';
import checkoutPage from '../../support/pages/CheckoutPage';
import productPage from '../../support/pages/ProductPage';

describe('Checkout', () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it('deve finalizar uma compra com sucesso', () => {
    cy.fixture('product').then(({ simpleProduct }) => {
      cy.fixture('address').then((address) => {
        cy.fixture('user').then(({ newCustomer }) => {
          cy.generateEmail(newCustomer.emailPrefix).then((email) => {
            productPage.visitProduct(simpleProduct.path);
            productPage.addToCart(simpleProduct.quantity);
            productPage.assertProductAddedToCart(simpleProduct.name);

            productPage.goToCartFromSuccessMessage();
            cartPage.assertProductIsInCart(simpleProduct.name);

            checkoutPage.visitCheckout();

            checkoutPage.fillShippingStep({
              email,
              address: {
                ...address,
                firstName: newCustomer.firstName,
                lastName: newCustomer.lastName,
              },
            });

            checkoutPage.assertPaymentStepIsVisible();
            checkoutPage.placeOrder();
            checkoutPage.assertOrderWasPlaced();
          });
        });
      });
    });
  });
});
