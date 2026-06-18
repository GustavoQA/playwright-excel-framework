const { test, expect } = require('@playwright/test');
const { readExcel } = require('../utils/excelReader');
const LoginPage = require('../pages/LoginPage');
const path = require('path');

// Cargar la ruta del archivo Excel de datos
const dataFilePath = path.join(__dirname, '../data/test-data.xlsx');

// Leer los escenarios de prueba desde el archivo Excel
const testScenarios = readExcel(dataFilePath);

test.describe('Suite de Pruebas: SauceDemo Login (Ingesta Excel)', () => {

  // Generar dinámicamente las pruebas basadas en las filas del archivo Excel
  for (const data of testScenarios) {

    test(`Escenario Excel: "${data.scenario}" - Usuario: ${data.username}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      // 1. Navegar a la página de login
      await loginPage.navigateToLogin();

      // 2. Ejecutar login con credenciales desde Excel
      await loginPage.login(data.username, data.password);

      // 3. Evaluar el resultado esperado parametrizado
      if (data.expectedResult === 'success') {

        // Verificar que el login fue exitoso y estamos en el dashboard de productos
        const isSuccess = await loginPage.isLoginSuccessful();
        expect(isSuccess).toBe(true);
        await expect(page).toHaveURL(/.*inventory.html/);

        // Tomar captura de pantalla tras login exitoso
        await loginPage.takeScreenshot(`login_success_${data.username}`);

      } else if (data.expectedResult === 'locked_out_error') {

        // Verificar mensaje de usuario bloqueado
        const errorMsg = await loginPage.getErrorMessage();
        expect(errorMsg).toContain('Sorry, this user has been locked out');

        // Tomar captura de pantalla de error de usuario bloqueado
        await loginPage.takeScreenshot(`login_error_locked_out`);

      } else if (data.expectedResult === 'invalid_credentials_error') {

        // Verificar mensaje de credenciales inválidas
        const errorMsg = await loginPage.getErrorMessage();
        expect(errorMsg).toContain('Username and password do not match any user in this service');

        // Tomar captura de pantalla de credenciales inválidas
        await loginPage.takeScreenshot(`login_error_invalid_credentials`);

      } else {
        throw new Error(`Resultado esperado no configurado: ${data.expectedResult}`);
      }
    });

  }
});
