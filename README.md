# Full-Stack CRUD Application with Authentication

A simple, clean full-stack application built with React (Vite), Node.js, Express, and SQLite. Features user authentication and CRUD operations for managing items.

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Plain CSS** - Styling (no frameworks)

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **SQLite** (sql.js) - Database (pure JavaScript, no compilation required)
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Project Structure

```
.
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   └── ItemModal.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── utils/          # Utility functions
│   │   │   └── api.js      # API calls
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                 # Backend Express application
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   └── items.js        # CRUD routes
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT authentication
│   ├── database.js         # Database setup
│   ├── server.js           # Express server
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```bash
PORT=5000
JWT_SECRET=your-secret-key-change-this-in-production
```

**Important:** Change `JWT_SECRET` to a strong, random string in production.

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000` and automatically create the SQLite database and tables on first run.

### Frontend Setup

1. Navigate to the client directory (in a new terminal):
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000` and automatically proxy API requests to the backend.

## How to Run Locally

1. **Start the backend server:**
   ```bash
   cd server
   npm install
   # Create .env file with PORT and JWT_SECRET
   npm start
   ```

2. **Start the frontend (in a new terminal):**
   ```bash
   cd client
   npm install
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

4. **First-time setup:**
   - Create an account by clicking "Sign up"
   - Fill in name, email, and password (min 6 characters)
   - After signup, you'll be automatically logged in
   - Start creating items!

## API Endpoints

### Authentication

#### POST `/api/auth/signup`
Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### POST `/api/auth/login`
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Items (Requires Authentication)

All item endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

#### GET `/api/items`
Get all items for the authenticated user.

**Response:**
```json
[
  {
    "id": 1,
    "title": "My First Item",
    "description": "This is a description",
    "userId": 1,
    "createdAt": "2024-01-01 12:00:00"
  }
]
```

#### POST `/api/items`
Create a new item.

**Request Body:**
```json
{
  "title": "New Item",
  "description": "Item description (optional)"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "New Item",
  "description": "Item description",
  "userId": 1,
  "createdAt": "2024-01-01 12:00:00"
}
```

#### PUT `/api/items/:id`
Update an existing item.

**Request Body:**
```json
{
  "title": "Updated Item",
  "description": "Updated description"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Updated Item",
  "description": "Updated description",
  "userId": 1,
  "createdAt": "2024-01-01 12:00:00"
}
```

#### DELETE `/api/items/:id`
Delete an item.

**Response:**
```json
{
  "message": "Item deleted successfully"
}
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Items Table
```sql
CREATE TABLE items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  userId INTEGER NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

## Features

### Authentication
- ✅ User signup with name, email, and password
- ✅ User login with email and password
- ✅ Password hashing using bcrypt
- ✅ JWT token-based authentication
- ✅ Token stored in localStorage
- ✅ Auto-redirect if already logged in
- ✅ Form validation (empty fields, email format, password length)

### CRUD Operations
- ✅ Create new items (title, description)
- ✅ View all user's items
- ✅ Edit existing items
- ✅ Delete items
- ✅ Items are user-specific (users can only see/edit/delete their own items)

### User Experience
- ✅ Clean, responsive UI
- ✅ Loading states
- ✅ Error handling and messages
- ✅ Success messages
- ✅ Logout functionality
- ✅ Modal for create/edit operations

## Test Cases (Manual Testing)

### Authentication Tests

1. **Signup:**
   - ✅ Create account with valid data
   - ✅ Try signup with existing email (should fail)
   - ✅ Try signup with invalid email format (should fail)
   - ✅ Try signup with password < 6 characters (should fail)
   - ✅ Try signup with empty fields (should fail)

2. **Login:**
   - ✅ Login with correct credentials (should succeed)
   - ✅ Login with wrong password (should fail)
   - ✅ Login with non-existent email (should fail)
   - ✅ Try login with empty fields (should fail)

3. **Navigation:**
   - ✅ Redirect to dashboard if already logged in
   - ✅ Redirect to login if not authenticated
   - ✅ Logout clears token and redirects to login

### CRUD Tests

1. **Create:**
   - ✅ Create item with title only
   - ✅ Create item with title and description
   - ✅ Try create with empty title (should fail)
   - ✅ Verify item appears in list

2. **Read:**
   - ✅ View all items after login
   - ✅ Items are sorted by creation date (newest first)
   - ✅ Empty state shows when no items exist

3. **Update:**
   - ✅ Edit item title
   - ✅ Edit item description
   - ✅ Try edit with empty title (should fail)
   - ✅ Verify changes are saved

4. **Delete:**
   - ✅ Delete item with confirmation
   - ✅ Cancel delete operation
   - ✅ Verify item is removed from list

5. **Security:**
   - ✅ User can only see their own items
   - ✅ User cannot edit/delete other users' items
   - ✅ API calls without token are rejected

## Libraries Used

### Backend
- `express` (^4.18.2) - Web framework
- `sql.js` (^1.10.3) - SQLite database driver (pure JavaScript)
- `bcrypt` (^5.1.1) - Password hashing
- `jsonwebtoken` (^9.0.2) - JWT authentication
- `cors` (^2.8.5) - CORS middleware
- `dotenv` (^16.3.1) - Environment variables

### Frontend
- `react` (^18.2.0) - UI library
- `react-dom` (^18.2.0) - React DOM renderer
- `react-router-dom` (^6.20.1) - Routing
- `vite` (^5.0.8) - Build tool
- `@vitejs/plugin-react` (^4.2.1) - Vite React plugin

## Git Commit Messages Suggestions

When committing changes, use meaningful commit messages:

```
feat: Add user authentication (signup/login)
feat: Implement CRUD operations for items
feat: Add JWT authentication middleware
feat: Create dashboard UI with item management
style: Improve responsive design for mobile
fix: Fix token expiration handling
fix: Resolve SQLite foreign key constraint
docs: Update README with setup instructions
refactor: Clean up API error handling
test: Add manual test cases documentation
```

## Environment Variables

### Server (.env)
- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - Secret key for JWT tokens (required, change in production)

## Error Handling

The application includes comprehensive error handling:
- Validation errors (400)
- Authentication errors (401)
- Authorization errors (403)
- Not found errors (404)
- Server errors (500)

All errors are returned as JSON with an `error` field containing the message.

## Security Features

- Passwords are hashed using bcrypt (10 rounds)
- JWT tokens expire after 7 days
- SQL injection protection via prepared statements
- CORS enabled for frontend communication
- User data isolation (users can only access their own items)

## Future Enhancements (Optional)

- Password reset functionality
- Email verification
- Refresh tokens
- Pagination for items list
- Search and filter items
- Item categories/tags
- File uploads
- Dark mode

## License

This project is open source and available for educational purposes.

