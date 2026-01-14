# 🎯 Quick Reference - RadioFusion Global

## 📂 Clean Folder Structure

```
RadioFusion-Global/           # Root directory
│
├── 🔄 .github/              # CI/CD & Automation
│   └── workflows/
│       └── deploy.yml       # GitHub Actions deployment
│
├── 🎨 frontend/             # Next.js Application
│   ├── app/                # App Router (pages, components)
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
│
├── ⚙️ backend/              # API Services
│   ├── .gitkeep            # Placeholder
│   └── README.md           # Setup guide
│
├── 🚀 deploy/               # Deployment Configs
│   ├── docker/             # Dockerfiles
│   │   ├── Dockerfile.frontend
│   │   └── Dockerfile.backend
│   ├── nginx.conf          # Nginx configuration
│   └── README.md           # Deployment guide
│
├── 🤖 scripts/              # Automation Scripts
│   ├── start.ps1/.sh       # Start dev servers
│   ├── build.ps1/.sh       # Build project
│   └── README.md           # Scripts documentation
│
├── 📚 docs/                 # All Documentation
│   ├── ARCHITECTURE.md     # System design
│   ├── DEVELOPMENT.md      # Dev guide
│   ├── PROJECT_STRUCTURE.md # Structure details
│   └── SETUP_CHECKLIST.md  # Task tracking
│
├── 🎨 assets/               # Shared Resources
│   └── logo.webp           # Company logo
│
├── 📄 .gitignore            # Git ignore rules
├── 🐳 docker-compose.yml    # Container orchestration
└── 📖 README.md             # Main documentation
```

## ⚡ Quick Commands

### Start Development
```bash
# Windows
.\scripts\start.ps1

# Linux/Mac
./scripts/start.sh

# Manual
cd frontend && npm run dev
```

### Build Project
```bash
# Windows
.\scripts\build.ps1

# Linux/Mac
./scripts/build.sh
```

### Docker
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

## 📍 Where to Find Things

| What | Where |
|------|-------|
| Main docs | `README.md` |
| Architecture | `docs/ARCHITECTURE.md` |
| Dev guide | `docs/DEVELOPMENT.md` |
| Frontend code | `frontend/app/` |
| Backend code | `backend/src/` (when ready) |
| Deployment | `deploy/` |
| Automation | `scripts/` |
| CI/CD | `.github/workflows/` |
| Assets | `assets/` |

## 🎯 Key Features

✅ **Clean Root** - Only 3 files in root  
✅ **Organized Docs** - All docs in `/docs`  
✅ **Automation** - Scripts for common tasks  
✅ **CI/CD Ready** - GitHub Actions workflow  
✅ **Docker Ready** - Full containerization  
✅ **Cross-Platform** - Windows & Linux scripts  

## 📝 File Count by Directory

- **Root:** 3 files (.gitignore, docker-compose.yml, README.md)
- **Docs:** 4 files (all documentation)
- **Scripts:** 5 files (automation)
- **Deploy:** 3 files (deployment configs)
- **Frontend:** Full Next.js app
- **Backend:** Ready for development

---

**Total:** Clean, professional, and production-ready! 🚀
