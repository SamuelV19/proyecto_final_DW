# 🍽️ RestaurantReviews — Frontend

SPA construida con React + Vite para gestionar reseñas de restaurantes.

## 🚀 Requisitos

- Node.js >= 18
- Backend corriendo en `http://localhost:5000`

## 📦 Instalación

```bash
cd frontend
npm install
```

## ▶️ Ejecutar

```bash
npm run dev
```

La app corre en: `http://localhost:5173`

## 🗺️ Rutas

| Ruta | Descripción | Protegida |
|------|-------------|-----------|
| /login | Pantalla de login | ❌ |
| /dashboard | Todas las reseñas | ✅ |
| /mis-resenas | Solo mis reseñas | ✅ |
| /crear | Crear nueva reseña | ✅ |
| /editar/:id | Editar reseña | ✅ |

## 🔐 Sesión

El token JWT se almacena en `sessionStorage` (se borra al cerrar el navegador).
Al detectar un 401, el interceptor de Axios redirige automáticamente al login.

## 🧱 Estructura

```
src/
├── api/          # Instancia de Axios con interceptores
├── context/      # AuthContext (estado global de sesión)
├── components/   # Navbar, ReviewTable, ReviewForm, StarRating
├── pages/        # LoginPage, DashboardPage, MyReviewsPage, Create/EditReviewPage
├── routes/       # ProtectedRoute
├── services/     # authService, reviewService
└── App.jsx       # Enrutador principal
```
