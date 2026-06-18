const BasePage = require('./BasePage');

/**
 * Page Object que representa el primer paso del Checkout (Información del cliente) en SauceDemo.
 */
class CheckoutInfoPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Instancia de la página de Playwright.
   */
  constructor(page) {
    super(page);
    this.firstNameInput = this.page.locator('[data-test="firstName"]');
    this.lastNameInput = this.page.locator('[data-test="lastName"]');
    this.postalCodeInput = this.page.locator('[data-test="postalCode"]');
    this.continueButton = this.page.locator('[data-test="continue"]');
  }

  /**
   * Rellena los datos de envío y hace clic en continuar.
   * @param {string} firstName - Nombre del cliente.
   * @param {string} lastName - Apellido del cliente.
   * @param {string} postalCode - Código postal.
   */
  async fillInformation(firstName, lastName, postalCode) {
    await this.fill(this.firstNameInput, firstName, 'Nombre');
    await this.fill(this.lastNameInput, lastName, 'Apellido');
    await this.fill(this.postalCodeInput, postalCode, 'Código Postal');
    await this.click(this.continueButton, 'Botón de Continuar');
  }
}

module.exports = CheckoutInfoPage;
