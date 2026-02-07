# Mini Gestor de Tareas

Aplicación **full stack** para la gestión de tareas, con **autenticación de usuarios**, **CRUD completo** y **actualizaciones en tiempo real**.  
El proyecto está dividido en un backend tipo **API REST** y un frontend moderno basado en React.

---

## Características principales

- Registro e inicio de sesión de usuarios
- Autenticación mediante Laravel Sanctum
- CRUD completo de tareas
- Filtro de tareas por estado
- Manejo de estado global con Redux
- Actualizaciones en tiempo real usando broadcasting
- Arquitectura separada backend / frontend

---

## Stack tecnológico

- **Backend:** Laravel + Sanctum (API REST)
- **Frontend:** React + Redux + Vite
- **Base de datos:** MySQL
- **Tiempo real:** Laravel Broadcasting (compatible con Pusher / Reverb)

---



## Requisitos

- PHP **8.2+**
- Composer
- Node **20+**
- MySQL
- (Opcional) Docker Desktop

---

## Configuración local

### 1️ Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Crear una base de datos vacía en MySQL y configurar las variables `DB_*` en el archivo `.env`.

Ejecutar migraciones y levantar el servidor:

```bash
php artisan migrate
php artisan serve
```

El backend quedará disponible en:  
`http://127.0.0.1:8000`

El proyecto utiliza **migraciones de Laravel** para crear la base de datos.  
Estas se encuentran en `backend/database/migrations`.

---

### 2️ Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

El frontend quedará disponible en:  
`http://localhost:5173`

---

## Variables de entorno importantes

### Backend (`backend/.env`)
- `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
- `FRONTEND_URL` (para configuración de CORS)
- `SANCTUM_STATEFUL_DOMAINS`

### Frontend (`frontend/.env`)
- `VITE_API_URL`  
  - Por defecto: `http://127.0.0.1:8000/api`

---

## Docker

El proyecto puede ejecutarse utilizando Docker:

```bash
docker compose up --build
```

Esto levanta backend, frontend y base de datos automáticamente.

---

## Tests

### Backend
```bash
cd backend
php artisan test
```

### Frontend
```bash
cd frontend
npm run test
```

---

## Tiempo real 

La aplicación emite eventos **`task.changed`** a través de canales privados con el formato:

```
users.{id}
```

Para habilitar WebSockets:
- Utilizar un servidor compatible con Pusher (por ejemplo **Laravel Reverb**).
- Configurar las variables `PUSHER_*` en `backend/.env`.
- Configurar las variables `VITE_WS_*` en `frontend/.env`.

---


