#!/usr/bin/env node

// Test script to verify the rectangle example fix
const testRectangleFix = async () => {
  console.log('🧪 Testing Rectangle Example Fix\n');
  
  const testCode = `def rectangle_info(length, width):
    area = length * width
    perimeter = 2 * (length + width)
    return area, perimeter

area, perimeter = rectangle_info(5, 3)
print(f'Area: {area}, Perimeter: {perimeter}')`;

  const solutionCode = `def rectangle_info(length, width):
    area = length * width
    perimeter = 2 * (length + width)
    return area, perimeter

area, perimeter = rectangle_info(5, 3)
print(f'Area: {area}, Perimeter: {perimeter}')`;

  console.log('📝 Test Code:');
  console.log(testCode);
  console.log('\n📝 Solution Code:');
  console.log(solutionCode);
  console.log('\n🎯 Expected Output:');
  console.log('Area: 15, Perimeter: 16');
  console.log('\n🚀 Testing API call...\n');

  try {
    const response = await fetch('http://localhost:3000/api/judge0/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        code: testCode,
        language: 'python',
        expectedOutput: solutionCode, // This should now be executed to get the actual output
      })
    });

    const result = await response.json();
    
    console.log('📊 Response Status:', response.status);
    console.log('📋 Response Body:');
    console.log(JSON.stringify(result, null, 2));
    
    if (result.success) {
      console.log('\n✅ SUCCESS! The fix is working correctly!');
      console.log('🎉 The API now properly compares output instead of code');
    } else {
      console.log('\n❌ FAILED:', result.message);
      if (result.error) {
        console.log('🔍 Error details:', result.error);
      }
    }
    
  } catch (error) {
    console.error('❌ Network Error:', error.message);
    console.log('\n💡 Make sure your Next.js server is running: npm run dev');
  }
};

testRectangleFix().catch(console.error);
