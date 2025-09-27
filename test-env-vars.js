#!/usr/bin/env node

// Test script to check environment variables
require('dotenv').config();

const testEnvVars = () => {
  console.log('🔍 Checking Environment Variables\n');
  
  const requiredVars = [
    'NEXTAUTH_SECRET',
    'NEXTAUTH_URL',
    'GOOGLE_CLIENT_ID',
    'GOOGLE_CLIENT_SECRET',
    'GITHUB_CLIENT_ID',
    'GITHUB_CLIENT_SECRET'
  ];
  
  console.log('📋 Environment Variable Status:');
  
  let allPresent = true;
  
  requiredVars.forEach(varName => {
    const value = process.env[varName];
    if (value && value !== 'your-secret-here' && !value.includes('your-')) {
      console.log(`✅ ${varName}: ${value.substring(0, 10)}...`);
    } else {
      console.log(`❌ ${varName}: Missing or placeholder value`);
      allPresent = false;
    }
  });
  
  console.log('\n🔧 Current Values:');
  console.log(`NEXTAUTH_SECRET: ${process.env.NEXTAUTH_SECRET ? 'Set' : 'Missing'}`);
  console.log(`NEXTAUTH_URL: ${process.env.NEXTAUTH_URL || 'Missing'}`);
  console.log(`GOOGLE_CLIENT_ID: ${process.env.GOOGLE_CLIENT_ID ? 'Set' : 'Missing'}`);
  console.log(`GOOGLE_CLIENT_SECRET: ${process.env.GOOGLE_CLIENT_SECRET ? 'Set' : 'Missing'}`);
  console.log(`GITHUB_CLIENT_ID: ${process.env.GITHUB_CLIENT_ID ? 'Set' : 'Missing'}`);
  console.log(`GITHUB_CLIENT_SECRET: ${process.env.GITHUB_CLIENT_SECRET ? 'Set' : 'Missing'}`);
  
  if (!allPresent) {
    console.log('\n❌ Missing or invalid environment variables!');
    console.log('\n📝 Create a .env file with these values:');
    console.log('NEXTAUTH_SECRET=du+ZOELL1bSVRS0KOGQAI9eRaYpz7QylTn2aITE4iDA=');
    console.log('NEXTAUTH_URL=http://localhost:3000');
    console.log('GOOGLE_CLIENT_ID=your-google-client-id');
    console.log('GOOGLE_CLIENT_SECRET=your-google-client-secret');
    console.log('GITHUB_CLIENT_ID=your-github-client-id');
    console.log('GITHUB_CLIENT_SECRET=your-github-client-secret');
  } else {
    console.log('\n✅ All environment variables are properly set!');
  }
  
  console.log('\n🚀 Next Steps:');
  console.log('1. Set up OAuth providers (Google/GitHub)');
  console.log('2. Add the credentials to your .env file');
  console.log('3. Restart the development server');
  console.log('4. Test the authentication flow');
};

testEnvVars();


