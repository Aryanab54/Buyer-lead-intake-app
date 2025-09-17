# Buyer Lead Intake Application

A full-stack web application for managing buyer leads with advanced filtering, search, and import/export capabilities.

## 🏗️ Architecture

- **Frontend**: React.js with Bootstrap UI (Port 3008)
- **Backend**: Node.js with Express.js (Port 3001)
- **Database**: MySQL with Prisma ORM
- **Authentication**: JWT with Magic Link

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MySQL database running on localhost:8889
- npm or yarn package manager

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Database Setup
Make sure your MySQL database is running and update the connection string in `backend/.env` if needed:
```
DATABASE_URL="mysql://aryan:aryan789@localhost:8889/buyer_lead_intake_db"
```

### 3. Initialize Database
```bash
npm run setup
```

### 4. Start the Application
```bash
npm start
```

This will start both frontend and backend servers:
- Frontend: http://localhost:3008
- Backend API: http://localhost:3001

## 📁 Project Structure

```
Buyer_Lead_Intake_App/
├── frontend/                 # React.js frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── contexts/       # React contexts
│   │   └── utils/          # Utility functions
│   └── package.json
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── auth/           # Authentication logic
│   │   ├── buyers/         # Buyer management
│   │   ├── user/           # User management
│   │   └── utils/          # Utility functions
│   ├── prisma/             # Database schema & migrations
│   └── package.json
├── start.sh                # Startup script
└── package.json            # Root package.json
```

## 🔧 Available Scripts

### Root Level
- `npm start` - Start both frontend and backend
- `npm run install:all` - Install all dependencies
- `npm run setup` - Complete setup (install + database)
- `npm test` - Run all tests
- `npm run build` - Build frontend for production

### Individual Services
- `npm run dev:backend` - Start backend in development mode
- `npm run dev:frontend` - Start frontend in development mode
- `npm run test:backend` - Run backend tests
- `npm run test:frontend` - Run frontend tests

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - Send magic link
- `POST /api/auth/verify` - Verify magic link token

### Buyers
- `GET /api/buyers` - Get all buyers (with filtering)
- `GET /api/buyers/:id` - Get buyer by ID
- `POST /api/buyers` - Create new buyer
- `PUT /api/buyers/:id` - Update buyer
- `DELETE /api/buyers/:id` - Delete buyer
- `POST /api/buyers/import` - Import buyers from CSV
- `GET /api/buyers/export` - Export buyers to CSV

## 🔐 Environment Variables

### Backend (.env)
```
DATABASE_URL="mysql://username:password@localhost:8889/buyer_lead_intake_db"
JWT_SECRET="your-super-secret-jwt-key"
FRONTEND_URL="http://localhost:3008"
PORT=3001
EMAIL_USER="test@example.com"
EMAIL_PASS="test-password"
NODE_ENV="development"
```

### Frontend (.env.local)
```
REACT_APP_API_URL=http://localhost:3001/api
PORT=3008
REACT_APP_DEBUG=false
REACT_APP_VERSION=1.0.0
```

## 🎯 Features

### Frontend Features
- **Authentication**: Magic link login system
- **Buyer Management**: Create, read, update, delete buyers
- **Advanced Filtering**: Filter by city, property type, status, etc.
- **Search**: Real-time search across buyer data
- **Import/Export**: CSV import and export functionality
- **Responsive Design**: Bootstrap-based responsive UI
- **Error Handling**: Comprehensive error boundaries
- **Rate Limiting**: Client-side rate limiting for API calls

### Backend Features
- **RESTful API**: Clean REST API design
- **Authentication**: JWT-based authentication
- **Database**: Prisma ORM with MySQL
- **Validation**: Zod schema validation
- **Error Handling**: Centralized error handling
- **Rate Limiting**: Server-side rate limiting
- **CORS**: Proper CORS configuration
- **Testing**: Comprehensive test suite

## 🧪 Testing

Run tests for both frontend and backend:
```bash
npm test
```

Or run individually:
```bash
npm run test:backend
npm run test:frontend
```

## 🚀 Deployment

### Frontend
```bash
cd frontend
npm run build
# Deploy the build/ folder to your hosting service
```

### Backend
```bash
cd backend
# Set production environment variables
# Deploy to your hosting service (Heroku, AWS, etc.)
```

## 🔧 Troubleshooting

### Port Conflicts
If you encounter port conflicts, update the PORT variables in the respective .env files.

### Database Connection
Ensure MySQL is running and the DATABASE_URL in backend/.env is correct.

### CORS Issues
The backend is configured to accept requests from http://localhost:3008. Update FRONTEND_URL in backend/.env if needed.

## 🧭 Design Notes

- Validation: Zod is used on both client (forms and CSV) and server (controllers) to enforce rules. Server rejects invalid payloads with 400 and error details.
- Enums & Mapping: Frontend-friendly values are mapped to Prisma enums on the server. Display utilities map back for UI.
- Concurrency: Optimistic concurrency is enforced via `updatedAt` check; stale updates return 409 with a friendly message.
- Ownership: Read access is open to any authenticated user. Update/Delete is restricted to `ownerId` (admin bypass optional, UI-enforced only for now).
- Pagination & Filters: Implemented server-side with query parameters (page, search, city, propertyType, status, timeline), sorted by `updatedAt` desc by default.
- Import/Export: CSV import validates each row and inserts only valid rows in a single transaction; returns row-level errors. Export respects current filters and sort.
- SSR: The buyers list page is rendered on the client. Full SSR was not implemented; if SSR is required, consider migrating the list page to Next.js with `getServerSideProps`.

## ✅ What’s Done vs. Skipped

- Done:
  - Full CRUD for buyers with validation and ownership checks
  - Server-side pagination, search, filters, sort
  - Debounced search and URL-synced filters on the frontend
  - Buyer history on update and create (initial entry)
  - Concurrency control via `updatedAt`
  - CSV import with per-row validation and partial insert, CSV export honoring filters
  - Magic link auth (dev mode shortcut) with JWT
  - Basic rate limiting (server and client)
  - Error boundaries and empty states
  - Accessibility basics (labels, validation feedback)
- Skipped / Deferred:
  - Full SSR for the list page (client-rendered currently)
  - Admin role enforcement on backend (UI indicates support; backend restricts by ownerId except dev-user)
  - Production-ready email delivery configuration beyond dev logging

## 📝 License

This project is licensed under the ISC License.