// Direct Judge0 API test with your RapidAPI key
const testJudge0Direct = async (apiKey) => {
  if (!apiKey || apiKey === 'your-rapidapi-key-here') {
    console.log('❌ Please provide a valid RapidAPI key');
    return;
  }

  try {
    console.log('🔑 Testing Judge0 API directly...');
    console.log('Key (first 10 chars):', apiKey.substring(0, 10) + '...');
    
    // Test 1: Submit code
    console.log('\n📤 Step 1: Submitting code to Judge0...');
    const submitResponse = await fetch('https://judge0-ce.p.rapidapi.com/submissions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
      },
      body: JSON.stringify({
        source_code: 'print("Hello from Judge0!")',
        language_id: 71, // Python 3
        stdin: '',
        expected_output: 'Hello from Judge0!'
      })
    });

    console.log('Submit Status:', submitResponse.status);
    
    if (!submitResponse.ok) {
      const errorText = await submitResponse.text();
      console.log('❌ Submit Error:', errorText);
      return;
    }

    const submission = await submitResponse.json();
    console.log('✅ Submission successful! Token:', submission.token);

    // Test 2: Get results
    console.log('\n📥 Step 2: Getting results...');
    let attempts = 0;
    const maxAttempts = 10;

    while (attempts < maxAttempts) {
      const resultResponse = await fetch(`https://judge0-ce.p.rapidapi.com/submissions/${submission.token}`, {
        headers: {
          'X-RapidAPI-Key': apiKey,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
        }
      });

      if (!resultResponse.ok) {
        console.log('❌ Result fetch failed:', resultResponse.statusText);
        return;
      }

      const result = await resultResponse.json();
      console.log(`Attempt ${attempts + 1}: Status ID ${result.status.id} - ${result.status.description}`);

      if (result.status.id <= 2) {
        // Still processing
        await new Promise(resolve => setTimeout(resolve, 1000));
        attempts++;
      } else {
        // Processing complete
        console.log('\n🎉 Final Result:');
        console.log('Status:', result.status.description);
        console.log('Output:', result.stdout || 'No output');
        console.log('Error:', result.stderr || 'No errors');
        console.log('Compile Output:', result.compile_output || 'No compile output');
        console.log('Execution Time:', result.time, 'ms');
        console.log('Memory Used:', result.memory, 'KB');
        
        if (result.status.id === 3) {
          console.log('✅ SUCCESS! Code executed correctly!');
        } else {
          console.log('❌ Code execution failed');
        }
        return;
      }
    }

    console.log('⏰ Timeout waiting for results');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

// Get API key from command line argument
const apiKey = process.argv[2];
testJudge0Direct(apiKey);


