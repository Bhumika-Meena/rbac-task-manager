# Full-Stack Task Manager API + UI

Minimal but production-structured full-stack project with:
- Backend: Node.js, Express, MongoDB (Mongoose), JWT auth, role-based access.
- Frontend: React app with Register/Login/Dashboard and task CRUD.

## Project Structure

```txt
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
frontend/
  src/
    pages/
```

## Prerequisites

- Node.js 18+
- MongoDB running locally or remote Mongo URI

## Setup

1. Install dependencies
   - Backend:
     - `cd backend`
     - `npm install`
   - Frontend:
     - `cd frontend`
     - `npm install`

2. Configure environment variables
   - Backend:
     - Copy `backend/.env.example` to `backend/.env`
     - Update `MONGO_URI` and `JWT_SECRET`
   - Frontend:
     - Copy `frontend/.env.example` to `frontend/.env`
     - Update `VITE_API_URL` if needed

3. Run apps
   - Backend (Terminal 1):
     - `cd backend`
     - `npm run dev`
   - Frontend (Terminal 2):
     - `cd frontend`
     - `npm run dev`

Frontend default URL: `http://localhost:5173`

## API Base URL

`/api/v1`

## Swagger API Documentation

- Swagger UI: `http://localhost:5000/api/v1/docs`
- OpenAPI JSON: `http://localhost:5000/api/v1/docs.json`
- For protected routes, click **Authorize** in Swagger UI and add:
  - `Bearer <your-jwt-token>`

## Auth Endpoints

- `POST /api/v1/auth/register`
  - Body: `{ "name": "John", "email": "john@example.com", "password": "secret123" }`
- `POST /api/v1/auth/login`
  - Body: `{ "email": "john@example.com", "password": "secret123" }`

Both return:
- JWT token
- User object (`id`, `name`, `email`, `role`)

## Task Endpoints (Protected: Bearer Token Required)

- `GET /api/v1/tasks` - Get authenticated user tasks
- `POST /api/v1/tasks` - Create task
  - Body: `{ "title": "Task title", "description": "Task details" }`
- `GET /api/v1/tasks/:id` - Get one task (owner or admin)
- `PUT /api/v1/tasks/:id` - Update own task
- `DELETE /api/v1/tasks/:id` - Delete own task; admin can delete any task

## Admin Endpoint

- `GET /api/v1/tasks/admin/all` - Admin only, list all tasks

## Notes

- Passwords are hashed using `bcryptjs`.
- JWT verification is handled by protected middleware.
- Request validation uses `express-validator`.
- Global error handling is configured centrally.
- Frontend stores JWT in `localStorage` and sends it in `Authorization` header.
