const BasePage = require('./BasePage');

/**
 * Page Object que representa la pantalla final de Compra Exitosa (Checkout Complete) en SauceDemo.
 */
class CheckoutCompletePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Instancia de la página de Playwright.
   */
  constructor(page) {
    super(page);
    this.successHeader = this.page.locator('.complete-header');
  }

  /**
   * Obtiene el mensaje principal de éxito mostrado tras completar el checkout.
   * @returns {Promise<string>} Mensaje de éxito (ej. "Thank you for your order!").
   */
  async getSuccessMessage() {
    return await this.getInnerText(this.successHeader);
  }
}

module.exports = CheckoutCompletePage;
