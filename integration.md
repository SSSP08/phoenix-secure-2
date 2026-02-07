# FairScore Engine - Full Stack Setup & Integration Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Docker)
- npm or bun

### Option 1: Using Docker Compose (Recommended)

```bash
# Start MongoDB and Backend together
docker-compose up

# In another terminal, start the frontend
npm run dev
```

The backend will be available at `http://localhost:5000` and frontend at `http://localhost:5173`

### Option 2: Manual Setup

#### 1. Start MongoDB
```bash
# Using Docker
docker run -d -p 27017:27017 --name fairscore-mongodb mongo:latest

# Or using local MongoDB
mongod
```

#### 2. Setup and Start Backend
```bash
cd backend

# Create environment file
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm run dev
```

Backend runs on `http://localhost:5000`

#### 3. Setup and Start Frontend
```bash
# In the root directory
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🔌 Frontend-Backend Integration

### Environment Configuration

Create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:5000/api
```

### Using the API Client

The `src/utils/apiClient.ts` provides a simple client to interact with the backend:

```typescript
import { api } from '@/utils/apiClient';

// Register
const { token, user } = await api.register('user@example.com', 'John Doe', 'password');

// Login
const loginData = await api.login('user@example.com', 'password');

// Get user profile
const profile = await api.getUserProfile();

// Update features
await api.updateFeatures(features);

// Get bias metrics
const metrics = await api.getBiasMetrics();
```

## 📊 API Endpoints Reference

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login
POST   /api/auth/logout      - Logout
```

### User Management
```
GET    /api/user/profile         - Get user profile (auth required)
PUT    /api/user/features        - Update features (auth required)
GET    /api/user/feature-weights - Get feature weights (auth required)
PUT    /api/user/consent         - Update consent (auth required)
```

### Bias Analysis
```
GET    /api/bias/metrics           - Get bias metrics
GET    /api/bias/analysis/:userId  - Get user bias analysis
POST   /api/bias/analyze           - Run bias analysis
```

## 🔐 Authentication Flow

1. User registers/logs in via frontend
2. Backend returns JWT token
3. Token is stored in `localStorage` by `apiClient`
4. All subsequent requests include token in `Authorization` header
5. Token is valid for 7 days

## 📂 Project Structure

```
fairscore-engine/
├── src/                          # Frontend (React + TypeScript)
│   ├── components/              # React components
│   ├── pages/                   # Page components
│   ├── utils/
│   │   └── apiClient.ts        # API integration layer
│   └── types/                   # TypeScript types
├── backend/                      # Node.js/Express API
│   ├── src/
│   │   ├── config/             # Configuration
│   │   ├── controllers/        # Business logic
│   │   ├── models/             # MongoDB schemas
│   │   ├── routes/             # API routes
│   │   ├── middleware/         # Express middleware
│   │   ├── types/              # TypeScript types
│   │   ├── utils/              # Helper functions
│   │   └── server.ts           # Entry point
│   ├── package.json
│   └── tsconfig.json
├── docker-compose.yml           # Docker setup
└── README.md                    # This file
```

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  email: string,
  name: string,
  passwordHash: string,
  features: DataFeature[],
  creditScore: CreditScore,
  biasMetrics: BiasMetric[],
  consent: ConsentSettings,
  createdAt: Date,
  updatedAt: Date
}
```

### BiasAnalysis Collection
```javascript
{
  _id: ObjectId,
  userId: string,
  category: string,
  groupA: { name: string, score: number, sampleSize: number },
  groupB: { name: string, score: number, sampleSize: number },
  disparity: number,
  status: 'fair' | 'review' | 'concern',
  recommendation: string,
  createdAt: Date,
  analyzedAt: Date
}
```

### AuditLog Collection
```javascript
{
  _id: ObjectId,
  userId: string,
  action: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'LOGIN',
  resourceType: string,
  resourceId: string,
  changes: object,
  ipAddress: string,
  userAgent: string,
  createdAt: Date
}
```

## 🧪 Testing the API

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","name":"John","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123"}'

# Get profile (replace TOKEN with actual token)
curl http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer TOKEN"

# Get bias metrics
curl http://localhost:5000/api/bias/metrics
```

### Using Postman

1. Import the API endpoints into Postman
2. Create a collection with the endpoints above
3. Use the token from login response in the Authorization tab

## 🔥 Hot Reload Development

Both frontend and backend support hot reload:

- **Frontend**: Changes to React components auto-refresh (HMR)
- **Backend**: Changes to TypeScript files auto-recompile and restart (using ts-node)

## 📝 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/fairscore-engine
PORT=5000
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🚢 Production Deployment

### Building
```bash
# Build frontend
npm run build

# Build backend
cd backend && npm run build
```

### Environment Variables
Update the following for production:
- Set `JWT_SECRET` to a strong random string
- Update `MONGODB_URI` to production database
- Set `CORS_ORIGIN` to your production domain
- Set `NODE_ENV=production`

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build

# For production, use proper MongoDB instance:
# - MongoDB Atlas
# - AWS DocumentDB
# - Self-hosted MongoDB with backups
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongosh` to test
- Check `MONGODB_URI` in `.env`
- For Docker: ensure container is healthy: `docker ps`

### CORS Error
- Check `CORS_ORIGIN` matches your frontend URL
- Ensure backend is running on the correct port

### Token Errors
- Clear localStorage: `localStorage.clear()`
- Re-login to get a fresh token
- Check that JWT_SECRET matches between sessions

### Connection Refused
- Verify backend is running: `curl http://localhost:5000/health`
- Check that ports 5000 and 5173 are not in use

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [JWT.io](https://jwt.io/)

## 📄 License

MIT License

## ✨ Features

- ✅ Fair credit score calculation
- ✅ Bias detection and analysis
- ✅ Privacy-first design
- ✅ User authentication with JWT
- ✅ Feature weight customization
- ✅ Consent management
- ✅ Audit logging
- ✅ Full TypeScript support
- ✅ Docker support
- ✅ Hot reload development
