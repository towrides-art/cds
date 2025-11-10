# Quick Environment Variables Check

## 🔍 Current Status

### Files Found:
- ❌ `.env.local` - NOT FOUND
- ❌ `.env` - NOT FOUND

### Required Variables:
1. `NEXT_PUBLIC_SANITY_PROJECT_ID` - **MISSING**
2. `NEXT_PUBLIC_SANITY_DATASET` - **MISSING**
3. `NEXT_PUBLIC_SANITY_API_VERSION` - **MISSING** (has default fallback)
4. `SANITY_REVALIDATE_TOKEN` - **MISSING**

---

## ⚡ Quick Fix

### Step 1: Create .env.local File

Project root me `.env.local` file create karein:

```env
# Sanity CMS Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02

# Sanity Revalidation Token
SANITY_REVALIDATE_TOKEN=your_secret_token_here
```

### Step 2: Verify

```bash
node check-env.js
```

### Step 3: Test

```bash
npm run build
npm run start
```

---

## 📍 Where Variables Are Used

| Variable | Files Using It |
|----------|---------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `lib/sanity.js`, `sanity/env.js`, `sanity.cli.js` |
| `NEXT_PUBLIC_SANITY_DATASET` | `lib/sanity.js`, `sanity/env.js`, `sanity.cli.js` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `lib/sanity.js`, `sanity/env.js` |
| `SANITY_REVALIDATE_TOKEN` | `app/api/sanity/revalidate/route.js` |

---

## 🎯 How to Get Values

1. **Sanity Project ID:**
   - https://sanity.io/manage → Select project → Project ID

2. **Dataset:**
   - Usually `"production"` or `"development"`

3. **API Version:**
   - Use: `2024-12-02` (already has default in code)

4. **Revalidation Token:**
   - Generate random string (e.g., use online generator)

---

## ✅ Verification Scripts

1. **Simple Check:** `node check-env.js`
2. **Detailed Check:** `node verify-env.js` (requires dotenv)

---

## ⚠️ Important Notes

- `.env.local` file `.gitignore` me hai (safe to commit nahi karna)
- Production me hosting provider ke dashboard me variables set karein
- Variables me spaces nahi honi chahiye around `=`

