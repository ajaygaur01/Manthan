#!/usr/bin/env node

// Quick setup script for missing environment variables
const fs = require('fs');
const path = require('path');

const setupEnv = () => {
  console.log('🔧 Quick Environment Setup\n');
  
  const envPath = path.join(process.cwd(), '.env');
  
  // Check if .env file exists
  if (!fs.existsSync(envPath)) {
    console.log('❌ .env file not found!');
    console.log('📝 Creating .env file with required variables...\n');
    
    const envContent = `# NextAuth.js Configuration
NEXTAUTH_SECRET=du+ZOELL1bSVRS0KOGQAI9eRaYpz7QylTn2aITE4iDA=
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (You already have these)
GOOGLE_CLIENT_ID=${process.env.GOOGLE_CLIENT_ID || 'your-google-client-id'}
GOOGLE_CLIENT_SECRET=${process.env.GOOGLE_CLIENT_SECRET || 'your-google-client-secret'}

# GitHub OAuth (Add these when you set up GitHub)
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Database Configuration
DATABASE_URL=postgresql://postgres:password@localhost:5432/manthancourse

# Judge0 API Configuration
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_RAPIDAPI_KEY=your-rapidapi-key-here
JUDGE0_RAPIDAPI_HOST=judge0-ce.p.rapidapi.com
`;

    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created successfully!');
  } else {
    console.log('✅ .env file exists');
    
    // Read current .env content
    const envContent = fs.readFileSync(envPath, 'utf8');
    
    // Check for missing NEXTAUTH_SECRET
    if (!envContent.includes('NEXTAUTH_SECRET=') || envContent.includes('NEXTAUTH_SECRET=your-secret-here')) {
      console.log('❌ NEXTAUTH_SECRET is missing or has placeholder value');
      console.log('📝 Add this line to your .env file:');
      console.log('NEXTAUTH_SECRET=du+ZOELL1bSVRS0KOGQAI9eRaYpz7QylTn2aITE4iDA=');
    } else {
      console.log('✅ NEXTAUTH_SECRET is set');
    }
  }
  
  console.log('\n🚀 Next Steps:');
  console.log('1. Make sure NEXTAUTH_SECRET is set in your .env file');
  console.log('2. Restart your development server: npm run dev');
  console.log('3. Test Google OAuth authentication');
  console.log('4. Add GitHub OAuth later if needed');
  
  console.log('\n💡 The 400 error should be resolved once NEXTAUTH_SECRET is properly set!');
};

setupEnv();


