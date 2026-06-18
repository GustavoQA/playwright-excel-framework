const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

// Datos de prueba para el escenario de login
const testData = [
  {
    scenario: "Login exitoso",
    username: "standard_user",
    password: "secret_sauce",
    expectedResult: "success"
  },
  {
    scenario: "Usuario bloqueado",
    username: "locked_out_user",
    password: "secret_sauce",
    expectedResult: "locked_out_error"
  },
  {
    scenario: "Contraseña incorrecta",
    username: "standard_user",
    password: "wrong_password",
    expectedResult: "invalid_credentials_error"
  }
];

// Datos de prueba para el escenario de compra
const purchaseData = [
  {
    scenario: "Compra exitosa de Mochila",
    username: "standard_user",
    password: "secret_sauce",
    productName: "Sauce Labs Backpack",
    firstName: "John",
    lastName: "Doe",
    postalCode: "12345",
    expectedHeader: "Thank you for your order!"
  },
  {
    scenario: "Compra exitosa de Camiseta",
    username: "standard_user",
    password: "secret_sauce",
    productName: "Sauce Labs Bolt T-Shirt",
    firstName: "Jane",
    lastName: "Smith",
    postalCode: "54321",
    expectedHeader: "Thank you for your order!"
  }
];

// Crear el libro de trabajo (Workbook)
const workbook = xlsx.utils.book_new();

// Crear y añadir la hoja de login (LoginData)
const loginWorksheet = xlsx.utils.json_to_sheet(testData);
xlsx.utils.book_append_sheet(workbook, loginWorksheet, "LoginData");

// Crear y añadir la hoja de compra (PurchaseData)
const purchaseWorksheet = xlsx.utils.json_to_sheet(purchaseData);
xlsx.utils.book_append_sheet(workbook, purchaseWorksheet, "PurchaseData");

// Asegurar que exista el directorio 'data'
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Escribir el archivo
const outputPath = path.join(dataDir, 'test-data.xlsx');
xlsx.writeFile(workbook, outputPath);

console.log(`Archivo Excel de prueba generado con éxito en: ${outputPath}`);
