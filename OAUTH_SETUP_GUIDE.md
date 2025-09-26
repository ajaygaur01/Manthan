# OAuth Authentication Setup Guide

## Environment Variables Required

Create a `.env` file in your project root with the following variables:

```env
# Database Configuration
DATABASE_URL="postgresql://postgres:password@localhost:5432/manthancourse"

# NextAuth.js Configuration
NEXTAUTH_SECRET="your-nextauth-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# OAuth Providers
# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# GitHub OAuth
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# Judge0 API Configuration
JUDGE0_API_URL="https://judge0-ce.p.rapidapi.com"
JUDGE0_RAPIDAPI_KEY="your-rapidapi-key-here"
JUDGE0_RAPIDAPI_HOST="judge0-ce.p.rapidapi.com"
```

## OAuth Provider Setup

### 1. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Set Application type to "Web application"
6. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://yourdomain.com/api/auth/callback/google` (for production)
7. Copy Client ID and Client Secret to your `.env` file

### 2. GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - Application name: "Boot.dev"
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Copy Client ID and Client Secret to your `.env` file

### 3. NextAuth Secret

Generate a random secret:
```bash
openssl rand -base64 32
```

## Database Migration

Run the following commands to update your database:

```bash
# Generate Prisma client
npm run db:generate

# Push schema changes to database
npm run db:push

# Or run migration
npm run db:migrate
```

## Features Implemented

### ✅ Authentication System
- **NextAuth.js** integration with Google and GitHub OAuth
- **Database sessions** for persistent login
- **User management** with Prisma
- **localStorage** integration for client-side user data

### ✅ User Management
- **User table** with OAuth account linking
- **Progress tracking** for courses and chapters
- **User preferences** (theme, language, notifications)
- **Session management** with automatic token refresh

### ✅ UI Components
- **Authentication modal** with OAuth providers
- **User profile** display in header
- **Login/logout** functionality
- **Responsive design** for all screen sizes

### ✅ Security Features
- **CSRF protection** with NextAuth.js
- **Secure session handling**
- **OAuth token management**
- **Database-level user validation**

## Usage

### For Users
1. Visit the homepage
2. Auth modal appears automatically after 2 seconds
3. Click "Continue with Google" or "Continue with GitHub"
4. Complete OAuth flow
5. User data is saved to database and localStorage
6. Access protected features and track progress

### For Developers
```typescript
// Use the auth context in any component
import { useAuth } from '@/contexts/AuthContext'

function MyComponent() {
  const { user, loading, isAuthenticated, login, logout } = useAuth()
  
  if (loading) return <div>Loading...</div>
  
  return (
    <div>
      {isAuthenticated ? (
        <div>Welcome, {user?.name}!</div>
      ) : (
        <button onClick={login}>Sign In</button>
      )}
    </div>
  )
}
```

## Database Schema

The system includes these new tables:
- `users` - User accounts and profile data
- `accounts` - OAuth provider accounts
- `sessions` - User sessions
- `verification_tokens` - Email verification tokens
- `user_progress` - Course and chapter progress
- `user_preferences` - User settings and preferences

## Next Steps

1. Set up OAuth providers (Google/GitHub)
2. Add environment variables
3. Run database migration
4. Test authentication flow
5. Customize UI and add more features

## Troubleshooting

### Common Issues:
1. **OAuth redirect mismatch** - Check callback URLs in provider settings
2. **Database connection** - Verify DATABASE_URL is correct
3. **Missing environment variables** - Ensure all required vars are set
4. **CORS issues** - Check NEXTAUTH_URL matches your domain

### Debug Mode:
Add to your `.env` file:
```env
NEXTAUTH_DEBUG=true
```

This will show detailed logs in the console for debugging authentication issues.
