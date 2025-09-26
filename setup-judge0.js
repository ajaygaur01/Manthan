#!/usr/bin/env node

// Interactive setup script for Judge0 API
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setupJudge0() {
  console.log('🔧 Judge0 API Setup Helper\n');
  
  console.log('This script will help you set up Judge0 API integration.');
  console.log('You need a RapidAPI account and subscription to Judge0 CE.\n');
  
  const hasAccount = await question('Do you have a RapidAPI account? (y/n): ');
  
  if (hasAccount.toLowerCase() !== 'y') {
    console.log('\n📝 Please follow these steps:');
    console.log('1. Go to https://rapidapi.com/');
    console.log('2. Sign up for a free account');
    console.log('3. Search for "Judge0" and subscribe to "Judge0 CE" (free plan)');
    console.log('4. Get your API key from the dashboard');
    console.log('5. Run this script again with your API key\n');
    rl.close();
    return;
  }
  
  const apiKey = await question('Enter your RapidAPI key: ');
  
  if (!apiKey || apiKey.length < 10) {
    console.log('❌ Invalid API key. Please get a valid key from RapidAPI dashboard.');
    rl.close();
    return;
  }
  
  // Create .env content
  const envContent = `# Judge0 API Configuration
JUDGE0_API_URL="https://judge0-ce.p.rapidapi.com"
JUDGE0_RAPIDAPI_KEY="${apiKey}"
JUDGE0_RAPIDAPI_HOST="judge0-ce.p.rapidapi.com"

# Database Configuration
DATABASE_URL="postgresql://postgres:password@localhost:5432/manthancourse"

# Next.js Configuration
NEXTAUTH_SECRET="your-nextauth-secret-here"
NEXTAUTH_URL="http://localhost:3000"
`;

  try {
    fs.writeFileSync('.env', envContent);
    console.log('✅ Created .env file with your API key');
    
    console.log('\n🧪 Testing your API key...');
    
    // Test the API key
    const testResponse = await fetch('https://judge0-ce.p.rapidapi.com/submissions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
      },
      body: JSON.stringify({
        source_code: 'print("Hello World")',
        language_id: 71,
        stdin: '',
      }),
    });
    
    if (testResponse.ok) {
      console.log('✅ API key is working! Judge0 integration is ready.');
      console.log('\n🚀 Next steps:');
      console.log('1. Restart your Next.js server: npm run dev');
      console.log('2. Test code execution in your application');
    } else {
      console.log(`❌ API key test failed: ${testResponse.status} ${testResponse.statusText}`);
      const errorText = await testResponse.text();
      console.log('Error details:', errorText);
      
      if (testResponse.status === 403) {
        console.log('\n💡 This usually means:');
        console.log('- Your API key is incorrect');
        console.log('- You haven\'t subscribed to Judge0 CE on RapidAPI');
        console.log('- Your subscription has expired');
      }
    }
    
  } catch (error) {
    console.log('❌ Error creating .env file:', error.message);
  }
  
  rl.close();
}

setupJudge0().catch(console.error);
