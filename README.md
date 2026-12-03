# API de productos con MVC y JWT (Práctica 8)

API REST con Node.js, Express, Mongoose, bcryptjs y jsonwebtoken.

## Instalación
1. `npm install`
2. Copia `.env.example` a `.env` y completa `MONGODB_URI` y `JWT_SECRET` (una clave larga inventada por ti).
3. `npm start`

## Rutas
| Método | Ruta | Acción | Acceso |
|--------|------|--------|--------|
| POST | /auth/registro | Registrar usuario | Público |
| POST | /auth/login | Iniciar sesión (devuelve token) | Público |
| GET | /productos | Listar productos | Público |
| GET | /productos/:id | Obtener un producto | Público |
| POST | /productos | Crear producto | Token |
| PUT | /productos/:id | Actualizar producto | Token |
| DELETE | /productos/:id | Eliminar producto | Token |

Para las rutas con token, envía el encabezado `Authorization: Bearer TU_TOKEN`.

## Estructura
```
app.js  models/  controllers/  routes/  middlewares/
```
