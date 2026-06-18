const BasePage = require('./BasePage');

/**
 * Page Object que representa el segundo paso del Checkout (Resumen y confirmación) en SauceDemo.
 */
class CheckoutOverviewPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Instancia de la página de Playwright.
   */
  constructor(page) {
    super(page);
    this.finishButton = this.page.locator('[data-test="finish"]');
  }

  /**
   * Verifica si un producto específico está visible en la lista de resumen de compra.
   * @param {string} productName - Nombre del producto a buscar.
   * @returns {Promise<boolean>} Verdadero si el producto está en el resumen.
   */
  async isProductInOverview(productName) {
    const productLocator = this.page.locator('.cart_item', { hasText: productName });
    return await this.isElementVisible(productLocator);
  }

  /**
   * Hace clic en el botón de Finish para confirmar y concluir la compra.
   */
  async clickFinish() {
    await this.click(this.finishButton, 'Botón de Finalizar Compra');
  }
}

module.exports = CheckoutOverviewPage;
