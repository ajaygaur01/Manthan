// Test Judge0 API with your actual RapidAPI key
const testJudge0WithKey = async (apiKey) => {
  if (!apiKey || apiKey === 'your-rapidapi-key-here') {
    console.log('❌ Please provide a valid RapidAPI key');
    console.log('Usage: node test-judge0-with-key.js YOUR_API_KEY');
    return;
  }

  try {
    console.log('🔑 Testing Judge0 API with provided key...');
    console.log('Key (first 10 chars):', apiKey.substring(0, 10) + '...');
    
    const response = await fetch('http://localhost:3000/api/judge0/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        code: 'print("Hello from Judge0!")',
        language: 'python',
        expectedOutput: 'Hello from Judge0!',
        apiKey: apiKey
      })
    });

    const result = await response.json();
    
    console.log('\n📊 Response Status:', response.status);
    console.log('📋 Response Body:');
    console.log(JSON.stringify(result, null, 2));
    
    if (result.success) {
      console.log('\n✅ SUCCESS! Judge0 API is working correctly!');
      console.log('🎉 Your code was compiled and executed successfully');
    } else {
      console.log('\n❌ FAILED:', result.message);
      if (result.error) {
        console.log('🔍 Error details:', result.error);
      }
    }
    
  } catch (error) {
    console.error('❌ Network Error:', error.message);
  }
};

// Get API key from command line argument
const apiKey = process.argv[2];
testJudge0WithKey(apiKey);
