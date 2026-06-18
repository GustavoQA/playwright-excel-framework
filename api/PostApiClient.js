const BaseApiClient = require('./BaseApiClient');

/**
 * Cliente de API específico para la entidad 'Posts' de JSONPlaceholder.
 * Hereda los métodos GET y POST de BaseApiClient.
 */
class PostApiClient extends BaseApiClient {
  /**
   * @param {import('@playwright/test').APIRequestContext} request - Contexto de petición de API de Playwright.
   */
  constructor(request) {
    super(request);
  }

  /**
   * Obtiene un post específico por su ID.
   * @param {number|string} id - ID del post a obtener.
   * @returns {Promise<import('@playwright/test').APIResponse>} Respuesta de la petición GET.
   */
  async getPost(id) {
    return await this.get(`/posts/${id}`);
  }

  /**
   * Obtiene la lista completa de posts.
   * @returns {Promise<import('@playwright/test').APIResponse>} Respuesta de la petición GET.
   */
  async getPosts() {
    return await this.get('/posts');
  }

  /**
   * Crea un nuevo post.
   * @param {object} payload - Cuerpo del post (ej. { title, body, userId }).
   * @returns {Promise<import('@playwright/test').APIResponse>} Respuesta de la petición POST.
   */
  async createPost(payload) {
    return await this.post('/posts', payload);
  }
}

module.exports = PostApiClient;
