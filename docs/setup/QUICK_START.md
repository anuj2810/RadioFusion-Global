# 🚀 Quick Start Guide - RadioFusion Global Next.js

## Current Status: ✅ **RUNNING & TESTED**

---

## 📍 Your Project Location
```
E:\002_Git Repos\RadioFusion-Global\radiofusion-nextjs\
```

---

## ⚡ Quick Commands

### Start Development Server
```bash
cd "e:\002_Git Repos\RadioFusion-Global\radiofusion-nextjs"
npm run dev
```
**Access:** http://localhost:3000

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm run start
```

### Lint Code
```bash
npm run lint
```

---

## 🌐 All Your Pages

| Page | URL | Status | Type |
|------|-----|--------|------|
| Home | http://localhost:3000 | ✅ Working | Server |
| About | http://localhost:3000/about | ✅ Working | Server |
| Services | http://localhost:3000/services | ✅ Working | Server |
| Telecom | http://localhost:3000/services/telecom | ✅ Working | SSG |
| Automation | http://localhost:3000/services/automation | ✅ Working | SSG |
| Education | http://localhost:3000/services/education | ✅ Working | SSG |
| Courses | http://localhost:3000/courses | ✅ Working | Client |
| Contact | http://localhost:3000/contact | ✅ Working | Client |

---

## 📁 File Structure

```
radiofusion-nextjs/
├── app/
│   ├── layout.js                 # Main layout (Nav + Footer)
│   ├── page.js                   # Home page
│   ├── globals.css               # Global styles
│   │
│   ├── components/
│   │   ├── Nav.jsx               # Navigation component
│   │   └── Footer.jsx            # Footer component
│   │
│   ├── about/page.js             # About Us page
│   │
│   ├── services/
│   │   ├── page.js               # Services listing
│   │   └── [serviceId]/page.js  # Dynamic service pages
│   │
│   ├── courses/page.js           # Courses page (with form)
│   └── contact/page.js           # Contact page (with form)
│
├── public/
│   └── assets/images/            # All your images (48 files)
│
├── .env.local                    # Environment variables
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.mjs            # PostCSS config
├── next.config.mjs               # Next.js config
├── package.json                  # Dependencies
│
└── Documentation/
    ├── MIGRATION_SUMMARY.md      # Complete migration guide
    ├── TESTING_REPORT.md         # Test results
    └── PROJECT_STATUS.md         # Current status
```

---

## 🎨 Your Brand Colors

```javascript
Primary:    #0A1F44  (Deep Navy Blue)
Secondary:  #262626  (Warm Charcoal)
Accent:     #0ea5e9  (Muted Sky Blue)
Background: #fafafa  (Soft Off-white)
```

**Usage in code:**
```jsx
className="bg-primary-600 text-white"
className="text-accent-500"
className="bg-secondary-900"
```

---

## 🔧 Key Technologies

- **Framework:** Next.js 16.1.1
- **React:** 19.2.3
- **Styling:** Tailwind CSS v4
- **Images:** Next.js Image (optimized)
- **Routing:** App Router (file-based)
- **Font:** Inter (Google Fonts)

---

## 📝 Common Tasks

### Add a New Page
1. Create `app/newpage/page.js`
2. Export a component
3. Add metadata
4. Access at `/newpage`

### Add a New Component
1. Create in `app/components/YourComponent.jsx`
2. Add `'use client'` if interactive
3. Import where needed

### Edit Navigation
- File: `app/components/Nav.jsx`
- Add links in the navigation array

### Edit Footer
- File: `app/components/Footer.jsx`
- Update links or content

### Change Colors
- File: `tailwind.config.js`
- Update color values

---

## 🖼️ Images

**Location:** `/public/assets/images/`

**Usage:**
```jsx
import Image from 'next/image';

<Image
  src="/assets/images/home/banner.webp"
  alt="Description"
  fill
  className="object-cover"
/>
```

---

## 🔐 Environment Variables

**File:** `.env.local`

```env
NEXT_PUBLIC_SITE_URL=https://radiofusionglobal.com
NEXT_PUBLIC_SITE_NAME=RadioFusion Global
NEXT_PUBLIC_CONTACT_EMAIL=info@radiofusionglobal.com
NEXT_PUBLIC_CONTACT_PHONE=+91 9258090909
```

**Usage in code:**
```javascript
process.env.NEXT_PUBLIC_SITE_URL
```

---

## 🚀 Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Option 3: Manual
1. Run `npm run build`
2. Upload `.next/` folder to server
3. Run `npm start`

---

## ✅ Testing Checklist

Before deploying, verify:
- [ ] `npm run build` succeeds
- [ ] All pages load without errors
- [ ] Forms work correctly
- [ ] Images display properly
- [ ] Navigation works (desktop + mobile)
- [ ] Mobile responsive
- [ ] Contact info correct in `.env.local`

---

## 🐛 Troubleshooting

### Server won't start
```bash
rm -rf .next node_modules
npm install
npm run dev
```

### Images not loading
- Check file exists in `/public/assets/images/`
- Verify path starts with `/` (not `./`)
- Check file extension matches (.webp, .jpg, .png)

### Styles not working
```bash
npm run build
# Check for CSS errors in output
```

### Port 3000 in use
```bash
# Kill process on port 3000
npx kill-port 3000
# Then restart
npm run dev
```

---

## 📚 Documentation

- **Migration Guide:** `MIGRATION_SUMMARY.md`
- **Test Results:** `TESTING_REPORT.md`
- **Project Status:** `PROJECT_STATUS.md`
- **This Guide:** `QUICK_START.md`

---

## 🎯 What's Different from Vite?

| Feature | Old (Vite) | New (Next.js) |
|---------|-----------|---------------|
| Routing | React Router | File-based |
| Links | `<Link to="">` | `<Link href="">` |
| Images | `<img>` | `<Image>` |
| Meta tags | Helmet | metadata export |
| Env vars | `VITE_*` | `NEXT_PUBLIC_*` |
| Dev server | `npm run dev` (Vite) | `npm run dev` (Next) |
| Build | `npm run build` (Vite) | `npm run build` (Next) |

---

## 💡 Tips

1. **Server vs Client Components**
   - Use server components by default
   - Add `'use client'` only when needed (forms, hooks, events)

2. **Images**
   - Always use Next.js `<Image>` component
   - Put images in `/public/` directory
   - Use relative paths from `/public/`

3. **Styling**
   - Tailwind classes work as before
   - Custom colors in `tailwind.config.js`
   - Global styles in `app/globals.css`

4. **Routes**
   - Create folders in `/app` directory
   - Each folder needs `page.js`
   - Dynamic routes use `[param]` syntax

---

## 🎉 You're All Set!

**Your Next.js site is fully migrated, tested, and running!**

**Start developing:** `npm run dev`
**Access site:** http://localhost:3000

---

**Need help?** Check the documentation files or Next.js docs at https://nextjs.org
