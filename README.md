# Node Task App

A simple REST API for a todo management application built with Node.js, Express.js, MongoDB, and JWT authentication.

## Features

- User registration and login with JWT authentication
- Create, read, update, and delete todos
- Public todo access (no user-specific todos)
- MongoDB for data storage
- CORS enabled for cross-origin requests

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens) with bcrypt for password hashing
- **Other**: dotenv for environment variables, cors for cross-origin support

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd node-task
   ```

2. Install dependencies:
   ```bash
   cd server
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the `server/` directory with the following:
   ```
   PORT=your port number
   MONGODB_URI=user mongodb uri
   JWT_SECRET=your-secret-key-here
   ```

4. Start MongoDB:
   Ensure MongoDB is running on your local machine or update `MONGODB_URI` for a cloud instance.

5. Run the server:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:8000`.

## API Endpoints

### User Authentication
- `POST /api/user/register` - Register a new user
  - Body: `{ "name": "string", "email": "string", "password": "string" }`
- `POST /api/user/login` - Login user
  - Body: `{ "email": "string", "password": "string" }`

### Todo Management
- `POST /api/todo/add` - Create a new todo
  - Body: `{ "title": "string", "description": "string" }`
- `GET /api/todo/list` - Get all todos
- `POST /api/todo/update` - Update a todo
  - Body: `{ "id": "string", "title": "string", "description": "string" }`
- `POST /api/todo/delete` - Delete a todo
  - Body: `{ "id": "string" }`

All endpoints return JSON responses in the format:
```json
{
  "success": true/false,
  "message": "string",
  "data": {} // optional
}
```

## Project Structure

```
node-task/
├── server/
│   ├── config/
│   │   └── db.js          # Database connection
│   ├── controllers/
│   │   ├── logincontroller.js  # User auth logic
│   │   └── todoController.js   # Todo CRUD logic
│   ├── models/
│   │   ├── userModel.js   # User schema
│   │   └── todoModel.js   # Todo schema
│   ├── routes/
│   │   ├── userRoute.js   # User routes
│   │   └── todoRouter.js  # Todo routes
│   ├── middlewares/       # (Currently empty)
│   ├── server.js          # Main server file
│   ├── package.json       # Server dependencies
│   └── .env               # Environment variables
├── package.json           # Root package.json (minimal)
└── README.md
```

## Scripts

- `npm run dev` - Start server with nodemon (auto-restart on changes)
- `npm start` - Start server with node
- `npm run server` - Alias for dev

## Development Notes

- The app uses ES modules (`"type": "module"` in package.json).
- Todos are currently public and not associated with users. To implement user-specific todos, add a `userId` field to the todo schema and update controllers accordingly.
- No authentication middleware is applied to todo routes. Add JWT verification middleware in `middlewares/` for protected routes.
- No tests or linting are configured. Consider adding Jest for testing and ESLint for code quality.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the ISC License.</content>
<parameter name="filePath">c:\node task\README.md