# Backend - RadioFusion Global

## Overview

Backend API services for RadioFusion Global platform.

## 🛠️ Tech Stack (Recommended)

Choose one of the following stacks:

### Option 1: Node.js + Express
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** PostgreSQL / MongoDB
- **ORM:** Prisma / Mongoose
- **Authentication:** JWT / Passport.js

### Option 2: Python + FastAPI
- **Language:** Python 3.10+
- **Framework:** FastAPI
- **Database:** PostgreSQL / MongoDB
- **ORM:** SQLAlchemy / Motor
- **Authentication:** OAuth2 / JWT

### Option 3: .NET Core
- **Framework:** ASP.NET Core 8
- **Database:** SQL Server / PostgreSQL
- **ORM:** Entity Framework Core
- **Authentication:** Identity / JWT

## 📁 Suggested Structure

```
backend/
├── src/
│   ├── controllers/      # Request handlers
│   ├── models/           # Data models
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── middleware/       # Custom middleware
│   ├── config/           # Configuration files
│   └── utils/            # Helper functions
├── tests/                # Test files
├── .env.example          # Environment variables template
├── package.json          # Dependencies (Node.js)
└── README.md            # This file
```

## 🚀 Getting Started

### Setup Instructions

1. **Install Dependencies**
```bash
npm install
# or
pip install -r requirements.txt
```

2. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Run Development Server**
```bash
npm run dev
# or
python main.py
```

## 📝 API Endpoints (Planned)

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Services
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get service details

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/:id` - Get course details

### Contact
- `POST /api/contact` - Submit contact form

## 🔐 Environment Variables

```env
NODE_ENV=development
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
```

## 📚 Documentation

API documentation will be available at:
- Development: `http://localhost:5000/api/docs`
- Production: TBD

---

**Status:** 🚧 Under Development
