#!/usr/bin/env node

// Script to guide creating a new OAuth client
const createNewOAuthClient = () => {
  console.log('🆕 Creating New OAuth Client - Step by Step Guide\n');
  
  console.log('Since the current OAuth client is still showing "invalid_client",');
  console.log('let\'s create a completely new one to resolve this issue.\n');
  
  console.log('📋 STEP-BY-STEP PROCESS:\n');
  
  console.log('1. DELETE CURRENT OAUTH CLIENT:');
  console.log('   - Go to: https://console.cloud.google.com/');
  console.log('   - Navigate to: APIs & Services > Credentials');
  console.log('   - Find your current OAuth 2.0 Client ID');
  console.log('   - Click the trash/delete icon');
  console.log('   - Confirm deletion\n');
  
  console.log('2. ENABLE REQUIRED APIs:');
  console.log('   - Go to: APIs & Services > Library');
  console.log('   - Search and enable:');
  console.log('     * Google+ API');
  console.log('     * Google Identity API');
  console.log('     * People API\n');
  
  console.log('3. CONFIGURE OAUTH CONSENT SCREEN:');
  console.log('   - Go to: APIs & Services > OAuth consent screen');
  console.log('   - Choose "External" user type');
  console.log('   - Fill in:');
  console.log('     * App name: Boot.dev');
  console.log('     * User support email: your-email@example.com');
  console.log('     * Developer contact: your-email@example.com');
  console.log('   - Add scopes:');
  console.log('     * ../auth/userinfo.email');
  console.log('     * ../auth/userinfo.profile');
  console.log('     * openid');
  console.log('   - Add test users: your-email@example.com');
  console.log('   - Save and continue through all steps\n');
  
  console.log('4. CREATE NEW OAUTH 2.0 CLIENT:');
  console.log('   - Go to: APIs & Services > Credentials');
  console.log('   - Click "Create Credentials" > "OAuth 2.0 Client IDs"');
  console.log('   - Application type: "Web application"');
  console.log('   - Name: "Boot.dev OAuth Client"');
  console.log('   - Authorized redirect URIs (add these EXACTLY):');
  console.log('     * http://localhost:3000/api/auth/callback/google');
  console.log('     * http://127.0.0.1:3000/api/auth/callback/google');
  console.log('   - Authorized JavaScript origins:');
  console.log('     * http://localhost:3000');
  console.log('     * http://127.0.0.1:3000');
  console.log('   - Click "Create"\n');
  
  console.log('5. COPY NEW CREDENTIALS:');
  console.log('   - Copy the new Client ID');
  console.log('   - Copy the new Client Secret');
  console.log('   - Update your .env file with these new values\n');
  
  console.log('6. UPDATE .ENV FILE:');
  console.log('   Replace the old credentials with new ones:');
  console.log('   GOOGLE_CLIENT_ID=your-new-client-id');
  console.log('   GOOGLE_CLIENT_SECRET=your-new-client-secret\n');
  
  console.log('7. RESTART SERVER:');
  console.log('   - Stop current server (Ctrl+C)');
  console.log('   - Run: npm run dev');
  console.log('   - Wait for "Ready" message\n');
  
  console.log('8. TEST IN INCOGNITO:');
  console.log('   - Open incognito/private window');
  console.log('   - Go to: http://localhost:3000');
  console.log('   - Click "Sign In" > "Continue with Google"');
  console.log('   - Should work now!\n');
  
  console.log('🔍 WHY THIS WORKS:');
  console.log('• Fresh OAuth client with clean configuration');
  console.log('• Proper API enablement from the start');
  console.log('• Correct consent screen setup');
  console.log('• No cached/conflicting settings\n');
  
  console.log('⚠️ IMPORTANT NOTES:');
  console.log('• Make sure redirect URIs have NO trailing slashes');
  console.log('• Use exact URLs as shown above');
  console.log('• Test in incognito to avoid cache issues');
  console.log('• Save all changes in Google Cloud Console\n');
  
  console.log('🚀 After creating the new client, your OAuth should work perfectly!');
};

createNewOAuthClient();


