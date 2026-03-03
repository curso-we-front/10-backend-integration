const request = require('supertest')
const app = require('../src/app')

describe('GET /articles', () => {
  test('responde 200 con array', async () => {
    const res = await request(app).get('/articles')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)
  })

  test('Content-Type es application/json', async () => {
    const res = await request(app).get('/articles')
    expect(res.headers['content-type']).toMatch(/application\/json/)
  })
})

describe('GET /articles/:id', () => {
  test('404 si el artículo no existe', async () => {
    const res = await request(app).get('/articles/99999')
    expect(res.status).toBe(404)
    expect(res.body).toHaveProperty('error')
  })
})

describe('POST /articles', () => {
  test('401 sin token de autenticación', async () => {
    const res = await request(app)
      .post('/articles')
      .send({ title: 'Test', content: 'Contenido de prueba del artículo', author: 'Ana' })
    expect(res.status).toBe(401)
  })

  test('422 si faltan campos requeridos', async () => {
    // TODO: obtén un token y envía datos incompletos
    // expect(res.status).toBe(422)
    // expect(res.body.error).toBeDefined()
  })

  test('201 con datos válidos y token', async () => {
    // TODO: obtén token con POST /auth/login y úsalo
  })
})

describe('Formato de errores', () => {
  test('los errores siempre tienen la propiedad "error" como string', async () => {
    const res = await request(app).get('/articles/999')
    expect(res.status).toBe(404)
    expect(typeof res.body.error).toBe('string')
  })
})
