# Quick Start Guide - GoDaddy Deployment

## 🎯 Fastest Way to Deploy

### Option A: Vercel (Recommended - 5 Minutes)

1. **GitHub par push karein:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Vercel setup:**
   - https://vercel.com par account banaein
   - "New Project" click karein
   - GitHub repo select karein
   - Environment variables add karein:
     ```
     NEXT_PUBLIC_SANITY_PROJECT_ID=your_id
     NEXT_PUBLIC_SANITY_DATASET=production
     NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
     SANITY_REVALIDATE_TOKEN=your_token
     ```
   - Deploy click karein

3. **GoDaddy Domain Connect:**
   - Vercel Dashboard → Settings → Domains
   - Domain add karein
   - DNS records GoDaddy me add karein (Vercel instructions follow karein)

**Done! Website live ho jayega.**

---

### Option B: GoDaddy VPS (Advanced)

1. **Environment Setup:**
   ```bash
   # .env.local file create karein
   nano .env.local
   # Variables add karein
   ```

2. **Deploy:**
   ```bash
   bash deploy.sh
   # Ya manually:
   npm install
   npm run build
   pm2 start npm --name "cdsgroup" -- start
   ```

3. **Nginx Setup:**
   - Reverse proxy configure karein
   - Domain point karein

---

### Option C: Static Export (Limited Features)

⚠️ **Warning:** API routes aur SSR kaam nahi karenge.

1. **next.config.mjs update:**
   ```javascript
   output: 'export',
   images: { unoptimized: true }
   ```

2. **Build:**
   ```bash
   npm run build
   ```

3. **Upload:**
   - `out/` folder ki files upload karein
   - GoDaddy cPanel → public_html

---

## 🔧 Required Environment Variables

Create `.env.local` file:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
SANITY_REVALIDATE_TOKEN=your_secret_token
```

---

## ✅ Pre-Deployment Checklist

- [ ] `.env.local` file me saare variables set hain
- [ ] `npm run build` successful hai
- [ ] Local me test kiya (`npm run start`)
- [ ] Sanity CMS me content hai
- [ ] Domain DNS properly configured hai

---

## 🐛 Common Issues

### Build Fails
→ Environment variables check karein

### Website Not Loading
→ DNS propagation wait karein (24-48 hours)

### Images Not Showing
→ Static export case me `unoptimized: true` add karein

### Blog Posts Missing
→ Sanity environment variables verify karein

---

## 📚 Detailed Guides

- **Complete Guide:** `GODADDY_DEPLOYMENT.md`
- **Troubleshooting:** `TROUBLESHOOTING.md`
- **Setup:** `DEPLOYMENT_SETUP.md`

---

## 💡 Recommendation

**Best Option:** Vercel use karein (free, easy, reliable)

1. Next.js optimized hai
2. Automatic SSL
3. CDN included
4. Easy domain connection
5. Free tier available

---

## 🆘 Need Help?

1. Check `TROUBLESHOOTING.md` for detailed solutions
2. Browser console me errors check karein (F12)
3. Server logs check karein
4. DNS propagation verify karein

