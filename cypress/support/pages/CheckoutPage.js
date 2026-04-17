import BasePage from './BasePage';

class CheckoutPage extends BasePage {
  constructor() {
    super();

    this.selectors = {
      ...this.selectors,
      checkoutContainer: '#checkout, .opc-wrapper',
      checkoutSteps: '#checkoutSteps, .opc',
      shippingStep: '#shipping, .checkout-shipping-address',
      emailInput: '#customer-email',
      shippingAddressForm: '#co-shipping-form, form.form-shipping-address',
      firstNameInput: 'input[name="firstname"]',
      lastNameInput: 'input[name="lastname"]',
      streetInput: 'input[name="street[0]"]',
      cityInput: 'input[name="city"]',
      regionSelect: 'select[name="region_id"]',
      postcodeInput: 'input[name="postcode"]',
      countrySelect: 'select[name="country_id"]',
      telephoneInput: 'input[name="telephone"]',
      shippingMethodRadio: 'input[type="radio"][name*="ko_unique_"], input[type="radio"][name="shipping_method"]',
      nextButton: 'button.continue',
      paymentStep: '#checkout-step-payment',
      shippingStepError: '#co-shipping-method-form .message.error, .field-error, .mage-error',
      billingAddressSameAsShippingCheckbox: 'input[name="billing-address-same-as-shipping"]',
      paymentMethod: '.payment-method',
      placeOrderButton: '.payment-method._active button.action.primary.checkout',
      checkoutError: '.message-error, .message.error, .modal-popup .modal-content',
      emptyCartMessage: '.cart-empty',
      orderSuccessContainer: '.checkout-success',
    };
  }

  visitCheckout() {
    this.visit('/checkout/');
    this.waitForShippingStep();
  }

  waitForShippingStep() {
    cy.location('pathname', { timeout: 40000 }).should('include', '/checkout');
    cy.get(this.selectors.checkoutContainer, { timeout: 40000 }).should('be.visible');
    cy.get(this.selectors.checkoutSteps, { timeout: 40000 }).should('be.visible');
    cy.get(this.selectors.shippingStep, { timeout: 40000 }).should('be.visible');
  }

  fillGuestEmail(email) {
    cy.get('body').then(($body) => {
      if ($body.find(`${this.selectors.emailInput}:visible`).length) {
        cy.get(`${this.selectors.emailInput}:visible`)
          .first()
          .clear()
          .type(email)
          .blur();
      }
    });
  }

  waitForShippingFormFields() {
    cy.get(this.selectors.firstNameInput, { timeout: 40000 })
      .filter(':visible')
      .first()
      .should('be.visible');
  }

  fillShippingAddress({ firstName, lastName, street, city, region, postcode, country = 'US', telephone }) {
    this.waitForShippingFormFields();
    this.fillRequiredField(this.selectors.firstNameInput, firstName);
    this.fillRequiredField(this.selectors.lastNameInput, lastName);
    this.fillRequiredField(this.selectors.streetInput, street);
    this.fillRequiredField(this.selectors.cityInput, city);
    this.selectRequiredOption(this.selectors.countrySelect, country);
    this.selectRequiredOption(this.selectors.regionSelect, region);
    this.fillRequiredField(this.selectors.postcodeInput, postcode);
    this.fillRequiredField(this.selectors.telephoneInput, telephone);
  }

  fillRequiredField(selector, value) {
    cy.get(selector, { timeout: 40000 })
      .filter(':visible')
      .first()
      .should('be.visible')
      .clear()
      .type(value)
      .blur();
  }

  selectRequiredOption(selector, value) {
    cy.get(selector, { timeout: 40000 })
      .filter(':visible')
      .first()
      .should('be.visible')
      .select(value)
      .blur();
  }

  selectFlatRateShipping() {
    cy.get(this.selectors.shippingMethodRadio, { timeout: 40000 })
      .filter(':visible')
      .first()
      .check();
  }

  continueToPayment() {
    cy.get(this.selectors.nextButton, { timeout: 40000 }).should('be.visible').and('be.enabled').click();
    cy.get(this.selectors.paymentStep, { timeout: 40000 }).should('be.visible');
  }

  fillShippingStep({ email, address }) {
    this.fillShippingAddress(address);
    this.fillGuestEmail(email);
    this.selectFlatRateShipping();
    this.continueToPayment();
  }

  placeOrder() {
    cy.intercept('POST', '**/payment-information').as('placeOrder');
    cy.get(this.selectors.placeOrderButton).should('be.visible').and('be.enabled').click();

    cy.wait('@placeOrder', { timeout: 40000 }).then(({ response }) => {
      expect(response.statusCode).to.eq(200);
      expect(response.body, 'numero do pedido retornado pela API').to.exist;
    });
  }

  assertPaymentStepIsVisible() {
    cy.get(this.selectors.paymentStep).should('be.visible');
    cy.get(this.selectors.paymentMethod).should('be.visible');
  }

  assertOrderWasPlaced() {
    cy.location('pathname', { timeout: 40000 }).should((pathname) => {
      expect(
        pathname.includes('/checkout/onepage/success') || pathname.includes('/checkout/cart'),
        `rota apos finalizar pedido: ${pathname}`,
      ).to.eq(true);
    });

    cy.get('body').then(($body) => {
      if ($body.find(this.selectors.orderSuccessContainer).length) {
        cy.get(this.selectors.orderSuccessContainer).should('contain.text', 'Your order # is:');
        return;
      }

      cy.get(this.selectors.emptyCartMessage).should('be.visible');
    });
  }
}

export default new CheckoutPage();
