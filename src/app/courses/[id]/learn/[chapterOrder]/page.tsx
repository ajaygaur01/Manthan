'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Chapter {
  id: number;
  title: string;
  description: string;
  order: number;
  questionType?: string;
  question?: string;
  solution?: string;
  options?: string;
  correctAnswer?: number;
}

interface Course {
  id: number;
  title: string;
  type: string;
  lessons: number;
  rating: string;
  enrolled: string;
  duration: string;
  lastUpdated: string;
  icon: string;
  iconBg: string;
  description?: string;
  chapters: Chapter[];
}

interface ChapterPageProps {
  params: Promise<{
    id: string;
    chapterOrder: string;
  }>;
}

const ChapterPage: React.FC<ChapterPageProps> = ({ params }) => {
  const [course, setCourse] = useState<Course | null>(null);
  const [currentChapter, setCurrentChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');
  const [coinBalance, setCoinBalance] = useState(0);

  const showAlertMessage = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000); // Auto-hide after 5 seconds
  };

  const fetchCoinBalance = async () => {
    try {
      const response = await fetch('/api/coins');
      if (response.ok) {
        const data = await response.json();
        setCoinBalance(data.coinBalance);
      }
    } catch (error) {
      console.error('Error fetching coin balance:', error);
    }
  };

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const resolvedParams = await params;
        const response = await fetch(`/api/courses/${resolvedParams.id}`);
        if (response.ok) {
          const courseData = await response.json();
          console.log('Course data:', courseData);
          console.log('Chapters:', courseData.chapters);
          setCourse(courseData);
          
          // Find the current chapter
          const chapterOrder = parseInt(resolvedParams.chapterOrder);
          const chapter = courseData.chapters.find((ch: Chapter) => ch.order === chapterOrder);
          console.log('Chapter found:', chapter);
          console.log('Question type:', chapter?.questionType);
          setCurrentChapter(chapter || null);
          
          // Set initial code if it's a coding problem
          if (chapter && chapter.questionType === 'coding' && chapter.question) {
            setCode(chapter.question);
          }
        }
      } catch (error) {
        console.error('Error fetching course:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
    fetchCoinBalance(); // Fetch coin balance when component loads
  }, [params]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setTerminalOutput(['🚀 Running code...', '⏳ Please wait...']);
    
    try {
      const response = await fetch('/api/judge0/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: code,
          language: 'python',
          expectedOutput: null, // No validation for run, just execution
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setTerminalOutput([
          '✅ Code executed successfully!',
          '',
          '📊 Execution Results:',
          result.output ? `   Output: ${result.output}` : '   No output produced',
          `   Execution time: ${result.executionTime || 'N/A'}ms`,
          `   Memory used: ${result.memory || 'N/A'}KB`,
          '',
          '💡 Ready to submit? Click the Submit button to validate your answer.'
        ]);
      } else {
        // Check if it's a configuration error
        if (result.status === 'Configuration Error') {
          setTerminalOutput([
            '⚠️ ' + result.message,
            result.output,
            '💡 For now, using simulation mode...',
            '---',
            'Simulated output:',
            code.includes('print') ? 'Hello, World!' : 'Code executed (simulation)',
            'Note: Set up Judge0 API for real code execution'
          ]);
        } else {
          setTerminalOutput([
            '❌ Code execution failed:',
            result.message,
            result.error ? `Error details: ${result.error}` : '',
            result.output ? `Output: ${result.output}` : '',
            '',
            '💡 Fix the errors and try running again.'
          ]);
        }
      }
    } catch (error) {
      setTerminalOutput([
        '⚠️ Judge0 API not available, using simulation...',
        '---',
        'Simulated output:',
        code.includes('print') ? 'Hello, World!' : 'Code executed (simulation)',
        '💡 Set up Judge0 API for real code execution'
      ]);
    }
    
    setIsRunning(false);
  };

  const handleSubmitCode = async () => {
    setIsRunning(true);
    setTerminalOutput(['🚀 Submitting code to Judge0...', '⏳ Please wait...']);
    
    try {
      const response = await fetch('/api/judge0/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code: code,
          language: 'python',
          expectedOutput: currentChapter?.solution || null,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        // Award coins for correct answer
        try {
          const coinResponse = await fetch('/api/coins/award', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              courseId: course?.id,
              chapterId: currentChapter?.id,
              isCorrect: true
            }),
          });
          
          const coinResult = await coinResponse.json();
          setCoinBalance(coinResult.coinBalance); // Update local state
          
          // Show success alert with coin reward
          showAlertMessage(`🎉 Correct Answer! You earned ${coinResult.awarded} coin!`, 'success');
          
          setTerminalOutput([
            '✅ ' + result.message,
            '📊 Execution Results:',
            result.output ? `   Output: ${result.output}` : '   No output produced',
            `   Execution time: ${result.executionTime || 'N/A'}ms`,
            `   Memory used: ${result.memory || 'N/A'}KB`,
            '',
            `💰 ${coinResult.message}`,
            `🪙 Total coins: ${coinResult.coinBalance}`,
            '',
            '🎉 Great job! You completed this exercise.',
            nextChapter 
              ? `Press the → button to continue to: ${nextChapter.title}`
              : '🎊 Congratulations! You completed the course!'
          ]);
        } catch (coinError) {
          // If coin awarding fails, still show success but without coin info
          showAlertMessage('🎉 Correct Answer! Well done!', 'success');
          
          setTerminalOutput([
            '✅ ' + result.message,
            '📊 Execution Results:',
            result.output ? `   Output: ${result.output}` : '   No output produced',
            `   Execution time: ${result.executionTime || 'N/A'}ms`,
            `   Memory used: ${result.memory || 'N/A'}KB`,
            '',
            '🎉 Great job! You completed this exercise.',
            nextChapter 
              ? `Press the → button to continue to: ${nextChapter.title}`
              : '🎊 Congratulations! You completed the course!'
          ]);
        }
      } else {
        // Check if it's a configuration error
        if (result.status === 'Configuration Error') {
          // Award coins for simulation mode success
          try {
            const coinResponse = await fetch('/api/coins/award', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                courseId: course?.id,
                chapterId: currentChapter?.id,
                isCorrect: true
              }),
            });
            
            const coinResult = await coinResponse.json();
            setCoinBalance(coinResult.coinBalance); // Update local state
            
            showAlertMessage(`⚠️ Using simulation mode - You earned ${coinResult.awarded} coin!`, 'info');
            setTerminalOutput([
              '⚠️ ' + result.message,
              result.output,
              '💡 For now, using simulation mode...',
              '---',
              'Simulated validation: ✅ Code looks good!',
              'Note: Set up Judge0 API for real code validation',
              `💰 ${coinResult.message}`,
              `🪙 Total coins: ${coinResult.coinBalance}`,
              '',
              '🎉 Great job! You completed this exercise.',
              nextChapter 
                ? `Press the → button to continue to: ${nextChapter.title}`
                : '🎊 Congratulations! You completed the course!'
            ]);
          } catch (coinError) {
            showAlertMessage('⚠️ Using simulation mode', 'info');
            setTerminalOutput([
              '⚠️ ' + result.message,
              result.output,
              '💡 For now, using simulation mode...',
              '---',
              'Simulated validation: ✅ Code looks good!',
              'Note: Set up Judge0 API for real code validation',
              '🎉 Great job! You completed this exercise.',
              nextChapter 
                ? `Press the → button to continue to: ${nextChapter.title}`
                : '🎊 Congratulations! You completed the course!'
            ]);
          }
        } else {
          // Award no coins for incorrect answer
          try {
            await fetch('/api/coins/award', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                courseId: course?.id,
                chapterId: currentChapter?.id,
                isCorrect: false
              }),
            });
          } catch (coinError) {
            // Ignore coin error for incorrect answers
          }
          
          // Show error alert
          showAlertMessage('❌ Wrong Answer! Try again.', 'error');
          
          setTerminalOutput([
            '❌ ' + result.message,
            '',
            '🔍 Error Details:',
            result.error ? `   ${result.error}` : '   No additional error details',
            result.output ? `   Output: ${result.output}` : '',
            '',
            '💡 Try fixing the errors and submit again.',
            '💡 Check the solution if you need help.'
          ]);
        }
      }
    } catch (error) {
      showAlertMessage('❌ Connection Error!', 'error');
      setTerminalOutput([
        '❌ Failed to submit code to Judge0',
        'Error: ' + (error instanceof Error ? error.message : 'Unknown error'),
        '💡 Please check your internet connection and try again.'
      ]);
    }
    
    setIsRunning(false);
  };

  const handleQuizAnswer = (index: number) => {
    setSelectedAnswer(index);
  };

  const handleSubmitQuiz = async () => {
    if (selectedAnswer !== null && currentChapter?.correctAnswer !== undefined) {
      setQuizSubmitted(true);
      const isCorrect = selectedAnswer === currentChapter.correctAnswer;
      
      if (isCorrect) {
        // Award coins for correct answer
        try {
          const coinResponse = await fetch('/api/coins/award', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              courseId: course?.id,
              chapterId: currentChapter?.id,
              isCorrect: true
            }),
          });
          
          const coinResult = await coinResponse.json();
          setCoinBalance(coinResult.coinBalance); // Update local state
          
          // Show success alert with coin reward
          showAlertMessage(`🎉 Correct Answer! You earned ${coinResult.awarded} coin!`, 'success');
          
          setTerminalOutput([
            '✅ Correct! Well done!',
            '🎉 You got the right answer.',
            `💰 ${coinResult.message}`,
            `🪙 Total coins: ${coinResult.coinBalance}`,
            '',
            nextChapter 
              ? `Press the → button to continue to: ${nextChapter.title}`
              : '🎊 Congratulations! You completed the course!'
          ]);
        } catch (coinError) {
          // If coin awarding fails, still show success but without coin info
          showAlertMessage('🎉 Correct Answer! Well done!', 'success');
          
          setTerminalOutput([
            '✅ Correct! Well done!',
            '🎉 You got the right answer.',
            nextChapter 
              ? `Press the → button to continue to: ${nextChapter.title}`
              : '🎊 Congratulations! You completed the course!'
          ]);
        }
      } else {
        // Award no coins for incorrect answer
        try {
          await fetch('/api/coins/award', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              courseId: course?.id,
              chapterId: currentChapter?.id,
              isCorrect: false
            }),
          });
        } catch (coinError) {
          // Ignore coin error for incorrect answers
        }
        
        showAlertMessage('❌ Wrong Answer! Try again.', 'error');
        setTerminalOutput([
          '❌ Incorrect answer.',
          '💡 Try again or check the solution.',
          'The correct answer was: ' + (currentChapter.correctAnswer + 1)
        ]);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!course || !currentChapter) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Chapter not found</div>
      </div>
    );
  }

  const currentIndex = course.chapters.findIndex(ch => ch.order === currentChapter.order);
  const nextChapter = currentIndex < course.chapters.length - 1 ? course.chapters[currentIndex + 1] : null;
  const prevChapter = currentIndex > 0 ? course.chapters[currentIndex - 1] : null;

  const handleNextChapter = () => {
    if (nextChapter) {
      window.location.href = `/courses/${course.id}/learn/${nextChapter.order}`;
    }
  };

  const handlePrevChapter = () => {
    if (prevChapter) {
      window.location.href = `/courses/${course.id}/learn/${prevChapter.order}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Alert Notification */}
      {showAlert && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 ${
          alertType === 'success' 
            ? 'bg-green-600 text-white' 
            : alertType === 'error' 
            ? 'bg-red-600 text-white' 
            : 'bg-blue-600 text-white'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xl">
                {alertType === 'success' ? '✅' : alertType === 'error' ? '❌' : 'ℹ️'}
              </span>
              <span className="font-medium">{alertMessage}</span>
            </div>
            <button 
              onClick={() => setShowAlert(false)}
              className="ml-4 text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Top Navigation Bar */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="bg-gray-700 rounded-lg px-4 py-2 border border-gray-600">
            <span className="text-white font-bold text-lg">BOOT.DEV</span>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <span className="text-gray-300">Dashboard</span>
            <span className="text-yellow-400">Courses</span>
            <span className="text-gray-300">Training</span>
            <span className="text-gray-300">Pricing</span>
            <span className="text-gray-300">Community</span>
            <span className="text-gray-300">Leaderboard</span>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-3">
            <div className="relative bg-orange-500 rounded p-2">
              <span>🔔</span>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">15</span>
            </div>
            <div className="bg-blue-500 rounded p-2">
              <span>🏆</span>
            </div>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded font-medium">
              Upgrade
            </button>
            <div className="flex items-center space-x-2">
              <div className="text-right text-sm">
                <div>No Role</div>
                <div className="text-gray-400">Level 1</div>
              </div>
              <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-gray-700 rounded px-3 py-1">
              <span className="text-blue-400">🛡️</span>
              <span className="text-white font-bold">0</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-700 rounded px-3 py-1">
              <span className="text-orange-400">🔥</span>
              <span className="text-white font-bold">1</span>
            </div>
            <div className="flex items-center space-x-2 bg-yellow-600 rounded px-3 py-1">
              <span className="text-yellow-200">🪙</span>
              <span className="text-white font-bold">{coinBalance}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>✏️</span>
              <span>🧪</span>
              <span>💎</span>
              <span>👥</span>
            </div>
          </div>
          
          {/* Progress dots */}
          <div className="flex items-center space-x-1">
            {course.chapters.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index < currentChapter.order - 1 
                    ? 'bg-green-500' 
                    : index === currentChapter.order - 1 
                    ? 'bg-yellow-500' 
                    : 'bg-gray-600'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <select className="bg-gray-700 text-white rounded px-3 py-1 text-sm">
              <option>CH1: Introduction</option>
            </select>
            <select className="bg-gray-700 text-white rounded px-3 py-1 text-sm">
              <option>L{currentChapter.order}: {currentChapter.title}</option>
            </select>
            <div className="flex items-center space-x-2">
              <button 
                onClick={handlePrevChapter}
                disabled={!prevChapter}
                className={`rounded p-1 ${
                  prevChapter 
                    ? 'bg-gray-600 hover:bg-gray-500' 
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
              >
                ←
              </button>
              <button 
                onClick={handleNextChapter}
                disabled={!nextChapter}
                className={`rounded p-1 ${
                  nextChapter 
                    ? 'bg-yellow-500 hover:bg-yellow-600 text-black' 
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-screen">
        {/* Left Content Panel */}
        <div className="w-1/2 bg-gray-900 p-6 overflow-y-auto">
          {currentChapter.questionType === 'coding' ? (
            /* Coding Problem Layout */
            <div>
              <h1 className="text-3xl font-bold mb-4">{currentChapter.title}</h1>
              
              <div className="bg-purple-900 rounded-lg p-6 mb-6 flex items-center space-x-4">
                <div className="text-6xl">🐍</div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">The best first programming language</h2>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">Let's Build a Game</h3>
              <p className="text-gray-300 mb-6">{currentChapter.description}</p>

              <h3 className="text-xl font-bold mb-4">📝 Assignment</h3>
              <ol className="text-gray-300 mb-6 space-y-2">
                <li>1. Press the gray ▶ <strong>Run</strong> button to run the code I wrote for you</li>
                <li>2. Press the gold ▶ <strong>Submit</strong> button to run <em>and submit</em> the code</li>
              </ol>

              <p className="text-gray-400 text-sm mb-6">
                Press the <strong>--&gt;</strong> right arrow at the top-right of the screen to go to the next lesson.
              </p>

              <div className="flex justify-center space-x-4">
                <button className="bg-gray-600 hover:bg-gray-500 rounded-full p-3">
                  🔄
                </button>
                <button className="bg-gray-600 hover:bg-gray-500 rounded-full p-3">
                  ⚠️
                </button>
              </div>
            </div>
          ) : (
            /* Quiz Layout */
            <div>
              <h1 className="text-3xl font-bold mb-6">{currentChapter.title}</h1>
              
              <div className="mb-6">
                <p className="text-gray-300 mb-4">
                  <strong>Syntax:</strong> {currentChapter.description}
                </p>

                {/* Code examples */}
                <div className="bg-gray-800 rounded p-4 mb-4 border border-gray-600">
                  <code className="text-green-400">print("hello world")</code>
                  <button className="float-right bg-gray-600 hover:bg-gray-500 p-1 rounded text-xs">📋</button>
                </div>

                <p className="text-gray-300 mb-4">
                  While in a different programming language, like Go, the correct syntax would be:
                </p>

                <div className="bg-gray-800 rounded p-4 mb-6 border border-gray-600">
                  <code className="text-blue-400">fmt.Println("hello world")</code>
                  <button className="float-right bg-gray-600 hover:bg-gray-500 p-1 rounded text-xs">📋</button>
                </div>

                <p className="text-gray-300 mb-4">
                  Syntax errors aren't the <em>only</em> kind of problems you can run into when coding, for example:
                </p>

                <ul className="text-gray-300 mb-4 space-y-2">
                  <li>• <strong>A bug in your logic.</strong> Your code is <em>valid</em>, and will <em>run</em>, but it does something unexpected.</li>
                  <li>• <strong>It's too slow.</strong> Your code is <em>valid</em> and does <em>what's expected</em>, but it does it slowly.</li>
                </ul>

                <p className="text-gray-300 italic mb-6">
                  In this course, we're just concerned with <em>syntax</em> and <em>logic</em> errors. We'll cover <em>performance</em> issues in a later course.
                </p>
              </div>

              <div className="flex justify-center space-x-4">
                <button className="bg-gray-600 hover:bg-gray-500 rounded-full p-3">
                  🔄
                </button>
                <button className="bg-gray-600 hover:bg-gray-500 rounded-full p-3">
                  ⚠️
                </button>
              </div>
            </div>
          )}

          {/* Bottom tabs */}
          <div className="fixed bottom-0 left-0 right-1/2 bg-gray-800 border-t border-gray-700 p-4">
            <div className="flex justify-center space-x-4">
              <button className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded">Boots</button>
              <button className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded">Spellbook</button>
              <button className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded">Community</button>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-1/2 bg-gray-800 flex flex-col h-screen">
          {/* Chapter Progress */}
          <div className="bg-blue-900 text-white p-2 text-sm">
            Chapter {currentChapter.order} of {course.chapters.length}: {currentChapter.title}
            {nextChapter && (
              <div className="text-xs text-blue-300 mt-1">
                Next: {nextChapter.title}
              </div>
            )}
          </div>
          {currentChapter.questionType === 'coding' ? (
            /* Code Editor */
            <div className="flex-1 flex flex-col">
              {/* Code Editor Header */}
              <div className="bg-gray-700 px-4 py-2 border-b border-gray-600 flex items-center justify-between">
                <span className="text-gray-300">🔊</span>
                <div className="flex items-center space-x-2">
                  <button className="text-gray-400 hover:text-white">📤</button>
                  <button className="text-gray-400 hover:text-white">📁</button>
                </div>
              </div>

              {/* Code Editor Area */}
              <div className="flex-1 flex flex-col h-full">
                {/* Line Numbers and Code */}
                <div className="flex-1 flex bg-gray-800 min-h-0 h-96">
                  <div className="bg-gray-700 px-3 py-4 text-gray-500 text-sm font-mono border-r border-gray-600">
                    {code.split('\n').map((_, index) => (
                      <div key={index} className="leading-6">{index + 1}</div>
                    ))}
                  </div>
                  <div className="flex-1 p-4">
                    <textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full h-full bg-transparent text-white font-mono text-sm resize-none focus:outline-none border-none leading-6"
                      spellCheck={false}
                      placeholder="# Write your Python code here...&#10;# Example:&#10;print('Hello, World!')"
                      style={{ 
                        height: '350px',
                        lineHeight: '1.5',
                        tabSize: 2,
                        fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace'
                      }}
                      onKeyDown={(e) => {
                        // Handle Tab key for indentation
                        if (e.key === 'Tab') {
                          e.preventDefault();
                          const target = e.target as HTMLTextAreaElement;
                          const start = target.selectionStart;
                          const end = target.selectionEnd;
                          const newCode = code.substring(0, start) + '  ' + code.substring(end);
                          setCode(newCode);
                          // Set cursor position after the inserted spaces
                          setTimeout(() => {
                            target.selectionStart = target.selectionEnd = start + 2;
                          }, 0);
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Terminal/Output Section */}
                <div className="h-48 bg-gray-900 border-t border-gray-600">
                  <div className="bg-gray-700 px-4 py-2 border-b border-gray-600">
                    <span className="text-gray-300 text-sm">Terminal</span>
                  </div>
                  <div className="p-4 h-40 overflow-y-auto">
                    <div className="font-mono text-sm text-gray-300">
                      <div className="text-green-400">$ python main.py</div>
                      {terminalOutput.length > 0 ? (
                        terminalOutput.map((line, index) => (
                          <div key={index} className="text-white mt-1">{line}</div>
                        ))
                      ) : (
                        <div className="text-gray-500 mt-2">
                          {isRunning ? (
                            <span className="text-yellow-400 animate-pulse">Running...</span>
                          ) : (
                            <span>No output yet. Run your code to see results.</span>
                          )}
                        </div>
                      )}
                      {isRunning && (
                        <div className="text-gray-500 mt-2">
                          <span className="animate-pulse">█</span>
                        </div>
                      )}
                      {terminalOutput.length > 0 && terminalOutput.some(line => line.includes('Press the → button')) && nextChapter && (
                        <div className="mt-4">
                          <button 
                            onClick={handleNextChapter}
                            className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded font-bold"
                          >
                            → Continue to Next Chapter
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Code Editor Footer */}
              <div className="bg-gray-700 px-4 py-3 border-t border-gray-600 flex justify-center space-x-4">
                <button 
                  onClick={handleSubmitCode}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded flex items-center space-x-2 font-bold"
                >
                  <span>▶</span>
                  <span>Submit</span>
                </button>
                <button 
                  onClick={handleRunCode}
                  className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded flex items-center space-x-2"
                >
                  <span>▶</span>
                  <span>Run</span>
                </button>
                <button 
                  onClick={() => setCode('')}
                  className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded flex items-center space-x-2"
                >
                  <span>🗑️</span>
                  <span>Clear</span>
                </button>
                <button 
                  onClick={() => setShowSolution(!showSolution)}
                  className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded flex items-center space-x-2"
                >
                  <span>👁</span>
                  <span>Solution</span>
                </button>
              </div>
            </div>
          ) : (
            /* Quiz Interface */
            <div className="flex-1 flex flex-col">
              <div className="flex-1 p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4">{currentChapter.question}</h3>
                  
                  <div className="space-y-3">
                    {currentChapter.options && JSON.parse(currentChapter.options).map((option: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => handleQuizAnswer(index)}
                        disabled={quizSubmitted}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          selectedAnswer === index
                            ? quizSubmitted 
                              ? selectedAnswer === currentChapter.correctAnswer
                                ? 'bg-green-600 border-green-400 text-white'
                                : 'bg-red-600 border-red-400 text-white'
                              : 'bg-blue-600 border-blue-400 text-white'
                            : quizSubmitted && index === currentChapter.correctAnswer
                            ? 'bg-green-600 border-green-400 text-white'
                            : 'bg-gray-700 border-gray-600 hover:border-gray-500 text-gray-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {selectedAnswer !== null && !quizSubmitted && (
                    <div className="mt-6">
                      <button 
                        onClick={handleSubmitQuiz}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded font-bold"
                      >
                        Submit Answer
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Terminal for Quiz Results */}
              <div className="h-48 bg-gray-900 border-t border-gray-600">
                <div className="bg-gray-700 px-4 py-2 border-b border-gray-600">
                  <span className="text-gray-300 text-sm">Results</span>
                </div>
                <div className="p-4 h-40 overflow-y-auto">
                  <div className="font-mono text-sm text-gray-300">
                    {terminalOutput.length > 0 ? (
                      terminalOutput.map((line, index) => (
                        <div key={index} className="text-white mt-1">{line}</div>
                      ))
                    ) : (
                      <div className="text-gray-500">
                        Select an answer and submit to see results.
                      </div>
                    )}
                    {terminalOutput.length > 0 && terminalOutput.some(line => line.includes('Press the → button')) && nextChapter && (
                      <div className="mt-4">
                        <button 
                          onClick={handleNextChapter}
                          className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded font-bold"
                        >
                          → Continue to Next Chapter
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChapterPage;