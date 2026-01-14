# Deployment - RadioFusion Global

## Overview

Deployment configurations and scripts for RadioFusion Global platform.

## 🚀 Deployment Options

### 1. Frontend Deployment (Vercel - Recommended)

#### Quick Deploy
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from frontend directory
cd frontend
vercel
```

#### Environment Variables (Vercel)
Add these in Vercel dashboard:
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_SITE_URL` - Frontend site URL

### 2. Full Stack Deployment (Docker)

#### Prerequisites
- Docker installed
- Docker Compose installed

#### Using Docker Compose
```bash
# Build and run all services
docker-compose up -d

# Stop all services
docker-compose down
```

### 3. Traditional Server Deployment

#### Frontend
```bash
# Build frontend
cd frontend
npm run build

# Serve with PM2
pm2 start npm --name "radiofusion-frontend" -- start
```

#### Backend
```bash
# Start backend server
cd backend
pm2 start server.js --name "radiofusion-backend"
```

## 📁 Deployment Files

```
deploy/
├── docker/
│   ├── Dockerfile.frontend    # Frontend container
│   ├── Dockerfile.backend     # Backend container
│   └── docker-compose.yml     # Multi-service orchestration
├── nginx/
│   └── nginx.conf            # Nginx reverse proxy config
├── scripts/
│   ├── deploy.sh            # Automated deployment script
│   └── rollback.sh          # Rollback script
└── README.md                # This file
```

## 🐳 Docker Configuration

### Docker Compose Example

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ../frontend
      dockerfile: ../deploy/docker/Dockerfile.frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:5000
    depends_on:
      - backend

  backend:
    build:
      context: ../backend
      dockerfile: ../deploy/docker/Dockerfile.backend
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - JWT_SECRET=${JWT_SECRET}

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - frontend
      - backend
```

## 🔒 Security Checklist

- [ ] Environment variables properly configured
- [ ] SSL/TLS certificates installed
- [ ] Database credentials secured
- [ ] API keys stored securely
- [ ] CORS configured correctly
- [ ] Rate limiting enabled
- [ ] Security headers configured

## 📊 Monitoring

### Recommended Tools
- **Uptime Monitoring:** UptimeRobot, Pingdom
- **Error Tracking:** Sentry
- **Analytics:** Google Analytics, Vercel Analytics
- **Performance:** Lighthouse CI

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy Frontend
        run: |
          cd frontend
          npm install
          npm run build
          # Add deployment commands
```

## 📝 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations ready
- [ ] Backup plan in place

### Post-Deployment
- [ ] Verify frontend is accessible
- [ ] Test API endpoints
- [ ] Check error logs
- [ ] Monitor performance metrics

## 🆘 Rollback Procedure

If issues occur:

```bash
# Using deployment script
./scripts/rollback.sh

# Manual rollback (Vercel)
vercel rollback

# Docker rollback
docker-compose down
# Restore previous image/tag
docker-compose up -d
```

## 📞 Support

For deployment issues, contact the DevOps team.

---

**Status:** 🚧 Configuration Templates Ready
