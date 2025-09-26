import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create Python course with comprehensive chapters
  const pythonCourse = await prisma.course.create({
    data: {
      title: "Complete Python Programming Mastery",
      type: "Course",
      lessons: 200,
      rating: "4.9",
      enrolled: "52,847",
      duration: "35 hours",
      lastUpdated: "Sep 2025",
      icon: "🐍",
      iconBg: "bg-yellow-600",
      description: "Master Python programming from absolute beginner to advanced developer. Learn syntax, data structures, algorithms, and build real-world projects.",
      chapters: {
        create: [
          {
            title: "Python Fundamentals",
            description: "Start your Python journey by understanding the language basics, syntax, and how to write your first programs. Learn about Python's philosophy and why it's perfect for beginners.",
            order: 1,
            questionType: "qna",
            question: "What is Python and why is it considered beginner-friendly?",
            options: JSON.stringify([
              "Python is a compiled language that requires complex setup",
              "Python is a high-level, interpreted language with simple syntax",
              "Python is only used for web development",
              "Python is a low-level language similar to C++"
            ]),
            correctAnswer: 1,
            solution: "Python is a high-level, interpreted programming language known for its simple and readable syntax. It's beginner-friendly because:\n\n1. **Simple Syntax**: Python uses indentation instead of braces, making code more readable\n2. **Interpreted Language**: No need to compile before running\n3. **Large Community**: Extensive documentation and support\n4. **Versatile**: Used in web development, data science, AI, automation, and more\n5. **Cross-platform**: Runs on Windows, Mac, Linux"
          },
          {
            title: "Variables and Data Types",
            description: "Master Python's dynamic typing system. Learn about integers, floats, strings, booleans, and how Python automatically handles type conversion. Understand memory management and variable naming conventions.",
            order: 2,
            questionType: "coding",
            question: "Create variables for your personal information (name, age, height, is_student) and display them in a formatted way.",
            solution: "name = 'Alice'\nage = 25\nheight = 5.6\nis_student = True\nprint(f'Name: {name}')\nprint(f'Age: {age} years')\nprint(f'Height: {height} feet')\nprint(f'Student: {is_student}')"
          },
          {
            title: "Control Flow and Loops",
            description: "Learn to make decisions in your code with if-else statements and loops. Master for and while loops, understand break and continue statements, and learn about Python's indentation-based syntax.",
            order: 3,
            questionType: "qna",
            question: "What is the difference between 'break' and 'continue' statements in Python loops?",
            options: JSON.stringify([
              "Both statements do the same thing - exit the loop",
              "break exits the entire loop, continue skips to the next iteration",
              "continue exits the entire loop, break skips to the next iteration",
              "Both statements are used to skip iterations"
            ]),
            correctAnswer: 1,
            solution: "**Break Statement:**\n- Immediately exits the entire loop\n- Used when you want to stop the loop completely\n- Example: Exit loop when a condition is met\n\n**Continue Statement:**\n- Skips the current iteration and continues to the next one\n- Used when you want to skip certain iterations but continue the loop\n- Example: Skip processing for certain values\n\n**Key Difference:**\n- `break` = Stop the entire loop\n- `continue` = Skip current iteration, continue with next"
          },
          {
            title: "Functions and Modules",
            description: "Organize your code with functions and modules. Learn about function parameters, return values, scope, and how to create reusable code. Understand Python's module system and how to import libraries.",
            order: 4,
            questionType: "coding",
            question: "Create a function that calculates the area and perimeter of a rectangle.",
            solution: "def rectangle_info(length, width):\n    area = length * width\n    perimeter = 2 * (length + width)\n    return area, perimeter\n\narea, perimeter = rectangle_info(5, 3)\nprint(f'Area: {area}, Perimeter: {perimeter}')"
          },
          {
            title: "Lists and List Comprehensions",
            description: "Master Python's most versatile data structure. Learn list operations, slicing, methods, and the powerful list comprehension syntax. Understand how lists work internally and when to use them.",
            order: 5,
            questionType: "coding",
            question: "Create a list of numbers 1-20, then create a new list with only the even numbers using list comprehension.",
            solution: "numbers = list(range(1, 21))\neven_numbers = [x for x in numbers if x % 2 == 0]\nprint(even_numbers)"
          },
          {
            title: "Dictionaries and Sets",
            description: "Work with key-value pairs using dictionaries and unique collections with sets. Learn dictionary methods, set operations, and when to use each data structure effectively.",
            order: 6,
            questionType: "qna",
            question: "What are the key differences between lists, dictionaries, and sets in Python?",
            options: JSON.stringify([
              "Lists are unordered, dictionaries are ordered, sets allow duplicates",
              "Lists allow duplicates and are ordered, dictionaries use key-value pairs, sets are unordered and unique",
              "All three data structures work exactly the same way",
              "Lists use keys, dictionaries use indexes, sets use values"
            ]),
            correctAnswer: 1,
            solution: "**Lists:**\n- Ordered collection of items\n- Allows duplicates\n- Mutable (can be changed)\n- Accessed by index\n- Example: [1, 2, 3, 2]\n\n**Dictionaries:**\n- Key-value pairs\n- No duplicate keys\n- Mutable\n- Accessed by key\n- Example: {'name': 'Alice', 'age': 25}\n\n**Sets:**\n- Unordered collection of unique items\n- No duplicates allowed\n- Mutable\n- No indexing\n- Example: {1, 2, 3, 4}"
          },
          {
            title: "File Handling",
            description: "Read from and write to files in Python. Learn about different file modes, error handling, and best practices for file operations. Understand text vs binary files.",
            order: 7,
            questionType: "coding",
            question: "Write a program that reads a text file and counts the number of words.",
            solution: "with open('sample.txt', 'r') as file:\n    content = file.read()\n    word_count = len(content.split())\n    print(f'Number of words: {word_count}')"
          },
          {
            title: "Error Handling",
            description: "Write robust code that handles errors gracefully. Learn about try-except blocks, different exception types, and how to create custom exceptions.",
            order: 8,
            questionType: "qna",
            question: "What is exception handling in Python and why is it important?",
            options: JSON.stringify([
              "Exception handling is used to make code run faster",
              "Exception handling prevents crashes and provides better user experience",
              "Exception handling is only used for debugging",
              "Exception handling makes code more complex"
            ]),
            correctAnswer: 1,
            solution: "**Exception Handling** is a mechanism to handle runtime errors gracefully.\n\n**Why it's important:**\n1. **Prevents crashes**: Program continues running even if errors occur\n2. **Better user experience**: Shows meaningful error messages\n3. **Debugging**: Easier to identify and fix issues\n4. **Robust code**: Handles unexpected situations\n\n**Basic syntax:**\n```python\ntry:\n    # Code that might cause an error\n    result = risky_operation()\nexcept SpecificError:\n    # Handle specific error\nexcept Exception:\n    # Handle any other error\nfinally:\n    # Code that always runs\n```"
          }
        ]
      }
    }
  });

  console.log('Seeded Python course:', pythonCourse);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });