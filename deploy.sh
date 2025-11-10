#!/bin/bash

# Deployment Script for GoDaddy VPS
# Usage: bash deploy.sh

echo "🚀 Starting deployment process..."

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "❌ Error: .env.local file not found!"
    echo "Please create .env.local file with required environment variables."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build production version
echo "🔨 Building production version..."
npm run build

# Check if build was successful
if [ $? -ne 0 ]; then
    echo "❌ Build failed! Please check errors above."
    exit 1
fi

echo "✅ Build successful!"
echo ""
echo "Next steps:"
echo "1. If using PM2: pm2 start npm --name 'cdsgroup' -- start"
echo "2. If using static export: Upload 'out' folder to your hosting"
echo "3. Verify environment variables are set in production"
echo ""
echo "🎉 Deployment script completed!"

