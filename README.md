# TEST2

Production-ready full-stack task management system built with a React frontend, an Express backend, and Supabase PostgreSQL used strictly as the database through a connection string.

## Project Overview

This project implements:

- Custom authentication with bcrypt password hashing and JWT-based sessions
- Role-based authorization with `user` and `admin` roles
- Task CRUD with ownership enforcement
- Admin user-management APIs
- Centralized validation, logging, rate limiting, and error handling
- React frontend for registration, login, and task management

Supabase Auth and Supabase auto-generated APIs are not used. Authentication and authorization are implemented entirely in Express.

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express
- Database: Supabase PostgreSQL
- ORM: Prisma
- Auth: bcryptjs, jsonwebtoken
- Validation: express-validator
- Logging: Winston
- Security: Helmet, express-rate-limit

## Project Structure

```text
.
├── client/
├── config/
├── controllers/
├── middleware/
├── models/
├── prisma/
├── routes/
├── services/
├── utils/
├── app.js
├── server.js
└── package.json
```

## Features

- User registration and login
- JWT authentication with 1-hour token expiry
- Protected API routes
- Role-based access control
- Admin can manage all users and all tasks
- User can manage only their own tasks
- Full task CRUD
- Request validation and normalized API errors
- Centralized logger and rate limiter

## Environment Variables

Backend `.env`:

```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://postgres:[YOUR_PASSWORD]@db.[YOUR_SUPABASE_PROJECT].supabase.co:5432/postgres
JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=1h
CLIENT_URL=http://localhost:5173
BCRYPT_SALT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=info
```

Frontend `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

## Setup Instructions

1. Clone the repository.
2. Create `.env` in the project root from `.env.example`.
3. Create `client/.env` from `client/.env.example`.
4. Install backend dependencies:

```bash
npm install
```

5. Install frontend dependencies:

```bash
cd client
npm install
cd ..
```

6. Generate Prisma client:

```bash
npm run prisma:generate
```

7. Push the schema to Supabase PostgreSQL:

```bash
npm run prisma:push
```

8. Start the backend:

```bash
npm run dev
```

9. Start the frontend in a second terminal:

```bash
cd client
npm run dev
```

## API Endpoints

### Health

- `GET /api/v1/health`

### Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`

### Tasks

- `POST /api/v1/tasks`
- `GET /api/v1/tasks`
- `PUT /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`

### Admin Users

- `GET /api/v1/users`
- `GET /api/v1/users/:id`
- `PATCH /api/v1/users/:id/role`
- `DELETE /api/v1/users/:id`

## Request / Response Notes

All API routes are versioned under `/api/v1`.

Success example:

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "task": {}
  }
}
```

Error example:

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

## Verification Checklist

- Registration hashes passwords with bcrypt before storage
- Login returns JWT with 1 hour expiry
- Protected routes require a valid bearer token
- Users can only access and mutate their own tasks
- Admin can access and manage all tasks and users
- Validation rejects invalid input with consistent error responses

## Postman Collection

The Postman collection is available at:

- [postman/TEST2.postman_collection.json](/Users/devacc/TEST2/postman/TEST2.postman_collection.json)

## Scalability Notes

- Modular architecture for future microservices
- Redis can be added for caching
- Load balancing using NGINX
- Database indexing for performance optimization

Additional notes:

- Business logic is separated into services for easier scaling and extraction into independent modules
- Prisma models already define the `User -> Task` relationship and include a task index on `user_id`
- Winston logging is ready for shipping to external log aggregators
- Request throttling is already in place via `express-rate-limit`

## Bonus Features Included

- Winston logging
- Rate limiting

## Future Improvements

- Add Docker and docker-compose for local orchestration
- Add Redis-backed caching for task-heavy read endpoints
- Add automated integration tests
- Add CI pipeline for linting, build, and smoke tests
