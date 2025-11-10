// Environment Variables Verification Script
// Run: node verify-env.js

const requiredEnvVars = [
  'NEXT_PUBLIC_SANITY_PROJECT_ID',
  'NEXT_PUBLIC_SANITY_DATASET',
  'NEXT_PUBLIC_SANITY_API_VERSION',
  'SANITY_REVALIDATE_TOKEN'
];

const optionalEnvVars = [];

console.log('\n🔍 Environment Variables Verification\n');
console.log('=' .repeat(50));

// Check if running in Node.js environment
if (typeof process === 'undefined') {
  console.log('❌ This script must be run in Node.js environment');
  process.exit(1);
}

// Load environment variables
require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });

let allValid = true;
const missing = [];
const empty = [];

console.log('\n📋 Required Variables:\n');

requiredEnvVars.forEach((varName) => {
  const value = process.env[varName];
  if (!value) {
    console.log(`❌ ${varName}: MISSING`);
    missing.push(varName);
    allValid = false;
  } else if (value.trim() === '') {
    console.log(`⚠️  ${varName}: EMPTY`);
    empty.push(varName);
    allValid = false;
  } else {
    // Mask sensitive values
    const displayValue = varName.includes('TOKEN') 
      ? '***' + value.slice(-4)
      : value.length > 20 
        ? value.substring(0, 20) + '...'
        : value;
    console.log(`✅ ${varName}: ${displayValue}`);
  }
});

if (optionalEnvVars.length > 0) {
  console.log('\n📋 Optional Variables:\n');
  optionalEnvVars.forEach((varName) => {
    const value = process.env[varName];
    if (value) {
      console.log(`✅ ${varName}: ${value.substring(0, 20)}...`);
    } else {
      console.log(`⚪ ${varName}: Not set (optional)`);
    }
  });
}

console.log('\n' + '='.repeat(50));

if (allValid) {
  console.log('\n✅ All required environment variables are set!\n');
  console.log('📝 Next steps:');
  console.log('   1. Run: npm run build');
  console.log('   2. Run: npm run start');
  console.log('   3. Test locally: http://localhost:3000\n');
  process.exit(0);
} else {
  console.log('\n❌ Environment variables verification failed!\n');
  
  if (missing.length > 0) {
    console.log('Missing variables:');
    missing.forEach(v => console.log(`   - ${v}`));
    console.log('');
  }
  
  if (empty.length > 0) {
    console.log('Empty variables:');
    empty.forEach(v => console.log(`   - ${v}`));
    console.log('');
  }
  
  console.log('📝 How to fix:');
  console.log('   1. Create .env.local file in project root');
  console.log('   2. Add all required variables (see .env.example)');
  console.log('   3. Run this script again: node verify-env.js\n');
  process.exit(1);
}

