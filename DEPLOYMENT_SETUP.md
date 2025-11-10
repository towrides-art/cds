# Deployment Setup Guide

## Environment Variables Required

Aapko ye environment variables set karne honge:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
SANITY_REVALIDATE_TOKEN=your_secret_token
```

## Quick Deployment Steps

### 1. Environment Variables Setup

Project root me `.env.local` file create karein aur ye variables add karein.

### 2. Dependencies Install

```bash
npm install
```

### 3. Build Production Version

```bash
npm run build
```

### 4. Test Locally

```bash
npm run start
```

Agar local me sab kaam kar raha hai, to production me bhi kaam karega.

## GoDaddy Specific Issues

GoDaddy shared hosting typically doesn't support Next.js because:
- Node.js runtime required
- Server-side rendering needs
- API routes need Node.js

**Solutions:**
1. Use GoDaddy VPS (if Node.js support available)
2. Deploy to Vercel/Netlify and connect GoDaddy domain
3. Use static export (loses SSR features)

See `GODADDY_DEPLOYMENT.md` for detailed instructions.

