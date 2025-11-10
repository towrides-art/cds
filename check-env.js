// Simple Environment Variables Check
// Run: node check-env.js

const fs = require('fs');
const path = require('path');

console.log('\n🔍 Environment Variables Check\n');
console.log('='.repeat(50));

// Check for .env.local file
const envLocalPath = path.join(__dirname, '.env.local');
const envPath = path.join(__dirname, '.env');

let envFileExists = false;
let envFilePath = '';

if (fs.existsSync(envLocalPath)) {
  envFileExists = true;
  envFilePath = '.env.local';
  console.log('✅ Found: .env.local\n');
} else if (fs.existsSync(envPath)) {
  envFileExists = true;
  envFilePath = '.env';
  console.log('✅ Found: .env\n');
} else {
  console.log('❌ No .env.local or .env file found!\n');
  console.log('📝 Create .env.local file with:');
  console.log('   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id');
  console.log('   NEXT_PUBLIC_SANITY_DATASET=production');
  console.log('   NEXT_PUBLIC_SANITY_API_VERSION=2024-12-02');
  console.log('   SANITY_REVALIDATE_TOKEN=your_secret_token\n');
  process.exit(1);
}

// Read environment file
const envContent = fs.readFileSync(envFilePath, 'utf8');
const lines = envContent.split('\n');

// Required variables
const requiredVars = {
  'NEXT_PUBLIC_SANITY_PROJECT_ID': false,
  'NEXT_PUBLIC_SANITY_DATASET': false,
  'NEXT_PUBLIC_SANITY_API_VERSION': false,
  'SANITY_REVALIDATE_TOKEN': false
};

console.log('📋 Checking Required Variables:\n');

// Parse environment file
lines.forEach((line, index) => {
  const trimmed = line.trim();
  
  // Skip comments and empty lines
  if (trimmed.startsWith('#') || trimmed === '') {
    return;
  }
  
  // Check if line has = sign
  if (trimmed.includes('=')) {
    const [key, ...valueParts] = trimmed.split('=');
    const varName = key.trim();
    const value = valueParts.join('=').trim();
    
    if (requiredVars.hasOwnProperty(varName)) {
      if (value && value !== '') {
        requiredVars[varName] = true;
        // Mask sensitive values
        const displayValue = varName.includes('TOKEN') 
          ? '***' + value.slice(-4)
          : value.length > 30 
            ? value.substring(0, 30) + '...'
            : value;
        console.log(`✅ ${varName}: ${displayValue}`);
      } else {
        console.log(`⚠️  ${varName}: EMPTY (needs value)`);
      }
    }
  }
});

console.log('\n' + '='.repeat(50));

// Check if all required vars are found
const missing = Object.keys(requiredVars).filter(key => !requiredVars[key]);

if (missing.length === 0) {
  console.log('\n✅ All required environment variables are found!\n');
  console.log('📝 Next steps:');
  console.log('   1. Verify values are correct');
  console.log('   2. Run: npm run build');
  console.log('   3. Run: npm run start');
  console.log('   4. Test: http://localhost:3000\n');
  process.exit(0);
} else {
  console.log('\n❌ Missing required variables:\n');
  missing.forEach(v => console.log(`   - ${v}`));
  console.log('\n📝 Add these to your .env.local file\n');
  process.exit(1);
}

