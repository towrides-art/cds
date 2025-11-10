# Environment Variables Setup

## Required Environment Variables

आपको निम्नलिखित environment variables set करने होंगे:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
```

## कैसे Setup करें

### Local Development के लिए:

1. Project root में `.env.local` file बनाएँ
2. ऊपर वाले variables को उसमें डालें
3. `your_project_id_here` की जगह अपनी Sanity project ID डालें

Example:
```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xyz
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02
```

### Hiox cPanel में Setup:

1. cPanel में login करें
2. "Select PHP Version" या "Application Manager" में जाएँ
3. Environment Variables section में ये values add करें

## Sanity Credentials कहाँ से मिलेंगे:

1. https://sanity.io पर login करें
2. Your Project dashboard में जाएँ
3. Settings → API Settings में:
   - **Project ID**: Dashboard पर visible होगा
   - **Dataset**: Usually 'production' (या 'development' अगर testing कर रहे हैं)

## Security Note:

⚠️ **Important**: कभी भी `.env.local` file को git में commit न करें। यह file automatically `.gitignore` में है।

