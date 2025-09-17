# Frontend-Backend Connection Guide

## ✅ Connection Status: FULLY CONFIGURED

Your Buyer Lead Intake Application is now perfectly connected with the following configuration:

## 🔧 Configuration Summary

### Backend (Node.js + Express)
- **Port**: 3001
- **URL**: http://localhost:3001
- **API Base**: http://localhost:3001/api
- **CORS**: Configured for http://localhost:3008

### Frontend (React.js)
- **Port**: 3008  
- **URL**: http://localhost:3008
- **API Connection**: http://localhost:3001/api

### Database (MySQL + Prisma)
- **Host**: localhost:8889
- **Database**: buyer_lead_intake_db
- **ORM**: Prisma with generated client

## 🚀 Quick Start Commands

```bash
# 1. Verify setup
npm run verify

# 2. Install all dependencies  
npm run install:all

# 3. Setup database
npm run setup

# 4. Start both servers
npm start
```

## 🔗 API Endpoints Connected

### Authentication
- `POST /api/auth/login` - Magic link login
- `POST /api/auth/verify` - Verify token

### Buyers Management  
- `GET /api/buyers` - List all buyers
- `POST /api/buyers` - Create buyer
- `GET /api/buyers/:id` - Get buyer details
- `PUT /api/buyers/:id` - Update buyer
- `DELETE /api/buyers/:id` - Delete buyer
- `POST /api/buyers/import` - Import CSV
- `GET /api/buyers/export` - Export CSV

## 🎯 Frontend Features Connected

### Pages
- **Login** (`/login`) - Magic link authentication
- **Buyers List** (`/buyers`) - View and filter buyers
- **Create Buyer** (`/buyers/new`) - Add new buyer
- **Edit Buyer** (`/buyers/:id`) - Edit existing buyer

### Components
- **Navbar** - Navigation with auth status
- **ImportModal** - CSV import functionality  
- **ErrorBoundary** - Error handling
- **TagInput** - Tag management

### Services
- **API Service** - Axios-based API client with:
  - JWT token management
  - Rate limiting
  - Error handling
  - Request/response interceptors

## 🔐 Authentication Flow

1. User enters email on login page
2. Frontend calls `POST /api/auth/login`
3. Backend sends magic link email
4. User clicks link with token
5. Frontend calls `POST /api/auth/verify`
6. Backend validates token and returns JWT
7. Frontend stores JWT and redirects to buyers list

## 📊 Data Flow

```
Frontend (React) ←→ Backend (Express) ←→ Database (MySQL)
     ↓                    ↓                    ↓
Port 3008           Port 3001           Port 8889
```

## 🛠️ Development Workflow

### Start Development
```bash
npm start  # Starts both frontend and backend
```

### Individual Services
```bash
npm run dev:backend   # Backend only with nodemon
npm run dev:frontend  # Frontend only
```

### Testing
```bash
npm test              # Run all tests
npm run test:backend  # Backend tests only  
npm run test:frontend # Frontend tests only
```

## 🔍 Troubleshooting

### Port Conflicts
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change `PORT` in `frontend/.env.local`

### CORS Issues
- Update `FRONTEND_URL` in `backend/.env`
- Restart backend server

### Database Connection
- Ensure MySQL is running on localhost:8889
- Check `DATABASE_URL` in `backend/.env`
- Run `npm run db:reset` if needed

### API Connection Issues
- Verify `REACT_APP_API_URL` in `frontend/.env.local`
- Check network tab in browser dev tools
- Ensure both servers are running

## 📁 Key Files Modified

### Backend
- `app.js` - CORS configuration and port setup
- `.env` - Environment variables
- `package.json` - Dependencies and scripts

### Frontend  
- `src/services/api.js` - API client configuration
- `.env.local` - Environment variables
- `package.json` - Dependencies and scripts

### Root
- `package.json` - Unified scripts
- `start.sh` - Startup script
- `verify-setup.js` - Configuration verification

## ✨ Ready to Use!

Your application is now fully connected and ready for development. Both frontend and backend communicate seamlessly with proper error handling, authentication, and data management.