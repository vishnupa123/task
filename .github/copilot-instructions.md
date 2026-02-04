# Copilot Instructions for Node Task App

## Architecture Overview
This is a Node.js REST API for a todo management app using Express.js, MongoDB (via Mongoose), and JWT authentication. The app has user registration/login but todos are public (no user association).

- **Server Structure**: All code in `server/` directory with subfolders: `config/`, `controllers/`, `models/`, `routes/`, `middlewares/` (currently empty).
- **Data Flow**: Requests → Routes (`routes/`) → Controllers (`controllers/`) → Models (`models/`) → MongoDB.
- **Modules**: Uses ES modules (`"type": "module"` in `server/package.json`).

## Key Components
- **Models**: Simple Mongoose schemas in `models/`. Example: `userModel.js` defines User with name, email (unique), password.
- **Controllers**: Handle business logic, return JSON responses with `{success: true/false, message, data?}`. Example: `todoController.js` has addTodo, getTodos, updateTodo, deleteTodo.
- **Routes**: Express routers in `routes/`. Example: `todoRouter.js` defines POST `/add`, GET `/list`, POST `/update`, POST `/delete` (note: unconventional HTTP methods for update/delete).

## Authentication
- Uses bcrypt for password hashing (10 salt rounds) and JWT tokens (7-day expiry).
- JWT_SECRET from `.env`.
- No auth middleware on todos; they are public.

## Database
- MongoDB connection via `config/db.js` using `process.env.MONGODB_URI`.
- Local MongoDB at `mongodb://127.0.0.1:27017/taskdb` in `.env`.

## Development Workflow
- **Run Server**: `cd server && npm run dev` (uses nodemon for auto-restart).
- **Dependencies**: Install with `npm install` in `server/` (root `package.json` is minimal).
- **Environment**: Configure `.env` for PORT (default 3000, set to 8000), MONGODB_URI, JWT_SECRET.

## Patterns & Conventions
- **Response Format**: Controllers always return `{success: boolean, message: string, ...}`. Use this pattern for new endpoints.
- **Error Handling**: Try-catch blocks, respond with `{success: false, message: error.message}`.
- **Imports**: Use ES6 imports, e.g., `import express from 'express'`.
- **Model Creation**: Use `mongoose.model()` with schema, export default.
- **Route Naming**: Routers named like `userRouter`, `todoRouter`; imported in `server.js` as `userRouter`, `todoRouter`.

## Notes
- Todos not linked to users; consider adding userId if implementing per-user todos.
- No tests or linting configured; add as needed.
- Middlewares folder exists but unused; place auth middleware here if adding protected routes.</content>
<parameter name="filePath">c:\node task\.github\copilot-instructions.md