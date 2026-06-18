const BasePage = require('./BasePage');

/**
 * Page Object que representa la página del Carrito de Compras en SauceDemo.
 */
class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Instancia de la página de Playwright.
   */
  constructor(page) {
    super(page);
    this.checkoutButton = this.page.locator('[data-test="checkout"]');
  }

  /**
   * Verifica si un producto específico está visible en la lista del carrito.
   * @param {string} productName - Nombre del producto a buscar.
   * @returns {Promise<boolean>} Verdadero si el producto está en el carrito.
   */
  async isProductInCart(productName) {
    const productLocator = this.page.locator('.cart_item', { hasText: productName });
    return await this.isElementVisible(productLocator);
  }

  /**
   * Hace clic en el botón de Checkout para proceder al pago.
   */
  async clickCheckout() {
    await this.click(this.checkoutButton, 'Botón de Checkout');
  }
}

module.exports = CartPage;
