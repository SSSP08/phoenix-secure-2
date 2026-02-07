# FairScore Engine - Backend API Documentation

## Overview
This is the Node.js/Express backend for the FairScore Engine - a fair credit scoring system with bias detection and privacy-first features.

## Tech Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## Setup Instructions

### 1. Clone and Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` and set:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: A strong secret key for JWT signing
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `CORS_ORIGIN`: Frontend URL for CORS

### 3. Start MongoDB
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or use local MongoDB installation
mongod
```

### 4. Start Development Server
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### User Management
- `GET /api/user/profile` - Get user profile (requires auth)
- `PUT /api/user/features` - Update features (requires auth)
- `GET /api/user/feature-weights` - Get feature weights (requires auth)
- `PUT /api/user/consent` - Update consent settings (requires auth)

### Bias Analysis
- `GET /api/bias/metrics` - Get system bias metrics
- `GET /api/bias/analysis/:userId` - Get user bias analysis
- `POST /api/bias/analyze` - Run bias analysis for category

## Data Models

### User
```typescript
{
  email: string;
  name: string;
  features: DataFeature[];
  creditScore: CreditScore;
  biasMetrics: BiasMetric[];
  consent: ConsentSettings;
}
```

### DataFeature
```typescript
{
  id: string;
  name: string;
  description: string;
  privacyLevel: 'high' | 'medium' | 'low';
  category: 'payment' | 'device' | 'behavior' | 'identity';
  enabled: boolean;
  weight: number;
  currentValue: number;
  icon: string;
}
```

### CreditScore
```typescript
{
  score: number (0-850);
  rating: 'excellent' | 'good' | 'fair' | 'poor';
  privacyScore: number;
  lastUpdated: Date;
  featuresUsed: number;
}
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

Tokens are valid for 7 days.

## Building for Production
```bash
npm run build
npm start
```

The compiled code will be in the `dist/` directory.

## Testing
```bash
npm test
```

## Project Structure
```
backend/
├── src/
│   ├── config/         # Configuration (DB, env)
│   ├── controllers/    # Business logic
│   ├── middleware/     # Express middleware
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API routes
│   ├── types/          # TypeScript types
│   ├── utils/          # Helper functions
│   └── server.ts       # Entry point
├── dist/               # Compiled JavaScript
├── package.json
└── tsconfig.json
```

## Key Features
- ✅ User authentication with JWT
- ✅ Dynamic credit score calculation with feature weights
- ✅ Bias metrics tracking and analysis
- ✅ Privacy-first design with consent management
- ✅ Comprehensive audit logging
- ✅ Error handling and validation
- ✅ TypeScript for type safety

## Error Handling
All endpoints return standard error responses:
```json
{
  "error": "Error message",
  "status": 400
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict
- `500` - Server Error
