import BasePage from './BasePage';

class ProductPage extends BasePage {
  constructor() {
    super();

    this.selectors = {
      ...this.selectors,
      productInfo: '.product-info-main',
      productName: '.product-info-main .page-title span',
      productSku: '.product-info-stock-sku .value',
      productPrice: '.product-info-price .price',
      quantityInput: '#qty',
      addToCartButton: '#product-addtocart-button',
      cartLinkOnSuccessMessage: '.message-success a[href*="/checkout/cart/"]',
      sizeOption: '.swatch-attribute.size .swatch-option',
      colorOption: '.swatch-attribute.color .swatch-option',
      relatedProductCheckbox: '.field.choice.related input[type="checkbox"]',
    };
  }

  visitProduct(productPath = '/fusion-backpack.html') {
    this.visit(productPath);
    cy.get(this.selectors.productInfo).should('be.visible');
  }

  setQuantity(quantity) {
    cy.get(this.selectors.quantityInput).clear().type(String(quantity));
  }

  selectFirstAvailableSize() {
    cy.get(this.selectors.sizeOption).not('.disabled').first().click();
  }

  selectFirstAvailableColor() {
    cy.get(this.selectors.colorOption).not('.disabled').first().click();
  }

  selectConfigurableOptionsIfAvailable() {
    cy.get('body').then(($body) => {
      if ($body.find(this.selectors.sizeOption).length) {
        this.selectFirstAvailableSize();
      }

      if ($body.find(this.selectors.colorOption).length) {
        this.selectFirstAvailableColor();
      }
    });
  }

  addToCart(quantity = 1) {
    this.selectConfigurableOptionsIfAvailable();
    this.setQuantity(quantity);
    cy.get(this.selectors.addToCartButton).should('be.enabled').click();
  }

  addRelatedProductToCart(productName) {
    cy.contains('.product-item', productName)
      .find(this.selectors.relatedProductCheckbox)
      .check();
  }

  assertProductIsVisible(productName) {
    cy.get(this.selectors.productInfo).should('be.visible');
    cy.get(this.selectors.productName).should('contain.text', productName);
  }

  assertProductAddedToCart(productName) {
    this.getGlobalMessage().should('contain.text', `You added ${productName} to your shopping cart`);
  }

  goToCartFromSuccessMessage() {
    cy.get(this.selectors.cartLinkOnSuccessMessage).should('be.visible').click();
    this.waitForPath('/checkout/cart');
  }
}

export default new ProductPage();
