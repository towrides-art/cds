# Hiox Hosting पर Deployment Guide

यह guide आपको बताएगी कि अपनी Next.js website को GoDaddy domain और Hiox hosting पर कैसे deploy करें।

## Requirements

- GoDaddy domain
- Hiox web hosting account (with Node.js support)
- Sanity CMS credentials

## Step 1: Environment Variables तैयार करें

पहले `.env.local` file बनाएँ (या Hiox cPanel में environment variables set करें):

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=आपका_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
```

**Sanity credentials कहाँ से मिलेंगे:**
1. [sanity.io](https://sanity.io) पर login करें
2. Your project settings में जाएँ
3. API settings में `Project ID` और `Dataset` मिलेंगे

## Step 2: Local Build Test करें

Deploy से पहले local build check करें:

```bash
# Dependencies install करें
npm install

# Build करें
npm run build

# Locally test करें
npm start
```

अगर build successful है और site `http://localhost:3000` पर चल रहा है, तो अगले step पर जाएँ।

## Step 3: Hiox cPanel में Deployment

### A. Files Upload करें

1. Hiox cPanel में login करें
2. **File Manager** खोलें
3. `public_html` folder में जाएँ
4. सभी project files upload करें:
   - `.next` folder upload न करें (build के बाद regenerate होगा)
   - `node_modules` upload न करें
   - `.git` folder upload न करें

**Upload करने वाले files/folders:**
- `app/`
- `components/`
- `lib/`
- `public/`
- `sanity/`
- `styles/`
- `.env.local` (या environment variables cPanel में set करें)
- `package.json`
- `package-lock.json`
- `next.config.mjs`
- `tailwind.config.js`
- `postcss.config.mjs`
- `jsconfig.json`

### B. Node.js App Setup

1. cPanel में **Node.js Selector** खोजें
2. **Create Application** click करें
3. Settings:
   - **Node Version**: Latest LTS version (18.x या 20.x)
   - **Application Root**: `public_html`
   - **Application URL**: `/` (या `/app` अगर subfolder में चाहिए)
   - **Application Startup File**: `server.js` (अगर आपने deploy script बनाई है)

4. **Start Application** button click करें

### C. Dependencies Install करें

cPanel Terminal या SSH access का use करें:

```bash
cd public_html
npm install --production
```

### D. Build करें

```bash
npm run build
```

### E. PM2 या Supervisor Setup (Optional but Recommended)

Production में app को automatically restart करने के लिए:

```bash
# PM2 install करें
npm install -g pm2

# App start करें
pm2 start npm --name "cdsgroup" -- start

# Auto-restart setup करें
pm2 startup
pm2 save
```

## Step 4: Domain Configuration

### GoDaddy DNS Settings

GoDaddy में जाकर DNS records add करें:

1. **GoDaddy DNS Management** खोलें
2. Add these records:

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | आपका_Hiox_IP_address | 600 |
| A | www | आपका_Hiox_IP_address | 600 |

**Hiox IP address कहाँ से मिलेगा:**
- Hiox cPanel में "Server Information" section में मिलेगा
- या Hiox support से contact करें

### Hiox Domain Setup

1. cPanel में **Domains** खोलें
2. **Addon Domain** या **Subdomain** add करें (अगर जरूरत हो)
3. अपना domain point करें

## Step 5: SSL Certificate Setup

1. cPanel में **SSL/TLS Status** खोलें
2. अपनी domain select करें
3. **Run AutoSSL** या **Let's Encrypt** certificate install करें

## Step 6: Final Testing

1. ब्राउज़र में अपनी domain open करें
2. Website load होनी चाहिए
3. Sanity Studio check करें: `https://आपकीdomain.com/studio`
4. All pages test करें

## Troubleshooting

### Build Errors

अगर build fail हो रहा है:
```bash
# Dependencies clear करके फिर से install करें
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Environment Variables Issues

- सुनिश्चित करें कि सभी `NEXT_PUBLIC_*` variables सही तरह से set हैं
- `.env.local` file root directory में है

### Port/Server Issues

- Hiox के default Node.js port को check करें
- `next.config.mjs` में port configure करें अगर जरूरत हो

### Sanity Studio नहीं खुल रहा

```bash
# Check करें कि sanity config सही है
cd sanity
sanity config check
```

## Alternative: Static Export (अगर Hiox पर Node.js नहीं है)

अगर Hiox पर Node.js support नहीं है, तो static export करें:

### Step 1: next.config.mjs Update करें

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

### Step 2: Build करें

```bash
npm run build
```

### Step 3: Upload करें

`out` folder की सभी files को `public_html` में upload करें।

**Note:** Static export के साथ server-side features काम नहीं करेंगे (जैसे API routes)।

## Support Contacts

- **Hiox Support**: Check cPanel या website
- **GoDaddy Support**: support.godaddy.com
- **Sanity Support**: sanity.io/help

## Important Files Checklist

Deploy से पहले सुनिश्चित करें:

- ✅ `.env.local` में सभी environment variables हैं
- ✅ Sanity credentials सही हैं
- ✅ Local build successful है
- ✅ Domain DNS properly configured है
- ✅ SSL certificate installed है
- ✅ PM2/supervisor running है (अगर setup किया है)

---

**नोट**: यह guide general instructions है। Hiox की specific setup steps उनके documentation या support team से confirm करें।

