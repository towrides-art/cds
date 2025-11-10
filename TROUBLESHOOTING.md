# Troubleshooting Guide - GoDaddy Deployment Issues

## Common Problems & Solutions

### Problem 1: Website Live Nahi Ho Rahi

**Possible Causes:**
1. DNS settings properly configured nahi hain
2. Files galat location par upload kiye hain
3. Environment variables missing hain
4. Build errors hain

**Solutions:**

#### Check DNS Settings:
```
1. GoDaddy Domain Settings me jayein
2. DNS Management section me jayein
3. Verify karein:
   - A Record: @ → Server IP (VPS case me)
   - CNAME: www → your-domain.com
   - Ya Vercel/Netlify ke instructions follow karein
```

#### Check File Location (Shared Hosting):
```
1. cPanel me File Manager open karein
2. public_html folder me jayein
3. Verify karein ki saare files yahan hain:
   - index.html
   - _next/ folder
   - public/ folder
```

#### Check Environment Variables:
```
1. .env.local file me verify karein:
   - NEXT_PUBLIC_SANITY_PROJECT_ID
   - NEXT_PUBLIC_SANITY_DATASET
   - NEXT_PUBLIC_SANITY_API_VERSION
   - SANITY_REVALIDATE_TOKEN
```

---

### Problem 2: Build Errors

**Error: Module not found**
```bash
# Solution:
npm install
# Agar phir bhi error aaye:
rm -rf node_modules package-lock.json
npm install
```

**Error: Environment variables missing**
```bash
# Solution:
# .env.local file create karein aur variables add karein
# Then rebuild:
npm run build
```

**Error: Sanity connection failed**
```
# Check:
1. Sanity project ID correct hai ya nahi
2. Dataset name correct hai (usually "production")
3. API version correct hai
4. Sanity project me dataset created hai
```

---

### Problem 3: Images Nahin Load Ho Rahi

**Causes:**
1. Next.js Image optimization disabled nahi hai (static export case me)
2. Remote patterns properly configured nahi hain

**Solution for Static Export:**
`next.config.mjs` me update karein:
```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Add this
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};
```

---

### Problem 4: Contact Form Kaam Nahin Kar Raha

**Current Setup:**
Contact form external API use kar raha hai: `https://artbroodshq.com/api/form`

**Issues:**
1. Agar static export use kar rahe hain, form client-side kaam karega (external API hai to)
2. CORS issues ho sakte hain

**Solutions:**
1. **Static Export Case:** Form kaam karega kyunki external API hai, lekin verify karein ki:
   - API endpoint accessible hai
   - CORS properly configured hai
   - Network tab me errors check karein

2. **VPS/Node.js Case:** Sab kuch kaam karna chahiye

---

### Problem 5: Blog Posts Nahin Dikha Rahe

**Causes:**
1. Sanity environment variables missing
2. Sanity dataset empty hai
3. API version mismatch

**Solutions:**
```bash
# 1. Environment variables check karein
echo $NEXT_PUBLIC_SANITY_PROJECT_ID
echo $NEXT_PUBLIC_SANITY_DATASET

# 2. Sanity Studio me verify karein:
# - Content created hai ya nahi
# - Dataset name correct hai

# 3. Browser console me errors check karein
# - Open DevTools (F12)
# - Console tab me errors dekhein
```

---

### Problem 6: Domain Par 404 Error

**Causes:**
1. Wrong file location
2. Missing .htaccess (Apache case me)
3. Wrong index file

**Solutions:**

#### For Apache (Shared Hosting):
1. `.htaccess` file create karein (already provided in project)
2. `index.html` file verify karein
3. File permissions check karein (644 for files, 755 for folders)

#### For Nginx (VPS):
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

---

### Problem 7: SSL Certificate Issues (HTTPS)

**GoDaddy SSL Setup:**
1. GoDaddy cPanel me SSL/TLS section me jayein
2. "Manage SSL" me domain select karein
3. Auto-install ya manual certificate install karein

**Vercel/Netlify:**
- Automatic SSL milta hai

---

### Problem 8: Slow Loading / Performance

**Solutions:**
1. **Enable GZIP Compression:**
   - `.htaccess` me already added hai (Apache)
   - Nginx: `gzip on;` add karein

2. **Image Optimization:**
   - Static export me: `unoptimized: true` (already mentioned)
   - VPS/Vercel: Next.js automatic optimization use karega

3. **CDN Use Karein:**
   - Vercel/Netlify automatic CDN provide karte hain

---

## Step-by-Step Debugging Process

### Step 1: Local Testing
```bash
# 1. Environment setup
cp .env.example .env.local
# Edit .env.local with actual values

# 2. Install dependencies
npm install

# 3. Build
npm run build

# 4. Test locally
npm run start
# Open http://localhost:3000
```

### Step 2: Check Build Output
```bash
# Build successful hai ya nahi check karein
npm run build

# Errors aaye to fix karein
```

### Step 3: Verify Environment Variables
```bash
# Production me environment variables set hain ya nahi
# Check hosting provider dashboard
```

### Step 4: Check DNS Propagation
```
# Use online tools:
- https://dnschecker.org
- https://www.whatsmydns.net

# Enter your domain
# Check if DNS records properly propagated
```

### Step 5: Browser Console Check
```
1. Open website in browser
2. Press F12 (DevTools)
3. Console tab me errors dekhein
4. Network tab me failed requests check karein
```

---

## Recommended Deployment Method

### For GoDaddy Domain:

**Best Option:** Vercel (Free Tier)
1. Vercel par deploy (free, easy)
2. GoDaddy domain connect karein
3. Automatic SSL, CDN, scaling

**Alternative:** Netlify (Free Tier)
- Similar to Vercel
- Also works great with Next.js

**If Must Use GoDaddy Hosting:**
1. GoDaddy VPS with Node.js support
2. PM2 for process management
3. Nginx reverse proxy
4. See `GODADDY_DEPLOYMENT.md` for details

---

## Quick Checklist

Before deploying, verify:

- [ ] Environment variables set hain
- [ ] `npm run build` successful hai
- [ ] Local me test kiya (`npm run start`)
- [ ] DNS records properly configured
- [ ] Files correct location par upload kiye
- [ ] `.htaccess` file present (Apache case me)
- [ ] SSL certificate installed (HTTPS)
- [ ] Browser console me errors check kiye
- [ ] Network requests working

---

## Getting Help

Agar problem persist kare:

1. **Browser Console:** F12 → Console tab → Errors dekhein
2. **Network Tab:** F12 → Network → Failed requests check karein
3. **Server Logs:** PM2 logs (`pm2 logs`) ya hosting logs check karein
4. **DNS Check:** DNS propagation tools use karein

---

## Important Notes

1. **GoDaddy Shared Hosting:** Next.js ko properly support nahi karti. VPS ya external hosting better hai.

2. **Static Export Limitations:**
   - API routes kaam nahi karenge
   - Server-side rendering nahi hoga
   - ISR (Incremental Static Regeneration) nahi hoga

3. **Environment Variables:** Production me `.env.local` kaam nahi karega. Hosting provider ke dashboard me set karein.

4. **Contact Form:** External API use kar raha hai, to static export me bhi kaam karega (client-side).

5. **Sanity CMS:** Client-side fetch ho raha hai, to static export me bhi kaam karega, lekin build time par data fetch hoga.

