#!/usr/bin/env node

// Detailed OAuth debugging script
const debugOAuthDetailed = () => {
  console.log('🔍 Detailed OAuth Debugging\n');
  
  console.log('❌ Still getting: Error 401: invalid_client');
  console.log('Client ID: y26783742109-a24vvk1hecf7ki71qk9gv2bhgp2tfati.apps.googleusercontent.com\n');
  
  console.log('🔧 Troubleshooting Steps:\n');
  
  console.log('1. VERIFY GOOGLE CLOUD CONSOLE SETTINGS:');
  console.log('   - Go to: https://console.cloud.google.com/');
  console.log('   - Navigate to: APIs & Services > Credentials');
  console.log('   - Click on your OAuth 2.0 Client ID');
  console.log('   - Verify these EXACT settings:');
  console.log('     * Application type: Web application');
  console.log('     * Authorized redirect URIs:');
  console.log('       - http://localhost:3000/api/auth/callback/google');
  console.log('       - http://127.0.0.1:3000/api/auth/callback/google');
  console.log('     * Authorized JavaScript origins:');
  console.log('       - http://localhost:3000');
  console.log('       - http://127.0.0.1:3000\n');
  
  console.log('2. CHECK OAUTH CONSENT SCREEN:');
  console.log('   - Go to: APIs & Services > OAuth consent screen');
  console.log('   - Verify:');
  console.log('     * User Type: External');
  console.log('     * Publishing status: Testing (or Published)');
  console.log('     * Test users: Add your email address');
  console.log('     * Scopes: email, profile, openid\n');
  
  console.log('3. ENABLE REQUIRED APIs:');
  console.log('   - Go to: APIs & Services > Library');
  console.log('   - Enable these APIs:');
  console.log('     * Google+ API');
  console.log('     * Google Identity API');
  console.log('     * People API\n');
  
  console.log('4. CLEAR BROWSER CACHE:');
  console.log('   - Open incognito/private browsing window');
  console.log('   - Or clear browser cache and cookies');
  console.log('   - Try the OAuth flow again\n');
  
  console.log('5. VERIFY ENVIRONMENT VARIABLES:');
  console.log('   - Check your .env file has:');
  console.log('     GOOGLE_CLIENT_ID=26783742109-a24vvk1hecf7ki71qk9gv2bhgp2tfati.apps.googleusercontent.com');
  console.log('     GOOGLE_CLIENT_SECRET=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');
  console.log('   - No extra spaces or quotes\n');
  
  console.log('6. RESTART DEVELOPMENT SERVER:');
  console.log('   - Stop the server (Ctrl+C)');
  console.log('   - Run: npm run dev');
  console.log('   - Wait for "Ready" message\n');
  
  console.log('7. CHECK GOOGLE CLOUD CONSOLE LOGS:');
  console.log('   - Go to: APIs & Services > Credentials');
  console.log('   - Click on your OAuth client');
  console.log('   - Check "Usage" tab for any errors\n');
  
  console.log('8. ALTERNATIVE: CREATE NEW OAUTH CLIENT:');
  console.log('   - If still not working, create a completely new OAuth client');
  console.log('   - Delete the old one');
  console.log('   - Use the new credentials\n');
  
  console.log('🚨 COMMON ISSUES:');
  console.log('• Redirect URI has trailing slash (should NOT have one)');
  console.log('• OAuth consent screen not configured');
  console.log('• Required APIs not enabled');
  console.log('• Client ID/Secret mismatch');
  console.log('• Browser cache issues');
  console.log('• Google Cloud Console changes not saved\n');
  
  console.log('💡 QUICK TEST:');
  console.log('1. Open incognito window');
  console.log('2. Go to: http://localhost:3000');
  console.log('3. Click "Sign In"');
  console.log('4. Click "Continue with Google"');
  console.log('5. Check if error persists\n');
  
  console.log('🔍 If still failing, try creating a new OAuth client with a different name.');
};

debugOAuthDetailed();


