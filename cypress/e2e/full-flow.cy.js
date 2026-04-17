import cartPage from '../support/pages/CartPage';
import checkoutPage from '../support/pages/CheckoutPage';
import loginPage from '../support/pages/LoginPage';
import productPage from '../support/pages/ProductPage';
import registerPage from '../support/pages/RegisterPage';

describe('Fluxo completo de compra', () => {
  it('deve cadastrar usuario, validar login, adicionar produto e finalizar compra', () => {
    cy.fixture('user').then(({ newCustomer }) => {
      cy.fixture('product').then(({ simpleProduct }) => {
        cy.fixture('address').then((address) => {
          cy.generateEmail(newCustomer.emailPrefix).then((email) => {
            const customer = {
              ...newCustomer,
              email,
            };

            registerPage.visitCreateAccount();
            registerPage.assertCreateAccountFormIsVisible();
            registerPage.register(customer);
            registerPage.assertAccountCreated();

            cy.saveRegisteredUser({
              email: customer.email,
              password: customer.password,
            });

            loginPage.assertCustomerIsLoggedIn();

            productPage.visitProduct(simpleProduct.path);
            productPage.assertProductIsVisible(simpleProduct.name);
            productPage.addToCart(simpleProduct.quantity);
            productPage.assertProductAddedToCart(simpleProduct.name);

            productPage.goToCartFromSuccessMessage();
            cartPage.assertProductIsInCart(simpleProduct.name);

            checkoutPage.visitCheckout();
            checkoutPage.fillShippingStep({
              email: customer.email,
              address: {
                ...address,
                firstName: customer.firstName,
                lastName: customer.lastName,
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
