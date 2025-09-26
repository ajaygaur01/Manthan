# Judge0 API Setup Guide

## Current Issues Identified

Based on the error logs, you're experiencing:
1. **403 Error**: "You are not subscribed to this API" - Your RapidAPI key is invalid or expired
2. **Rate Limiting**: "Too Many Requests" - You've hit the API rate limits

## Step-by-Step Fix

### 1. Get a Valid RapidAPI Key

1. **Go to RapidAPI**: Visit [https://rapidapi.com/](https://rapidapi.com/)
2. **Sign up/Login**: Create an account or log in
3. **Subscribe to Judge0 CE**:
   - Search for "Judge0" in the API marketplace
   - Find "Judge0 CE" (Community Edition)
   - Click "Subscribe" and choose the **FREE** plan
   - This gives you 100 requests per month for free

### 2. Get Your API Key

1. After subscribing, go to your [RapidAPI Dashboard](https://rapidapi.com/hub)
2. Find "Judge0 CE" in your subscribed APIs
3. Click on it to see your API key
4. Copy the key (it should look like: `abc123def456...`)

### 3. Set Up Environment Variables

Create a `.env` file in your project root with:

```env
# Judge0 API Configuration
JUDGE0_API_URL="https://judge0-ce.p.rapidapi.com"
JUDGE0_RAPIDAPI_KEY="YOUR_ACTUAL_API_KEY_HERE"
JUDGE0_RAPIDAPI_HOST="judge0-ce.p.rapidapi.com"
```

**Replace `YOUR_ACTUAL_API_KEY_HERE` with your real API key from RapidAPI.**

### 4. Test Your Setup

Run the test script with your new API key:

```bash
node test-judge0-direct.js YOUR_NEW_API_KEY
```

If successful, you should see:
```
✅ Submission successful! Token: abc123...
✅ SUCCESS! Code executed correctly!
```

### 5. Test the Full Integration

```bash
node test-judge0-with-key.js YOUR_NEW_API_KEY
```

## Alternative: Use Judge0 Self-Hosted (Free)

If you want unlimited free usage, you can self-host Judge0:

1. **Docker Setup** (Recommended):
   ```bash
   docker run -p 2358:2358 -d --name judge0 judge0/judge0:1.13.0
   ```

2. **Update Environment Variables**:
   ```env
   JUDGE0_API_URL="http://localhost:2358"
   JUDGE0_RAPIDAPI_KEY=""
   JUDGE0_RAPIDAPI_HOST=""
   ```

3. **Update the API route** to work without RapidAPI headers when using self-hosted.

## Rate Limiting Solutions

- **Free RapidAPI Plan**: 100 requests/month
- **Paid Plans**: Higher limits available
- **Self-hosted**: Unlimited (requires Docker)

## Troubleshooting

### Common Errors:

1. **403 "Not subscribed"**: API key is wrong or subscription expired
2. **429 "Too Many Requests"**: Hit rate limit, wait or upgrade plan
3. **401 "Unauthorized"**: API key format is incorrect
4. **Connection refused**: Judge0 service is down

### Debug Steps:

1. Test API key directly: `node test-judge0-direct.js YOUR_KEY`
2. Check RapidAPI dashboard for usage limits
3. Verify environment variables are loaded
4. Check network connectivity

## Next Steps

Once you have a valid API key:
1. Update your `.env` file
2. Restart your Next.js server (`npm run dev`)
3. Test code execution in your application
4. The improved error messages will help debug any remaining issues
