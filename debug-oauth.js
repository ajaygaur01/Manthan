#!/usr/bin/env node

// Debug script to check OAuth configuration
const debugOAuth = async () => {
  console.log('🔍 Debugging OAuth Configuration\n');
  
  console.log('📋 Common 400 Error Causes:');
  console.log('1. Missing or invalid OAuth client credentials');
  console.log('2. Incorrect redirect URIs in OAuth provider settings');
  console.log('3. Missing NEXTAUTH_SECRET');
  console.log('4. Invalid NEXTAUTH_URL');
  console.log('5. OAuth provider not properly configured');
  
  console.log('\n🔧 Required Environment Variables:');
  console.log('NEXTAUTH_SECRET=your-secret-here');
  console.log('NEXTAUTH_URL=http://localhost:3000');
  console.log('GOOGLE_CLIENT_ID=your-google-client-id');
  console.log('GOOGLE_CLIENT_SECRET=your-google-client-secret');
  console.log('GITHUB_CLIENT_ID=your-github-client-id');
  console.log('GITHUB_CLIENT_SECRET=your-github-client-secret');
  
  console.log('\n🌐 OAuth Provider Setup Checklist:');
  console.log('\nGoogle OAuth:');
  console.log('□ Go to Google Cloud Console');
  console.log('□ Create OAuth 2.0 credentials');
  console.log('□ Add authorized redirect URI: http://localhost:3000/api/auth/callback/google');
  console.log('□ Copy Client ID and Secret to .env file');
  console.log('□ Enable Google+ API');
  
  console.log('\nGitHub OAuth:');
  console.log('□ Go to GitHub Developer Settings');
  console.log('□ Create new OAuth App');
  console.log('□ Set Homepage URL: http://localhost:3000');
  console.log('□ Set Authorization callback URL: http://localhost:3000/api/auth/callback/github');
  console.log('□ Copy Client ID and Secret to .env file');
  
  console.log('\n🔑 Generate NEXTAUTH_SECRET:');
  console.log('Run this command to generate a secure secret:');
  console.log('node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'base64\'))"');
  
  console.log('\n📝 Sample .env file:');
  console.log('NEXTAUTH_SECRET=your-generated-secret-here');
  console.log('NEXTAUTH_URL=http://localhost:3000');
  console.log('GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com');
  console.log('GOOGLE_CLIENT_SECRET=GOCSPX-your-google-client-secret');
  console.log('GITHUB_CLIENT_ID=your-github-client-id');
  console.log('GITHUB_CLIENT_SECRET=your-github-client-secret');
  
  console.log('\n🚀 Next Steps:');
  console.log('1. Check your .env file has all required variables');
  console.log('2. Verify OAuth provider settings match the redirect URIs');
  console.log('3. Restart the development server');
  console.log('4. Test the authentication flow again');
  
  console.log('\n💡 Debug Tips:');
  console.log('• Check browser console for detailed error messages');
  console.log('• Verify the OAuth provider callback URLs are exactly correct');
  console.log('• Make sure there are no extra spaces in your .env file');
  console.log('• Test with one OAuth provider at a time');
};

debugOAuth().catch(console.error);


