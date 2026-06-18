const { test, expect } = require('@playwright/test');
const { readExcel } = require('../utils/excelReader');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutInfoPage = require('../pages/CheckoutInfoPage');
const CheckoutOverviewPage = require('../pages/CheckoutOverviewPage');
const CheckoutCompletePage = require('../pages/CheckoutCompletePage');
const path = require('path');

// Cargar la ruta del archivo Excel de datos
const dataFilePath = path.join(__dirname, '../data/test-data.xlsx');

// Leer los escenarios de prueba desde la hoja 'PurchaseData' del archivo Excel
const testScenarios = readExcel(dataFilePath, 'PurchaseData');

test.describe('Suite de Pruebas: SauceDemo Compra (Ingesta Excel)', { tag: '@regresion' }, () => {
  
  // Generar dinámicamente las pruebas basadas en las filas del archivo Excel
  for (const data of testScenarios) {
    
    test(`Escenario Compra: "${data.scenario}" - Producto: ${data.productName}`, async ({ page }) => {
      // Instanciar todos los Page Objects compartiendo la misma página/contexto
      const loginPage = new LoginPage(page);
      const productsPage = new ProductsPage(page);
      const cartPage = new CartPage(page);
      const checkoutInfoPage = new CheckoutInfoPage(page);
      const checkoutOverviewPage = new CheckoutOverviewPage(page);
      const checkoutCompletePage = new CheckoutCompletePage(page);

      // 1. Navegar a la página de login
      await loginPage.navigateToLogin();
      
      // 2. Ejecutar login con credenciales desde Excel
      await loginPage.login(data.username, data.password);
      
      // Verificar que el login fue exitoso y el catálogo cargó
      const isSuccess = await loginPage.isLoginSuccessful();
      expect(isSuccess).toBe(true);
      
      // Tomar captura de pantalla tras login
      await loginPage.takeScreenshot(`purchase_login_success_${data.username}`);
      
      // 3. Agregar producto al carrito (localizado dinámicamente por nombre)
      await productsPage.addProductToCart(data.productName);
      
      // 4. Ir al carrito de compras
      await productsPage.goToCart();
      await expect(page).toHaveURL(/.*cart.html/);
      
      // Verificar que el producto correcto se encuentra en el carrito
      const isInCart = await cartPage.isProductInCart(data.productName);
      expect(isInCart).toBe(true);
      
      // 5. Ir al primer paso del Checkout
      await cartPage.clickCheckout();
      await expect(page).toHaveURL(/.*checkout-step-one.html/);
      
      // 6. Rellenar los datos de envío del cliente (forzar string para código postal)
      await checkoutInfoPage.fillInformation(
        data.firstName, 
        data.lastName, 
        String(data.postalCode)
      );
      await expect(page).toHaveURL(/.*checkout-step-two.html/);
      
      // Verificar que el producto correcto esté listado en el resumen de compra
      const isInOverview = await checkoutOverviewPage.isProductInOverview(data.productName);
      expect(isInOverview).toBe(true);
      
      // 7. Completar la compra
      await checkoutOverviewPage.clickFinish();
      await expect(page).toHaveURL(/.*checkout-complete.html/);
      
      // 8. Validar el mensaje de éxito esperado en la interfaz
      const successMessage = await checkoutCompletePage.getSuccessMessage();
      expect(successMessage).toBe(data.expectedHeader);
      
      // Tomar captura de pantalla del resultado final de la compra
      await checkoutCompletePage.takeScreenshot(`purchase_complete_${data.productName}`);
    });
    
  }
});