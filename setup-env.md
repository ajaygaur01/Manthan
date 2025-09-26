# Environment Setup for Judge0 Integration

## Required Environment Variables

Add these variables to your `.env` file:

```env
# Judge0 API Configuration
JUDGE0_API_URL="https://judge0-ce.p.rapidapi.com"
JUDGE0_RAPIDAPI_KEY="your-rapidapi-key-here"
JUDGE0_RAPIDAPI_HOST="judge0-ce.p.rapidapi.com"
```

## How to Get Judge0 API Credentials

1. **Sign up for RapidAPI**: Go to [https://rapidapi.com/](https://rapidapi.com/)
2. **Subscribe to Judge0 API**: 
   - Search for "Judge0" on RapidAPI
   - Subscribe to the "Judge0 CE" API
   - Choose a plan (free tier available)
3. **Get your API Key**:
   - Go to your RapidAPI dashboard
   - Find the Judge0 CE API
   - Copy your API key
   - Replace `your-rapidapi-key-here` in the `.env` file

## Features Added

✅ **Real Code Execution**: Code is compiled and executed using Judge0
✅ **Error Detection**: Compilation errors, runtime errors, and wrong answers are detected
✅ **Performance Metrics**: Shows execution time and memory usage
✅ **Output Validation**: Compares output with expected solution
✅ **Better Feedback**: Detailed error messages and success indicators

## Usage

1. Write your Python code in the editor
2. Click "Run" to test your code (no validation)
3. Click "Submit" to validate against the expected solution
4. Get real-time feedback on correctness and performance
