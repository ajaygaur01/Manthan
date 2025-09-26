import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { code, language, expectedOutput, apiKey } = await request.json();

    // Judge0 API configuration
    const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';
    const RAPIDAPI_KEY = apiKey || process.env.JUDGE0_RAPIDAPI_KEY;
    const RAPIDAPI_HOST = process.env.JUDGE0_RAPIDAPI_HOST || 'judge0-ce.p.rapidapi.com';

    // Check if Judge0 is properly configured
    if (!RAPIDAPI_KEY || RAPIDAPI_KEY === 'your-rapidapi-key-here') {
      return NextResponse.json({
        success: false,
        message: '⚠️ Judge0 API not configured. Please provide API key or set up environment variables.',
        output: 'Code execution requires Judge0 API setup. See setup-env.md for instructions.',
        error: 'Missing JUDGE0_RAPIDAPI_KEY environment variable or apiKey parameter',
        status: 'Configuration Error',
        executionTime: null,
        memory: null,
      });
    }

    // If expectedOutput looks like code (contains function definitions, etc.), 
    // we need to execute it first to get the actual expected output
    let actualExpectedOutput = expectedOutput;
    if (expectedOutput && (expectedOutput.includes('def ') || expectedOutput.includes('print(') || expectedOutput.includes('return '))) {
      // This looks like solution code, not expected output
      // Execute the solution code to get the expected output
      try {
        const solutionResponse = await fetch(`${JUDGE0_API_URL}/submissions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': RAPIDAPI_KEY,
            'X-RapidAPI-Host': RAPIDAPI_HOST,
          },
          body: JSON.stringify({
            source_code: expectedOutput,
            language_id: 71, // Python 3
            stdin: '',
          }),
        });

        if (solutionResponse.ok) {
          const solutionSubmission = await solutionResponse.json();
          const solutionToken = solutionSubmission.token;

          // Poll for solution results
          let solutionResult = null;
          let solutionAttempts = 0;
          const maxSolutionAttempts = 10;

          while (solutionAttempts < maxSolutionAttempts) {
            const solutionResultResponse = await fetch(`${JUDGE0_API_URL}/submissions/${solutionToken}`, {
              headers: {
                'X-RapidAPI-Key': RAPIDAPI_KEY,
                'X-RapidAPI-Host': RAPIDAPI_HOST,
              },
            });

            if (solutionResultResponse.ok) {
              solutionResult = await solutionResultResponse.json();
              if (solutionResult.status.id > 2) {
                break;
              }
            }
            await new Promise(resolve => setTimeout(resolve, 1000));
            solutionAttempts++;
          }

          if (solutionResult && solutionResult.status.id === 3) {
            actualExpectedOutput = solutionResult.stdout || '';
          }
        }
      } catch (error) {
        console.log('Could not execute solution code to get expected output:', error);
        // Fall back to using the original expectedOutput
      }
    }

    // Submit code to Judge0
    const submissionResponse = await fetch(`${JUDGE0_API_URL}/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': RAPIDAPI_HOST,
      },
      body: JSON.stringify({
        source_code: code,
        language_id: 71, // Python 3
        stdin: '',
        expected_output: actualExpectedOutput || null,
      }),
    });

    if (!submissionResponse.ok) {
      const errorText = await submissionResponse.text();
      let errorMessage = `Judge0 submission failed: ${submissionResponse.statusText}`;
      
      if (submissionResponse.status === 403) {
        errorMessage = 'Judge0 API Error: Invalid or expired API key. Please check your RapidAPI subscription.';
      } else if (submissionResponse.status === 429) {
        errorMessage = 'Judge0 API Error: Rate limit exceeded. Please wait a moment and try again.';
      } else if (submissionResponse.status === 401) {
        errorMessage = 'Judge0 API Error: Unauthorized. Please check your API key.';
      }
      
      console.error('Judge0 API Error Details:', {
        status: submissionResponse.status,
        statusText: submissionResponse.statusText,
        errorText: errorText
      });
      
      throw new Error(errorMessage);
    }

    const submission = await submissionResponse.json();
    const token = submission.token;

    // Poll for results
    let result = null;
    let attempts = 0;
    const maxAttempts = 30; // 30 seconds timeout

    while (attempts < maxAttempts) {
      const resultResponse = await fetch(`${JUDGE0_API_URL}/submissions/${token}`, {
        headers: {
          'X-RapidAPI-Key': RAPIDAPI_KEY,
          'X-RapidAPI-Host': RAPIDAPI_HOST,
        },
      });

      if (!resultResponse.ok) {
        const errorText = await resultResponse.text();
        let errorMessage = `Judge0 result fetch failed: ${resultResponse.statusText}`;
        
        if (resultResponse.status === 403) {
          errorMessage = 'Judge0 API Error: Invalid or expired API key when fetching results.';
        } else if (resultResponse.status === 429) {
          errorMessage = 'Judge0 API Error: Rate limit exceeded while fetching results.';
        }
        
        console.error('Judge0 Result Fetch Error:', {
          status: resultResponse.status,
          statusText: resultResponse.statusText,
          errorText: errorText
        });
        
        throw new Error(errorMessage);
      }

      result = await resultResponse.json();

      // Check if compilation/execution is complete
      if (result.status.id <= 2) {
        // Still processing (In Queue, Processing)
        await new Promise(resolve => setTimeout(resolve, 1000));
        attempts++;
      } else {
        // Processing complete
        break;
      }
    }

    if (!result) {
      throw new Error('Timeout waiting for Judge0 result');
    }

    // Parse the result
    const isAccepted = result.status.id === 3; // Accepted
    const isWrongAnswer = result.status.id === 4; // Wrong Answer
    const isCompileError = result.status.id === 6; // Compile Error
    const isRuntimeError = result.status.id === 11; // Runtime Error

    let message = '';
    let isCorrect = false;

    if (isAccepted) {
      message = '✅ Code executed successfully! Your solution is correct.';
      isCorrect = true;
    } else if (isCompileError) {
      message = `❌ Compilation Error:\n${result.compile_output || 'Unknown compilation error'}`;
    } else if (isRuntimeError) {
      message = `❌ Runtime Error:\n${result.stderr || 'Unknown runtime error'}`;
    } else if (isWrongAnswer) {
      message = `❌ Wrong Answer:\nExpected: ${actualExpectedOutput}\nGot: ${result.stdout}`;
    } else {
      message = `❌ Execution failed: ${result.status.description}`;
    }

    return NextResponse.json({
      success: isCorrect,
      message,
      output: result.stdout || '',
      error: result.stderr || result.compile_output || '',
      status: result.status.description,
      executionTime: result.time,
      memory: result.memory,
    });

  } catch (error) {
    console.error('Judge0 API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        output: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
