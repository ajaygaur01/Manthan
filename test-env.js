// Test environment variables for Judge0
console.log('🔍 Checking Judge0 environment variables...\n');

const requiredVars = [
  'JUDGE0_API_URL',
  'JUDGE0_RAPIDAPI_KEY', 
  'JUDGE0_RAPIDAPI_HOST'
];

let allSet = true;

requiredVars.forEach(varName => {
  const value = process.env[varName];
  if (value && value !== 'your-rapidapi-key-here') {
    console.log(`✅ ${varName}: ${value.substring(0, 10)}...`);
  } else {
    console.log(`❌ ${varName}: Not set or using default value`);
    allSet = false;
  }
});

console.log('\n📋 To set environment variables:');
console.log('1. Create/edit .env file in project root');
console.log('2. Add: JUDGE0_RAPIDAPI_KEY="your-actual-key-here"');
console.log('3. Restart the dev server: npm run dev');

if (allSet) {
  console.log('\n✅ All environment variables are properly configured!');
} else {
  console.log('\n⚠️  Some environment variables need to be configured');
}


