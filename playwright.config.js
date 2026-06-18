// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  /* Ejecutar pruebas en archivos en paralelo */
  fullyParallel: true,
  /* Fallar la compilación en CI si accidentalmente dejaste test.only en el código fuente. */
  forbidOnly: !!process.env.CI,
  /* Reintentar en CI solamente */
  retries: process.env.CI ? 2 : 0,
  /* Opt-out de ejecución en paralelo en CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter para usar. Ver https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  /* Configuración compartida para todos los proyectos a continuación. Ver https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Dirección base para usar en acciones como `await page.goto('/')`. */
    // baseURL: 'http://127.0.0.1:3000',

    /* Configurar el navegador para que se abra maximizado */
    viewport: null,
    launchOptions: {
      args: ['--start-maximized']
    },

    /* Recopilar trazas al reintentar una prueba fallida. Ver https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',

    /* Tomar captura de pantalla en caso de fallo */
    screenshot: 'only-on-failure',

    /* Grabar video en caso de fallo */
    //video: 'retain-on-failure',
    video: 'on',
  },

  /* Configurar proyectos para los principales navegadores */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: null,
        deviceScaleFactor: undefined
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        viewport: null,
        deviceScaleFactor: undefined
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        viewport: null,
        deviceScaleFactor: undefined
      },
    },

    /* Probar contra navegadores móviles. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Probar contra navegadores de marca. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['msedge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['chrome'], channel: 'chrome' },
    // },
  ],

  /* Ejecutar tu servidor local de desarrollo antes de comenzar las pruebas */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
