const { test } = require('@playwright/test');

/**
 * Clase base para todos los Page Objects del framework.
 * Proporciona wrappers seguros alrededor de las operaciones comunes de Playwright
 * para mejorar la legibilidad del reporte de pruebas y la robustez de las búsquedas.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Instancia de la página de Playwright.
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Método auxiliar para normalizar un selector string o un Locator.
   * @param {string|import('@playwright/test').Locator} selectorOrLocator - Selector o Locator.
   * @returns {import('@playwright/test').Locator} Instancia de Locator.
   */
  getLocator(selectorOrLocator) {
    if (typeof selectorOrLocator === 'string') {
      return this.page.locator(selectorOrLocator);
    }
    return selectorOrLocator;
  }

  /**
   * Navega a una URL específica.
   * @param {string} url - URL de destino.
   */
  async navigate(url) {
    await test.step(`Navegar a: ${url}`, async () => {
      // Inyectar visualizador de clics (círculo rojo) para las grabaciones de video
      await this.page.addInitScript(() => {
        const initClickVisualizer = () => {
          if (document.getElementById('playwright-click-visualizer-style')) return;
          const style = document.createElement('style');
          style.id = 'playwright-click-visualizer-style';
          style.innerHTML = `
            .playwright-click-highlight {
              position: absolute;
              width: 24px;
              height: 24px;
              background: rgba(255, 0, 0, 0.5);
              border: 3px solid red;
              border-radius: 50%;
              pointer-events: none;
              transform: translate(-50%, -50%);
              z-index: 999999;
              animation: playwright-click-ping 0.5s ease-out forwards;
            }
            @keyframes playwright-click-ping {
              0% { transform: translate(-50%, -50%) scale(0.2); opacity: 1; }
              100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
            }
          `;
          document.head.appendChild(style);

          window.addEventListener('click', (e) => {
            const dot = document.createElement('div');
            dot.className = 'playwright-click-highlight';
            dot.style.left = `${e.pageX}px`;
            dot.style.top = `${e.pageY}px`;
            document.body.appendChild(dot);
            setTimeout(() => dot.remove(), 500);
          }, true);
        };

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initClickVisualizer);
        } else {
          initClickVisualizer();
        }
      });

      await this.page.goto(url);
    });
  }

  /**
   * Escribe texto en un elemento input tras esperar a que sea visible.
   * @param {string|import('@playwright/test').Locator} selectorOrLocator - Selector o Locator del elemento.
   * @param {string} text - Texto a escribir.
   * @param {string} [elementName] - Nombre amigable del elemento para el reporte.
   */
  async fill(selectorOrLocator, text, elementName = 'Elemento') {
    const label = typeof selectorOrLocator === 'string' ? selectorOrLocator : elementName;
    await test.step(`Escribir "${text}" en: ${label}`, async () => {
      const locator = this.getLocator(selectorOrLocator);
      await locator.waitFor({ state: 'visible' });
      await locator.fill(text);
    });
  }

  /**
   * Hace clic en un elemento tras esperar a que sea visible.
   * @param {string|import('@playwright/test').Locator} selectorOrLocator - Selector o Locator del elemento.
   * @param {string} [elementName] - Nombre amigable del elemento para el reporte.
   */
  async click(selectorOrLocator, elementName = 'Elemento') {
    const label = typeof selectorOrLocator === 'string' ? selectorOrLocator : elementName;
    await test.step(`Hacer clic en: ${label}`, async () => {
      const locator = this.getLocator(selectorOrLocator);
      await locator.waitFor({ state: 'visible' });
      await locator.click();
    });
  }

  /**
   * Obtiene el texto interno de un elemento.
   * @param {string|import('@playwright/test').Locator} selectorOrLocator - Selector o Locator del elemento.
   * @returns {Promise<string>} El texto interno del elemento.
   */
  async getInnerText(selectorOrLocator) {
    const locator = this.getLocator(selectorOrLocator);
    await locator.waitFor({ state: 'visible' });
    return await locator.innerText();
  }

  /**
   * Verifica si un elemento está visible en el viewport.
   * @param {string|import('@playwright/test').Locator} selectorOrLocator - Selector o Locator del elemento.
   * @returns {Promise<boolean>} Verdadero si es visible, falso en caso contrario.
   */
  async isElementVisible(selectorOrLocator) {
    const locator = this.getLocator(selectorOrLocator);
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Toma una captura de pantalla y la guarda en la carpeta 'screenshots'.
   * Además, la adjunta automáticamente al reporte HTML de Playwright.
   * @param {string} name - Nombre descriptivo para la captura de pantalla.
   */
  async takeScreenshot(name) {
    await test.step(`Tomar captura de pantalla: "${name}"`, async () => {
      const sanitizedName = name.toLowerCase().replace(/[^a-z0-9]/g, '_');
      const screenshotPath = `screenshots/${sanitizedName}-${Date.now()}.png`;

      // Tomar la captura de pantalla
      const screenshotBuffer = await this.page.screenshot({ path: screenshotPath });

      // Adjuntar al reporte de Playwright para que sea visible en el HTML
      await test.info().attach(name, {
        body: screenshotBuffer,
        contentType: 'image/png'
      });
    });
  }
}

module.exports = BasePage;
