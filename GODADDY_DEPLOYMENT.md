# GoDaddy Domain Par Website Deploy Karne Ka Guide

## Important Notes

⚠️ **GoDaddy Shared Hosting Next.js ko directly support nahi karti.** Aapko kuch options hain:

### Option 1: GoDaddy VPS (Recommended) 
Agar aapke paas GoDaddy VPS hai jisme Node.js support hai.

### Option 2: Static Export (Limited Functionality)
Agar aapko static site chahiye, lekin isme SSR features kaam nahi karenge.

### Option 3: Alternative Hosting (Recommended)
Vercel, Netlify, ya Hostinger (aapki preference ke according) par deploy karein aur phir GoDaddy domain connect karein.

---

## Option 1: GoDaddy VPS Par Deploy (Agar Node.js Support Hai)

### Step 1: Environment Variables Setup

1. `.env.example` file ko `.env.local` naam se copy karein
2. Apne Sanity credentials add karein:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=apna_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
SANITY_REVALIDATE_TOKEN=apna_secret_token
```

### Step 2: Build Production Version

```bash
npm install
npm run build
```

### Step 3: Server Setup

1. GoDaddy VPS par SSH se connect karein
2. Node.js install karein (agar nahi hai):
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. PM2 install karein (process manager):
   ```bash
   npm install -g pm2
   ```

4. Apne project files upload karein (FTP ya Git se)

### Step 4: Production Server Start

```bash
cd /path/to/your/project
npm install --production
npm run build
pm2 start npm --name "cdsgroup" -- start
pm2 save
pm2 startup
```

### Step 5: Nginx Reverse Proxy Setup (Agar aapke paas Nginx hai)

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 6: Domain Configuration

1. GoDaddy Domain Settings me jayein
2. DNS Records me A record ya CNAME add karein
3. VPS ka IP address add karein

---

## Option 2: Static Export (Limited)

⚠️ **Warning:** Isme API routes aur SSR features kaam nahi karenge. Sirf static pages kaam karenge.

### Step 1: Next.js Config Update

`next.config.mjs` me ye add karein:

```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    // ... existing config
  },
  // ... rest of config
};
```

### Step 2: Build Static Site

```bash
npm run build
```

Ye `out/` folder me static files generate karega.

### Step 3: Upload to GoDaddy

1. GoDaddy cPanel me jayein
2. File Manager me public_html folder me jayein
3. `out/` folder ki saari files upload karein
4. `.htaccess` file create karein (agar Apache hai):

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

---

## Option 3: Vercel/Netlify Par Deploy + GoDaddy Domain (BEST OPTION)

### Vercel Par Deploy:

1. GitHub par project push karein
2. Vercel.com par account banaein
3. "New Project" se GitHub repo connect karein
4. Environment variables add karein:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `NEXT_PUBLIC_SANITY_API_VERSION`
   - `SANITY_REVALIDATE_TOKEN`
5. Deploy karein

### GoDaddy Domain Connect:

1. Vercel dashboard me "Settings" > "Domains" me jayein
2. Apna domain add karein
3. DNS records add karne ke instructions follow karein
4. GoDaddy DNS me records update karein:
   - A Record: `@` → Vercel ka IP
   - CNAME: `www` → `cname.vercel-dns.com`

---

## Common Problems & Solutions

### Problem 1: Build Errors
**Solution:** Check karein ki saare environment variables properly set hain.

### Problem 2: Domain Not Working
**Solution:** 
- DNS propagation check karein (24-48 hours lag sakte hain)
- GoDaddy DNS settings me correct records add karein

### Problem 3: API Routes Not Working
**Solution:** Agar static export use kar rahe hain, to API routes kaam nahi karenge. VPS ya Vercel use karein.

### Problem 4: Images Not Loading
**Solution:** `next.config.mjs` me images configuration check karein.

### Problem 5: Sanity Data Not Showing
**Solution:** 
- Environment variables check karein
- Sanity project ID aur dataset correct hain ya nahi
- Browser console me errors check karein

---

## Testing Checklist

- [ ] Environment variables properly set hain
- [ ] Build successful hai (`npm run build`)
- [ ] Local me test kiya (`npm run start`)
- [ ] Domain DNS properly configured hai
- [ ] SSL certificate installed hai (HTTPS)
- [ ] Sanity CMS data load ho raha hai
- [ ] Images properly load ho rahi hain
- [ ] Contact form working hai (agar hai)

---

## Support

Agar koi problem aaye to:
1. Browser console me errors check karein
2. Server logs check karein (PM2: `pm2 logs`)
3. DNS propagation check karein
4. Environment variables verify karein

---

## Recommended Approach

**Best Option:** Vercel ya Netlify par deploy karein (free tier available) aur GoDaddy domain connect karein. Ye sabse easy aur reliable hai.

