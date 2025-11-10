# Build Instructions - Out Folder Generate Karne Ke Liye

## ⚠️ Important: Environment Variables Required

Build karne se pehle `.env.local` file me apne Sanity credentials add karein:

### Step 1: Edit .env.local File

`.env.local` file me ye values update karein:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=apna_actual_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
SANITY_REVALIDATE_TOKEN=apna_secret_token
```

### Step 2: Sanity Credentials Kahan Se Lein

1. **Project ID:**
   - https://sanity.io/manage → Apna project select karein
   - Project ID mil jayega

2. **Dataset:**
   - Usually `"production"` hota hai
   - Ya Sanity Studio me check karein

3. **API Version:**
   - `2024-12-02` ya latest version use karein

4. **Revalidation Token:**
   - Random secure string generate karein
   - Ya koi bhi secret string use kar sakte hain

### Step 3: Build Run Karein

```bash
npm run build
```

### Step 4: Out Folder

Build successful hone ke baad `out/` folder generate ho jayega jisme:
- Static HTML files
- CSS files
- JavaScript files
- Images (public folder ki)
- Blog posts ke static pages

### Step 5: Upload to GoDaddy

`out/` folder ki saari files:
- GoDaddy cPanel → File Manager
- `public_html` folder me upload karein
- `.htaccess` file bhi upload karein (project root me hai)

---

## 🔧 Current Configuration

✅ Static export enabled (`output: 'export'`)
✅ Images unoptimized (static export ke liye required)
✅ Blog posts ke liye `generateStaticParams` add kiya

---

## ⚠️ Limitations of Static Export

1. **API Routes:** `/api/sanity/revalidate` kaam nahi karega
2. **Studio:** `/studio` route kaam nahi karega
3. **Dynamic Content:** Build time par hi data fetch hoga
4. **Contact Form:** External API hai to client-side kaam karega

---

## 📝 Quick Commands

```bash
# Dependencies install (agar nahi hain)
npm install

# Build static export
npm run build

# Out folder check karein
dir out

# Local test (optional)
npx serve out
```

---

## 🐛 Common Errors

### Error: Configuration must contain `projectId`
**Solution:** `.env.local` file me `NEXT_PUBLIC_SANITY_PROJECT_ID` set karein

### Error: Failed to collect page data
**Solution:** Sanity environment variables verify karein

### Build successful but out folder empty
**Solution:** Check `.next` folder - build might be cached. `rm -rf .next` kar ke phir build karein

---

## ✅ Success Checklist

- [ ] `.env.local` file me saare variables set hain
- [ ] `npm run build` successful
- [ ] `out/` folder generate ho gaya
- [ ] Files properly build hui hain
- [ ] Ready to upload to GoDaddy

