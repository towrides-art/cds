# Environment Variables Verification Guide

## 🔍 Current Status

### Required Environment Variables:

1. ✅ `NEXT_PUBLIC_SANITY_PROJECT_ID` - Sanity project ID
   - Used in: `lib/sanity.js`, `sanity/env.js`, `sanity.cli.js`
   - Status: **REQUIRED**

2. ✅ `NEXT_PUBLIC_SANITY_DATASET` - Sanity dataset name (usually "production")
   - Used in: `lib/sanity.js`, `sanity/env.js`, `sanity.cli.js`
   - Status: **REQUIRED**

3. ✅ `NEXT_PUBLIC_SANITY_API_VERSION` - Sanity API version
   - Used in: `lib/sanity.js`, `sanity/env.js`
   - Default: `"2024-12-02"` or `"2024-12-03"`
   - Status: **REQUIRED** (but has default fallback)

4. ✅ `SANITY_REVALIDATE_TOKEN` - Secret token for webhook revalidation
   - Used in: `app/api/sanity/revalidate/route.js`
   - Status: **REQUIRED** (for webhook functionality)

---

## 📋 Verification Steps

### Step 1: Check if .env.local exists

```bash
# Windows PowerShell
Test-Path .env.local

# Linux/Mac
ls -la .env.local
```

**Current Status:** ❌ `.env.local` file NOT FOUND

### Step 2: Create .env.local file

Create `.env.local` file in project root with:

```env
# Sanity CMS Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02

# Sanity Revalidation Token (for webhook)
SANITY_REVALIDATE_TOKEN=your_secret_token_here
```

### Step 3: Verify with Script

```bash
# Install dotenv if not already installed
npm install dotenv --save-dev

# Run verification script
node verify-env.js
```

### Step 4: Manual Check

Check each file that uses environment variables:

1. **lib/sanity.js**
   ```javascript
   projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
   dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
   apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-12-03",
   ```

2. **sanity/env.js**
   ```javascript
   apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-12-02'
   dataset: process.env.NEXT_PUBLIC_SANITY_DATASET
   projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
   ```

3. **app/api/sanity/revalidate/route.js**
   ```javascript
   process.env.SANITY_REVALIDATE_TOKEN
   ```

---

## 🎯 Where to Get Values

### 1. Sanity Project ID
- Go to: https://sanity.io/manage
- Select your project
- Project ID is shown in project settings

### 2. Sanity Dataset
- Usually: `"production"` or `"development"`
- Check in Sanity Studio: `/studio` route
- Default: `"production"`

### 3. Sanity API Version
- Format: `YYYY-MM-DD`
- Current: `2024-12-02` or `2024-12-03`
- Check Sanity dashboard for latest version

### 4. Revalidation Token
- Generate a random secure string
- Example: `openssl rand -hex 32`
- Or use: https://randomkeygen.com/

---

## ✅ Verification Checklist

- [ ] `.env.local` file created
- [ ] `NEXT_PUBLIC_SANITY_PROJECT_ID` set
- [ ] `NEXT_PUBLIC_SANITY_DATASET` set
- [ ] `NEXT_PUBLIC_SANITY_API_VERSION` set (optional, has default)
- [ ] `SANITY_REVALIDATE_TOKEN` set
- [ ] Run `node verify-env.js` - all checks pass
- [ ] Run `npm run build` - no errors
- [ ] Test locally: `npm run start`

---

## 🐛 Common Issues

### Issue 1: Variables Not Loading

**Problem:** Environment variables not accessible in code

**Solutions:**
1. Ensure file is named `.env.local` (not `.env`)
2. Restart development server after adding variables
3. Check that variables start with `NEXT_PUBLIC_` for client-side access
4. Verify no typos in variable names

### Issue 2: Build Errors

**Problem:** Build fails with "undefined" errors

**Solutions:**
1. Check `.env.local` exists in project root
2. Verify all required variables are set
3. No spaces around `=` sign
4. No quotes needed (unless value has spaces)

### Issue 3: Production Deployment

**Problem:** Variables work locally but not in production

**Solutions:**
1. **Vercel:** Add in Dashboard → Settings → Environment Variables
2. **Netlify:** Add in Site Settings → Environment Variables
3. **GoDaddy VPS:** Set in PM2 ecosystem.config.js or .env file
4. **Shared Hosting:** Not recommended for Next.js

---

## 📝 Correct Format

### ✅ Correct:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xyz
NEXT_PUBLIC_SANITY_DATASET=production
```

### ❌ Incorrect:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID = abc123xyz  # Spaces around =
NEXT_PUBLIC_SANITY_PROJECT_ID="abc123xyz"   # Quotes not needed
next_public_sanity_project_id=abc123xyz     # Wrong case
```

---

## 🔒 Security Notes

1. **Never commit `.env.local`** - Already in `.gitignore`
2. **Use different tokens** for development and production
3. **Rotate tokens** if compromised
4. **Use secure random strings** for SANITY_REVALIDATE_TOKEN

---

## 🚀 Next Steps

After setting environment variables:

1. ✅ Run verification: `node verify-env.js`
2. ✅ Build project: `npm run build`
3. ✅ Test locally: `npm run start`
4. ✅ Deploy to production (set vars in hosting dashboard)

---

## 📞 Need Help?

1. Check `verify-env.js` output for specific missing variables
2. Verify Sanity project settings
3. Check browser console for errors
4. Review `TROUBLESHOOTING.md` for deployment issues

