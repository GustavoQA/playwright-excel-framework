const { test } = require('@playwright/test');

/**
 * Clase base para interactuar con APIs en el framework.
 * Proporciona un wrapper estructurado para las peticiones HTTP usando Playwright,
 * agregando logs automáticos a los reportes mediante test.step.
 */
class BaseApiClient {
  /**
   * @param {import('@playwright/test').APIRequestContext} request - Contexto de petición de API de Playwright.
   */
  constructor(request) {
    this.request = request;
    // URL base de la API pública de pruebas
    this.baseUrl = 'https://jsonplaceholder.typicode.com';
  }

  /**
   * Realiza una petición HTTP GET.
   * @param {string} endpoint - Endpoint de destino (ej. '/posts/1').
   * @param {object} [headers] - Cabeceras opcionales para la petición.
   * @returns {Promise<import('@playwright/test').APIResponse>} La respuesta de la API.
   */
  async get(endpoint, headers = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    return await test.step(`HTTP GET a: ${endpoint}`, async () => {
      const response = await this.request.get(url, { headers });
      
      // Loggear información útil al reporte de Playwright
      await test.info().attach(`GET Response - Status: ${response.status()}`, {
        body: `URL: ${url}\nStatus: ${response.status()} ${response.statusText()}`,
        contentType: 'text/plain'
      });

      return response;
    });
  }

  /**
   * Realiza una petición HTTP POST.
   * @param {string} endpoint - Endpoint de destino (ej. '/posts').
   * @param {object} body - Datos en formato JSON a enviar en el cuerpo.
   * @param {object} [headers] - Cabeceras opcionales para la petición.
   * @returns {Promise<import('@playwright/test').APIResponse>} La respuesta de la API.
   */
  async post(endpoint, body, headers = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    return await test.step(`HTTP POST a: ${endpoint}`, async () => {
      const response = await this.request.post(url, {
        data: body,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      });

      // Adjuntar detalles de la petición y respuesta al reporte
      await test.info().attach(`POST Request - Payload`, {
        body: JSON.stringify(body, null, 2),
        contentType: 'application/json'
      });

      await test.info().attach(`POST Response - Status: ${response.status()}`, {
        body: `URL: ${url}\nStatus: ${response.status()} ${response.statusText()}`,
        contentType: 'text/plain'
      });

      return response;
    });
  }
}

module.exports = BaseApiClient;
