# Static Export Guide (Node.js के बिना)

अगर आपकी Hiox hosting पर Node.js support नहीं है, तो आप Next.js site को static export के रूप में deploy कर सकते हैं।

## ⚠️ Limitations

Static export के साथ ये features काम **नहीं** करेंगे:
- Server-side rendering (SSR)
- API routes (`app/api/` folder)
- Server-side data fetching
- Revalidation (on-demand या time-based)
- Sanity Studio live queries (लेकिन static content काम करेगा)

## Setup Process

### Step 1: next.config.mjs Update करें

पहले `next.config.mjs` file को update करें:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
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

export default nextConfig;
```

### Step 2: Environment Variables Setup

`.env.local` में Sanity credentials add करें:
```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
```

### Step 3: Build करें

```bash
npm run build
```

यह command `out` folder बनाएगी जिसमें सारी static files होंगी।

### Step 4: Check करें कि Build Successful है

```bash
# out folder में generate हुए files देखें
ls out

# Local preview (optional)
npx serve out
```

अब ब्राउज़र में `http://localhost:3000` open करें।

### Step 5: Hiox में Upload करें

1. Hiox cPanel में **File Manager** खोलें
2. `public_html` folder में जाएँ
3. पहले से मौजूद files को backup करें (अगर कोई हैं)
4. `.htaccess` file बनाएँ (नीचे देखें)
5. `out` folder की **सभी files और folders** को `public_html` में upload करें

### Step 6: .htaccess Configuration

`public_html` में `.htaccess` file बनाएँ:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Redirect www to non-www (optional)
  RewriteCond %{HTTP_HOST} ^www\.(.*)$ [NC]
  RewriteRule ^(.*)$ https://%1/$1 [R=301,L]
  
  # Force HTTPS (optional)
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  
  # Handle client-side routing
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Security headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css
  AddOutputFilterByType DEFLATE application/javascript application/json
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Prevent directory listing
Options -Indexes

# Protect sensitive files
<FilesMatch "\.(env|log|md)$">
  Order Allow,Deny
  Deny from all
</FilesMatch>
```

### Step 7: Domain Configuration

GoDaddy DNS में A records add करें:
- Type: **A**
- Name: **@** (root domain के लिए)
- Value: **आपका Hiox IP address**
- TTL: 600

- Type: **A**
- Name: **www**
- Value: **आपका Hiox IP address**
- TTL: 600

### Step 8: SSL Setup

Hiox cPanel में:
1. **SSL/TLS Status** section खोलें
2. Let's Encrypt या AutoSSL use करें
3. Certificate install करें

### Step 9: Test करें

1. Browser में अपनी domain open करें
2. सभी pages test करें
3. Image loading check करें
4. Navigation test करें

## Important Notes

### 🔄 Content Updates

Static site होने की वजह से, जब भी content update करना हो:
1. Locally `npm run build` करें
2. नई `out` folder की files को Hiox में upload करें

### 📝 Sanity Studio

Sanity Studio को हमेशा separate deploy करना होगा या local में use करना होगा क्योंकि वह server-side features need करता है।

### 🖼️ Image Optimization

`next.config.mjs` में `images: { unoptimized: true }` set किया है, इसलिए images Sanity CDN से directly load होंगी (optimized होकर)।

### ⚡ Performance

Static sites बहुत fast होते हैं क्योंकि सारी files pre-generated होती हैं। CDN के साथ और भी better performance मिलेगी।

## Quick Deploy Script (Optional)

Automation के लिए `deploy.sh` बनाएँ:

```bash
#!/bin/bash

# Build
npm run build

# Upload to Hiox (RSYNC के साथ, अगर SSH access है)
rsync -avz --delete out/ user@your-hiox-server:/home/user/public_html/

echo "Deployment complete!"
```

## Troubleshooting

### 404 Errors on Refresh

यह `.htaccess` के RewriteRule से fix होगा। सुनिश्चित करें कि `.htaccess` properly uploaded है।

### Images नहीं लोड हो रही

Check करें कि `images.unoptimized: true` है और Sanity CDN URLs सही हैं।

### Build Errors

```bash
# Clean install
rm -rf node_modules out
npm install
npm run build
```

### Domain Not Loading

- DNS propagation check करें (24-48 घंटे लग सकते हैं)
- GoDaddy और Hiox दोनों में settings double-check करें

## Resources

- [Next.js Static Export Docs](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Hiox Documentation](https://hiox.com)
- [GoDaddy DNS Help](https://www.godaddy.com/help)

