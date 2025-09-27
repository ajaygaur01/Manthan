#!/usr/bin/env node

// Fix script for Google OAuth invalid_client error
const fixGoogleOAuth = () => {
  console.log('🔧 Fixing Google OAuth invalid_client Error\n');
  
  console.log('❌ Current Error:');
  console.log('Error 401: invalid_client - The OAuth client was not found');
  console.log('Client ID: y26783742109-a24vvk1hecf7ki71qk9gv2bhgp2tfati.apps.googleusercontent.com\n');
  
  console.log('🔍 Common Causes:');
  console.log('1. OAuth client not properly configured in Google Cloud Console');
  console.log('2. Redirect URI mismatch');
  console.log('3. OAuth consent screen not configured');
  console.log('4. Client ID or Secret incorrect');
  console.log('5. OAuth client disabled or deleted\n');
  
  console.log('🛠️ Step-by-Step Fix:');
  console.log('\n1. Go to Google Cloud Console:');
  console.log('   https://console.cloud.google.com/\n');
  
  console.log('2. Select your project (or create a new one)\n');
  
  console.log('3. Enable Google+ API:');
  console.log('   - Go to "APIs & Services" > "Library"');
  console.log('   - Search for "Google+ API"');
  console.log('   - Click "Enable"\n');
  
  console.log('4. Configure OAuth Consent Screen:');
  console.log('   - Go to "APIs & Services" > "OAuth consent screen"');
  console.log('   - Choose "External" user type');
  console.log('   - Fill in required fields:');
  console.log('     * App name: Boot.dev');
  console.log('     * User support email: your-email@example.com');
  console.log('     * Developer contact: your-email@example.com');
  console.log('   - Add scopes: email, profile, openid');
  console.log('   - Add test users (your email)\n');
  
  console.log('5. Create OAuth 2.0 Credentials:');
  console.log('   - Go to "APIs & Services" > "Credentials"');
  console.log('   - Click "Create Credentials" > "OAuth 2.0 Client IDs"');
  console.log('   - Application type: "Web application"');
  console.log('   - Name: Boot.dev OAuth Client');
  console.log('   - Authorized redirect URIs:');
  console.log('     * http://localhost:3000/api/auth/callback/google');
  console.log('     * https://yourdomain.com/api/auth/callback/google (for production)');
  console.log('   - Click "Create"\n');
  
  console.log('6. Copy the new credentials:');
  console.log('   - Copy the Client ID');
  console.log('   - Copy the Client Secret');
  console.log('   - Update your .env file\n');
  
  console.log('7. Update .env file:');
  console.log('   GOOGLE_CLIENT_ID=your-new-client-id');
  console.log('   GOOGLE_CLIENT_SECRET=your-new-client-secret\n');
  
  console.log('8. Restart your development server:');
  console.log('   npm run dev\n');
  
  console.log('🔍 Verify Configuration:');
  console.log('• OAuth consent screen is configured');
  console.log('• Google+ API is enabled');
  console.log('• Redirect URI exactly matches: http://localhost:3000/api/auth/callback/google');
  console.log('• Client ID and Secret are correct in .env');
  console.log('• No extra spaces or characters in .env file\n');
  
  console.log('💡 Pro Tips:');
  console.log('• Use the exact redirect URI: http://localhost:3000/api/auth/callback/google');
  console.log('• Make sure there are no trailing slashes in the redirect URI');
  console.log('• Test with a fresh browser session (incognito mode)');
  console.log('• Check that your Google account has access to the OAuth app\n');
  
  console.log('🚀 After fixing, test again:');
  console.log('1. Visit http://localhost:3000');
  console.log('2. Click "Sign In"');
  console.log('3. Click "Continue with Google"');
  console.log('4. Should work without errors!');
};

fixGoogleOAuth();


