const BasePage = require('./BasePage');

/**
 * Page Object que representa la página de Login en SauceDemo.
 */
class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Instancia de página de Playwright.
   */
  constructor(page) {
    super(page);
    // URL del sitio de prueba (SauceDemo es perfecto para demo)
    this.url = 'https://www.saucedemo.com/';

    // Locators de los elementos del formulario de login
    this.usernameInput = this.page.locator('input[data-test="username"]'); // Input para el nombre de usuario
    this.passwordInput = this.page.locator('[data-test="password"]'); // Input para la contraseña
    this.loginButton = this.page.locator('[data-test="login-button"]'); // Botón de login
    this.errorMessageContainer = this.page.locator('[data-test="error"]'); // Contenedor de mensajes de error
    this.inventoryContainer = this.page.locator('.inventory_container'); // Contenedor de la pantalla de inventario
  }

  /**
   * Navega a la página de inicio de sesión.
   */
  async navigateToLogin() {
    await this.navigate(this.url);
  }

  /**
   * Realiza la acción de login ingresando credenciales y haciendo clic en enviar.
   * @param {string} username - Nombre de usuario.
   * @param {string} password - Contraseña del usuario.
   */
  async login(username, password) {
    await this.fill(this.usernameInput, username, 'Nombre de Usuario');
    await this.fill(this.passwordInput, password, 'Contraseña');
    await this.click(this.loginButton, 'Botón Login');
  }

  /**
   * Obtiene el mensaje de error visible si el inicio de sesión falla.
   * @returns {Promise<string>} Mensaje de error de la interfaz.
   */
  async getErrorMessage() {
    return await this.getInnerText(this.errorMessageContainer);
  }

  /**
   * Comprueba si el inicio de sesión fue exitoso verificando la presencia de la pantalla de inventario.
   * @returns {Promise<boolean>}
   */
  async isLoginSuccessful() {
    return await this.isElementVisible(this.inventoryContainer);
  }
}

module.exports = LoginPage;
