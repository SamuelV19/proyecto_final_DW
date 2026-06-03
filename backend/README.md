# 🍽️ RestaurantReviews — Backend

API REST construida con Node.js + Express + MongoDB para gestionar reseñas de restaurantes.

## 🚀 Requisitos

- Node.js >= 18
- MongoDB corriendo localmente en `localhost:27017`

## 📦 Instalación

```bash
cd backend
npm install
```

## ⚙️ Variables de entorno

Copia el archivo de ejemplo y ajusta si es necesario:

```bash
cp .env.example .env
```

Contenido del `.env`:
```
PORT=5000
MONGODB_URI=mongodb: link_de_conexión_mongo
JWT_SECRET=tu_secreto_jwt_muy_seguro_cambia_esto_en_produccion
JWT_EXPIRES_IN=24h
```

## 🌱 Poblar la base de datos

Crea los usuarios y reseñas de prueba:

```bash
npm run seed
```

Usuarios creados:
| Email | Contraseña |
|-------|-----------|
| juan@test.com | 123456 |
| maria@test.com | 123456 |

## ▶️ Ejecutar el servidor

```bash
npm run dev
```

El servidor corre en: `http://localhost:5000`

## 📋 Endpoints

### Auth
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/auth/login | Iniciar sesión |

### Reviews (requieren JWT)
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/reviews | Todas las reseñas |
| GET | /api/reviews/my | Reseñas del usuario autenticado |
| POST | /api/reviews | Crear reseña |
| PUT | /api/reviews/:id | Editar reseña (solo propietario) |
| DELETE | /api/reviews/:id | Eliminar reseña (solo propietario) |

## 🔒 Seguridad

- Contraseñas hasheadas con **bcryptjs**
- Autenticación mediante **JWT** en header `Authorization: Bearer <token>`
- Middleware de ownership: retorna **403 Forbidden** si un usuario intenta modificar una reseña ajena
- Token almacenado en `sessionStorage` (nunca en localStorage)
