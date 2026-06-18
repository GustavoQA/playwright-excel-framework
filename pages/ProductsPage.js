const BasePage = require('./BasePage');
const { test } = require('@playwright/test');

/**
 * Page Object que representa la página de Catálogo de Productos (Inventory) en SauceDemo.
 */
class ProductsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Instancia de la página de Playwright.
   */
  constructor(page) {
    super(page);
    this.shoppingCartLink = this.page.locator('.shopping_cart_link');
    this.inventoryItem = this.page.locator('.inventory_item');
  }

  /**
   * Agrega un producto al carrito localizándolo por su nombre de forma dinámica.
   * @param {string} productName - Nombre exacto del producto a agregar.
   */
  async addProductToCart(productName) {
    await test.step(`Agregar producto al carrito: "${productName}"`, async () => {
      // Localiza el contenedor del producto que tiene el nombre especificado usando filter
      const productLocator = this.inventoryItem.filter({ hasText: productName });
      
      // Localiza el botón de "Add to cart" dentro de ese contenedor
      const addToCartButton = productLocator.locator('button', { hasText: 'Add to cart' });
      
      // Esperar a que sea visible y hacer clic
      await addToCartButton.waitFor({ state: 'visible' });
      await addToCartButton.click();
    });
  }

  /**
   * Navega a la pantalla del carrito haciendo clic en el icono del carrito.
   */
  async goToCart() {
    await this.click(this.shoppingCartLink, 'Icono de Carrito de Compras');
  }
}

module.exports = ProductsPage;