# 🎯 Get Started - Quick Setup Guide

इस guide से local development शुरू करें और सब कुछ ठीक से चलाएँ।

## ⚡ First Time Setup

### Step 1: Navigate to Project Folder

```bash
# Terminal/PowerShell में correct folder में जाएँ
cd cdsgroup-main\cdsgroup-main
```

### Step 2: Install Dependencies

```bash
npm install
```

यह कुछ मिनट लेगा और सभी packages install करेगा।

### Step 3: Sanity Credentials तैयार करें

पहले Sanity पर project बनाना होगा:

1. https://sanity.io पर जाएँ
2. Sign up या Login करें
3. "Create new project" click करें
4. Project details fill करें
5. Project settings में जाकर:
   - **Project ID** copy करें
   - **Dataset** name note करें (usually 'production')

### Step 4: Environment Variables Setup

Project root में `.env.local` file बनाएँ:

**Windows (PowerShell में):**
```powershell
# File बनाने के लिए
New-Item -Path .env.local -ItemType File -Force

# Content add करने के लिए (Notepad में edit करें)
notepad .env.local
```

**Mac/Linux में:**
```bash
# File बनाएँ और edit करें
nano .env.local
```

**`.env.local` में ये content paste करें:**

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
```

**Important:** `your_project_id_here` की जगह अपनी actual Sanity project ID डालें!

### Step 5: Test Development Server

```bash
npm run dev
```

अब browser में ये URLs open करें:
- Website: http://localhost:3000
- Sanity Studio: http://localhost:3000/studio

अगर सब कुछ काम कर रहा है, तो ✅ सफल!

### Step 6: Build Test करें

Development server को stop करें (Ctrl+C) और production build test करें:

```bash
npm run build
```

यह successful होना चाहिए अगर सभी environment variables सही हैं।

## 🔥 Common Issues & Solutions

### Issue 1: "next is not recognized"

**Solution:**
```bash
npm install
```

### Issue 2: "Could not find package.json"

**Solution:**
```bash
# सही folder में हैं कि नहीं check करें
cd cdsgroup-main\cdsgroup-main

# Confirm करने के लिए
dir package.json
```

### Issue 3: "Configuration must contain projectId"

**Solution:**
- `.env.local` file बनाएँ (ऊपर Step 4 देखें)
- Sanity credentials properly add करें
- File name exactly `.env.local` होना चाहिए (not `.env` या `.env.example`)

### Issue 4: Build Fails

**Solution:**
```bash
# Clean install करें
rm -rf node_modules package-lock.json
npm install

# फिर से build करें
npm run build
```

**Windows PowerShell में:**
```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
npm run build
```

### Issue 5: Port 3000 Already in Use

**Solution:**
```bash
# Different port use करें
npm run dev -- -p 3001
```

### Issue 6: Sanity Studio नहीं खुल रहा

**Check करें:**
1. Environment variables सही हैं
2. Sanity project active है
3. Browser console में कोई errors नहीं हैं

## 📋 Quick Commands Reference

```bash
# Development
npm run dev              # Development server start

# Build & Production
npm run build           # Production build
npm start               # Production server start

# Utilities
npm run lint            # Code linting
npm install             # Dependencies install
npm update              # Dependencies update
```

## 🎨 Project Structure Quick Reference

```
cdsgroup-main/
├── app/                 # Main application (Next.js App Router)
│   ├── (main)/         # Main pages
│   │   ├── page.js     # Homepage
│   │   └── blog/       # Blog pages
│   ├── studio/         # Sanity Studio
│   └── api/            # API routes
├── components/          # React components
├── lib/                 # Utilities & helpers
├── sanity/              # Sanity CMS config
├── public/              # Static assets
├── styles/              # Global styles
├── package.json         # Dependencies
├── .env.local          # Environment variables (you need to create this)
└── next.config.mjs     # Next.js config
```

## ✅ Success Checklist

Setup सफल है अगर:
- [x] `npm install` without errors
- [x] `.env.local` file exists और credentials सही हैं
- [x] `npm run dev` runs successfully
- [x] http://localhost:3000 loads हो रहा है
- [x] http://localhost:3000/studio loads हो रहा है
- [x] `npm run build` successful है

## 🚀 Next Steps

अब आप ready हैं deployment के लिए:

1. **Hiox Deployment:** [DEPLOYMENT.md](./DEPLOYMENT.md) देखें
2. **Static Export:** [STATIC_EXPORT_GUIDE.md](./STATIC_EXPORT_GUIDE.md) देखें
3. **Vercel Deployment:** [HOSTING_COMPARISON.md](./HOSTING_COMPARISON.md) देखें
4. **Complete Checklist:** [QUICK_START.md](./QUICK_START.md) देखें

## 🆘 Still Stuck?

**Check करें:**
- [ENV_SETUP.md](./ENV_SETUP.md) - Environment variables detailed help
- [README.md](./README.md) - Project overview और troubleshooting
- **Browser Console** - errors वहाँ दिखेंगी

**Support:**
- Sanity Docs: https://www.sanity.io/docs
- Next.js Docs: https://nextjs.org/docs
- Create an issue on GitHub

---

**Happy Coding! 🎉**

