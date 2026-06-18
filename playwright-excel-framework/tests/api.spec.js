const { test, expect } = require('@playwright/test');
const PostApiClient = require('../api/PostApiClient');

test.describe('Suite de Pruebas: API JSONPlaceholder (GET & POST) con API Object Model', () => {
  let postApiClient;

  // Inicializar el cliente de API antes de cada prueba compartiendo el request context de Playwright
  test.beforeEach(({ request }) => {
    postApiClient = new PostApiClient(request);
  });

  test('Petición GET - Debería obtener un post por su ID con datos correctos', async () => {
    const targetPostId = 1;
    const response = await postApiClient.getPost(targetPostId);

    // 1. Validar que el código de estado sea 200 OK
    expect(response.status()).toBe(200);

    // 2. Parsear el cuerpo JSON de la respuesta
    const postData = await response.json();

    // 3. Validar la estructura del JSON devuelto
    expect(postData).toHaveProperty('id', targetPostId);
    expect(postData).toHaveProperty('userId');
    expect(postData).toHaveProperty('title');
    expect(postData).toHaveProperty('body');

    // 4. Validar tipos de datos específicos
    expect(typeof postData.id).toBe('number');
    expect(typeof postData.userId).toBe('number');
    expect(typeof postData.title).toBe('string');
    expect(typeof postData.body).toBe('string');
    
    // Validar datos reales para el id 1 en JSONPlaceholder
    expect(postData.userId).toBe(1);
    expect(postData.title).toContain('sunt aut facere');
  });

  test('Petición GET - Debería devolver 404 para un ID de post inexistente', async () => {
    const nonExistentId = 9999;
    const response = await postApiClient.getPost(nonExistentId);

    // Validar que devuelva el código de estado 404 Not Found
    expect(response.status()).toBe(404);
  });

  test('Petición POST - Debería crear un nuevo post correctamente', async () => {
    const payload = {
      title: 'Post de prueba Antigravity',
      body: 'Este es el contenido de un post creado para validar peticiones POST usando el patrón AOM.',
      userId: 42
    };

    const response = await postApiClient.createPost(payload);

    // 1. Validar código de estado 201 Created
    expect(response.status()).toBe(201);

    // 2. Parsear el cuerpo de la respuesta
    const createdPost = await response.json();

    // 3. Validar que los datos enviados coincidan con el recurso creado
    expect(createdPost.title).toBe(payload.title);
    expect(createdPost.body).toBe(payload.body);
    expect(createdPost.userId).toBe(payload.userId);

    // 4. Validar que la API genere un nuevo ID para el recurso
    expect(createdPost).toHaveProperty('id');
    expect(typeof createdPost.id).toBe('number');
  });
});
