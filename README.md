# RadioFusion Global

> A modern, full-stack web application for RadioFusion - providing telecom solutions, automation services, and professional training courses.

## 🚀 Project Structure

```
RadioFusion-Global/
├── .github/              # CI/CD workflows (GitHub Actions)
│   └── workflows/
│       └── deploy.yml
├── frontend/             # Next.js 16 frontend application
├── backend/              # Backend API services
├── deploy/               # Deployment configurations
│   ├── docker/          # Docker configurations
│   └── nginx.conf       # Nginx reverse proxy config
├── scripts/              # Automation scripts (build, start, etc.)
├── docs/                 # Project documentation
├── assets/               # Shared assets (logos, images, etc.)
├── .gitignore            # Git ignore rules
├── docker-compose.yml    # Multi-container orchestration
└── README.md             # Project overview (this file)
```

## 📋 Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn package manager
- Git for version control

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 16.1.1 (App Router)
- **UI:** React 19.2.3
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript 5.9
- **Icons:** Lucide React

### Backend
- Coming soon...

## 🚀 Quick Start

### Option 1: Using Automation Scripts (Recommended)

**Windows:**
```powershell
# Start development servers
.\scripts\start.ps1

# Build entire project
.\scripts\build.ps1
```

**Linux/Mac:**
```bash
# Make scripts executable (first time only)
chmod +x scripts/*.sh

# Start development servers
./scripts/start.sh

# Build entire project
./scripts/build.sh
```

### Option 2: Manual Setup

**Frontend Development:**
```bash
cd frontend
npm install
npm run dev
# Visit http://localhost:3000
```

**Backend Development:**
```bash
cd backend
# Setup instructions in backend/README.md
```

### Option 3: Using Docker

```bash
# Start all services with Docker Compose
docker-compose up -d

# Stop all services
docker-compose down
```

## 📁 Frontend Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── components/        # Reusable React components
│   │   ├── Nav.tsx       # Navigation component
│   │   └── Footer.tsx    # Footer component
│   ├── about/            # About page
│   ├── services/         # Services pages
│   ├── courses/          # Courses page
│   ├── contact/          # Contact page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── public/               # Static assets
│   └── assets/           # Images and media
├── package.json          # Dependencies
├── next.config.ts        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## 🌟 Features

- ✅ Modern Next.js 16 with App Router
- ✅ Server-side rendering (SSR)
- ✅ Responsive design with Tailwind CSS
- ✅ TypeScript for type safety
- ✅ Optimized images and fonts
- ✅ SEO-friendly meta tags
- 🔄 Backend API (Coming soon)
- 🔄 Database integration (Coming soon)
- 🔄 Authentication (Coming soon)

## 📝 Available Scripts

CompRoot Level (Automation)
- **`scripts/start.ps1`** / **`scripts/start.sh`** - Start all dev servers
- **`scripts/build.ps1`** / **`scripts/build.sh`** - Build entire project
- **`docker-compose up`** - Start all services in containers

### Frontend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production bundle
- `npm start` - Start production server
- `npm run lint` - Run ESLint for code quality

### CI/CD
- GitHub Actions workflow in `.github/workflows/deploy.yml`
- Automatic deployment on push to main branch** - Completed tasks and statu Run ESLint for code quality

## 🚢 Deployment

Deployment configurations and scripts are located in the `/deploy` directory.

### Deployment Options
- Vercel (Recommended for frontend)
- Docker containers
- Custom server deployment

See `/deploy/README.md` for detailed deployment instructions.

## 📚 Documentation

Additional documentation is available in the `/docs` directory:
- Architecture overview
- API documentation
- Development guidelines
- Deployment guides

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential.

## 👥 Team

RadioFusion Global Development Team

## 📞 Contact

For questions or support, please contact the development team.

---

**Built with ❤️ by RadioFusion Global**
