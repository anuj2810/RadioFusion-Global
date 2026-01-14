# Development Guide - RadioFusion Global

## 🚀 Getting Started

### Prerequisites Installation

1. **Node.js & npm**
   ```bash
   # Download from https://nodejs.org/ (LTS version recommended)
   node --version  # Should be 18.x or higher
   npm --version   # Should be 9.x or higher
   ```

2. **Git**
   ```bash
   # Download from https://git-scm.com/
   git --version
   ```

3. **VS Code (Recommended)**
   - Download from https://code.visualstudio.com/

## 📋 Project Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd RadioFusion-Global
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit http://localhost:3000

### 3. Backend Setup (When Ready)

```bash
cd backend
# Follow backend/README.md instructions
```

## 🛠️ Development Workflow

### Daily Development

```bash
# Pull latest changes
git pull origin main

# Create feature branch
git checkout -b feature/your-feature-name

# Start development server
cd frontend
npm run dev

# Make changes, test, commit
git add .
git commit -m "feat: description of changes"

# Push to repository
git push origin feature/your-feature-name

# Create Pull Request on GitHub
```

### Git Commit Convention

Follow conventional commits:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting)
- `refactor:` - Code refactoring
- `test:` - Test additions/changes
- `chore:` - Build process or auxiliary tool changes

**Examples:**
```bash
git commit -m "feat: add contact form validation"
git commit -m "fix: resolve navigation menu bug on mobile"
git commit -m "docs: update API documentation"
```

## 📁 Folder Responsibilities

### `/frontend`
- All UI/UX code
- React components
- Next.js pages and routing
- Styling (Tailwind CSS)
- Frontend assets

**Main Files:**
- `app/page.tsx` - Home page
- `app/layout.tsx` - Root layout
- `app/components/` - Reusable components

### `/backend`
- API endpoints
- Business logic
- Database operations
- Authentication
- Server configuration

### `/deploy`
- Deployment scripts
- Docker configurations
- CI/CD pipelines
- Environment configs

### `/docs`
- Technical documentation
- Architecture diagrams
- API specifications
- Development guides

### `/assets`
- Shared assets
- Company logos
- Brand materials
- Design resources

## 🎨 Code Style Guide

### TypeScript/JavaScript

```typescript
// ✅ Good
const handleSubmit = async (data: FormData) => {
  try {
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  } catch (error) {
    console.error('Error:', error);
  }
};

// ❌ Bad
function handle(d) {
  fetch('/api/submit', {method: 'POST', body: JSON.stringify(d)})
}
```

### React Components

```tsx
// ✅ Good - Functional component with TypeScript
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ 
  onClick, 
  children, 
  variant = 'primary' 
}) => {
  return (
    <button
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  );
};

export default Button;
```

### CSS/Tailwind

```tsx
// ✅ Good - Organized classes
<div className="
  flex items-center justify-between
  px-4 py-2
  bg-white rounded-lg shadow-md
  hover:shadow-lg transition-shadow
">
  Content
</div>

// ❌ Bad - Unorganized
<div className="flex bg-white px-4 items-center hover:shadow-lg py-2 rounded-lg justify-between shadow-md transition-shadow">
```

## 🧪 Testing

### Frontend Testing

```bash
cd frontend

# Run tests (when implemented)
npm test

# Run tests in watch mode
npm test -- --watch

# Check test coverage
npm test -- --coverage
```

## 🐛 Debugging

### Frontend Debugging

1. **Browser DevTools**
   - Press F12 in browser
   - Use Console, Network, and React DevTools tabs

2. **VS Code Debugging**
   - Set breakpoints in code
   - Press F5 to start debugging
   - Inspect variables and call stack

### Common Issues

**Issue: Port already in use**
```bash
# Kill process on port 3000 (Windows)
taskkill /F /IM node.exe

# Or use different port
PORT=3001 npm run dev
```

**Issue: Module not found**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Issue: Next.js cache issues**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

## 📦 Adding New Features

### Adding a New Page

```bash
# Create new page file
touch frontend/app/new-page/page.tsx
```

```tsx
// frontend/app/new-page/page.tsx
export default function NewPage() {
  return (
    <div>
      <h1>New Page</h1>
    </div>
  );
}
```

### Adding a New Component

```bash
# Create new component
touch frontend/app/components/NewComponent.tsx
```

```tsx
// frontend/app/components/NewComponent.tsx
interface NewComponentProps {
  title: string;
}

const NewComponent: React.FC<NewComponentProps> = ({ title }) => {
  return <div>{title}</div>;
};

export default NewComponent;
```

### Adding an API Route

```bash
# Create API route
touch frontend/app/api/route.ts
```

```tsx
// frontend/app/api/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello from API' });
}

export async function POST(request: Request) {
  const data = await request.json();
  return NextResponse.json({ received: data });
}
```

## 🔒 Environment Variables

### Frontend (.env.local)

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=RadioFusion Global

# Analytics (if needed)
NEXT_PUBLIC_GA_ID=your_ga_id
```

**Important:** Never commit `.env` files to Git!

## 📚 Resources

### Official Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

### Learning Resources
- [Next.js Learn Course](https://nextjs.org/learn)
- [React Tutorial](https://react.dev/learn)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs/utility-first)

## 🆘 Getting Help

1. **Check documentation** in `/docs` folder
2. **Search existing issues** on GitHub
3. **Ask team members** in Slack/Teams
4. **Create new issue** with detailed description

## ✅ Pre-Commit Checklist

- [ ] Code follows style guide
- [ ] No console.log in production code
- [ ] All TypeScript errors resolved
- [ ] Components are properly typed
- [ ] Changes tested locally
- [ ] Commit message follows convention
- [ ] No sensitive data in code

---

**Happy Coding! 🚀**
