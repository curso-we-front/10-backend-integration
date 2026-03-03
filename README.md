# 10 — Tests de Integración: Express + Supertest

## Objetivo

Testear los endpoints HTTP reales levantando Express en memoria con Supertest, verificando status codes, headers y bodies de respuesta.

## Qué es un test de integración de backend

A diferencia del test unitario (que aísla el servicio), el test de integración prueba la pila completa:

```
Test → Supertest → Express Router → Middleware → Controller → Service → [Mock Repository]
```

El repositorio sigue siendo un mock (no queremos BD en CI), pero todo lo demás es real.

## Tareas

### Tarea 1 — Setup de Supertest (`tests/health.test.js`)
```js
const request = require('supertest')
const app = require('../src/app')

test('GET /health devuelve 200', async () => {
  const res = await request(app).get('/health')
  expect(res.status).toBe(200)
  expect(res.body).toMatchObject({ status: 'ok' })
})
```

### Tarea 2 — CRUD completo (`tests/articles.test.js`)
Testea todos los endpoints:
- `GET /articles` → 200 + array
- `GET /articles/:id` → 200 + artículo / 404 si no existe
- `POST /articles` → 201 + artículo creado / 422 si datos inválidos
- `PATCH /articles/:id` → 200 + actualizado / 404 si no existe
- `DELETE /articles/:id` → 204 / 404 si no existe

### Tarea 3 — Autenticación en tests (`tests/auth.test.js`)
```js
// Obtén un token real haciendo login en el test
const loginRes = await request(app)
  .post('/auth/login')
  .send({ email: 'admin@test.com', password: 'password' })
const token = loginRes.body.token

// Úsalo en las peticiones protegidas
const res = await request(app)
  .post('/articles')
  .set('Authorization', `Bearer ${token}`)
  .send(articleData)

expect(res.status).toBe(201)
```

### Tarea 4 — Verificar headers y formato de errores
```js
test('responde con Content-Type application/json', async () => {
  const res = await request(app).get('/articles')
  expect(res.headers['content-type']).toMatch(/application\/json/)
})

test('los errores tienen el formato { error: string }', async () => {
  const res = await request(app).get('/articles/99999')
  expect(res.status).toBe(404)
  expect(res.body).toHaveProperty('error')
  expect(typeof res.body.error).toBe('string')
})
```

## Estructura esperada

```
10-backend-integration/
├── src/
│   ├── app.js
│   ├── routes/
│   │   ├── articles.js
│   │   └── auth.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   └── services/
│       └── ArticleService.js  ← con repositorio en memoria
├── tests/
│   ├── health.test.js
│   ├── articles.test.js
│   └── auth.test.js
└── package.json
```

## Criterios de evaluación

- [ ] Todos los status codes se verifican explícitamente
- [ ] Los endpoints protegidos tienen tests para 401 (sin token) y 200/201 (con token)
- [ ] Los errores de validación devuelven 422 con el campo que falla
- [ ] El `app.js` no llama a `listen()` — Supertest lo gestiona internamente
