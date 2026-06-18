# Playwright + Excel Automation Framework 🚀

Este es un framework de automatización web construido Por Gustavo Alvaro con **Playwright** y **JavaScript**, diseñado bajo el patrón **Page Object Model (POM)** y preparado para la **Ingesta de Datos desde Excel** (Data-Driven Testing).

## 📁 Estructura del Framework

La arquitectura separa limpiamente la lógica de la página, las utilidades de datos y los casos de prueba:

*   **`data/`**: Contiene los archivos Excel (`.xlsx`) que sirven como base de datos para parametrizar las pruebas.
*   **`pages/`**: Alberga los *Page Objects*.
    *   `BasePage.js`: Métodos comunes encapsulados con esperas explícitas y logs.
    *   `LoginPage.js`: Hereda de `BasePage` y encapsula los selectores e interacciones de la página de Login.
*   **`tests/`**: Suite de pruebas. Los archivos de prueba leen del Excel y generan dinámicamente las iteraciones de prueba.
*   **`utils/`**: Clases y funciones auxiliares, como `excelReader.js` que transforma hojas Excel en JSON.

---

## 🛠️ Instalación y Configuración

Sigue estos pasos para poner en marcha el framework:

1.  **Instalar dependencias**:
    Asegúrate de estar en el directorio raíz del proyecto y ejecuta:
    ```bash
    npm install
    ```

2.  **Instalar navegadores de Playwright**:
    Descarga los binarios de los navegadores necesarios (Chromium, Firefox, WebKit):
    ```bash
    npx playwright install
    ```

3.  **Generar el archivo de datos Excel de prueba**:
    Este framework incluye un script generador para crear un archivo Excel válido sin necesidad de editores externos:
    ```bash
    node generate-excel.js
    ```
    *Nota: Esto creará el archivo `data/test-data.xlsx` con los escenarios de login preestablecidos.*

---

## 🏃 Ejecucción de Pruebas

Puedes ejecutar las pruebas usando los scripts configurados en `package.json`:

*   **Ejecutar todas las pruebas (en segundo plano / headless)**:
    ```bash
    npm run test
    ```

*   **Ejecutar pruebas con el navegador visible (headed)**:
    ```bash
    npm run test:headed
    ```

*   **Ver el último reporte interactivo generado**:
    ```bash
    npm run test:report
    ```

*   **Ejecutar una prueba específica (por ejemplo, solo en Chromium)**:
    ```bash
    npx playwright test --project=chromium
    ```

---

## 💡 Cómo escalar el Framework

### 1. Añadir Nuevos Datos de Prueba
Puedes abrir el archivo `data/test-data.xlsx` en cualquier editor de Excel (o LibreOffice/Google Sheets) y añadir más filas a la hoja `LoginData`. La suite `login.spec.js` las leerá y ejecutará de forma automática en la próxima ejecución sin necesidad de modificar el código de la prueba.

### 2. Crear una Nueva Página (POM)
Crea un nuevo archivo en la carpeta `pages/` (por ejemplo, `InventoryPage.js`) heredando de `BasePage`:
```javascript
const BasePage = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.itemSelector = '.inventory_item';
  }
  
  async getItemsCount() {
    // ... tu código
  }
}
module.exports = InventoryPage;
```

### 3. Crear Nuevas Pruebas
Crea un archivo en la carpeta `tests/` (por ejemplo, `checkout.spec.js`) importando tu nueva página y cargando datos de su respectivo archivo Excel.

Gracias By Gustavo Alvaro
