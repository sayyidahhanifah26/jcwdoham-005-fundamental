# JavaScript & TypeScript Fundamentals

Welcome to the JavaScript and TypeScript fundamentals course! This module covers the essential building blocks you need to understand before diving into full-stack web development.

## Table of Contents

1. [Variables](#variables)
2. [Data Types](#data-types)
3. [Type Conversion](#type-conversion)
4. [TypeScript Types](#typescript-types)
5. [Math Operations](#math-operations)
6. [String Methods](#string-methods)
7. [Number Methods](#number-methods)
8. [Date Type](#date-type)

---

## Variables

Variables are containers that store data values. In JavaScript and TypeScript, you can declare variables using `var`, `let`, and `const`.

### JavaScript Variables

```javascript
// var - function scoped (avoid using in modern JavaScript)
var oldWay = "I'm function scoped";

// let - block scoped, can be reassigned
let name = "John";
name = "Jane"; // ✅ This works

// const - block scoped, cannot be reassigned
const age = 25;
// age = 30; // ❌ This will throw an error
```

### Best Practices

- Use `const` by default
- Use `let` when you need to reassign the variable
- Avoid `var` in modern JavaScript

---

## Data Types

JavaScript has several built-in data types:

### Primitive Types

```javascript
// String
let firstName = "Alice";
let lastName = "Smith";
let template = `Hello, ${firstName}!`;

// Number
let integer = 42;
let decimal = 3.14;
let negative = -10;

// Boolean
let isActive = true;
let isComplete = false;

// Undefined
let notDefined;
console.log(notDefined); // undefined

// Null
let emptyValue = null;

// Symbol (ES6+)
let uniqueId = Symbol("id");

// BigInt (ES2020+)
let bigNumber = 123456789012345678901234567890n;
```

### Non-Primitive Types

```javascript
// Object
let person = {
  name: "John",
  age: 30,
  city: "New York",
};

// Array
let fruits = ["apple", "banana", "orange"];
let numbers = [1, 2, 3, 4, 5];

// Function
function greet(name) {
  return `Hello, ${name}!`;
}
```

---

## Type Conversion

Type conversion (or type coercion) is the process of converting one data type to another.

### Implicit Conversion (Automatic)

```javascript
// String concatenation
let result1 = "5" + 3; // "53" (number becomes string)
let result2 = "10" - 5; // 5 (string becomes number)

// Boolean conversion
let result3 = "hello" && 123; // 123
let result4 = "" || "default"; // "default"
```

### Explicit Conversion (Manual)

```javascript
// To String
let num = 123;
let str1 = String(num); // "123"
let str2 = num.toString(); // "123"
let str3 = `${num}`; // "123"

// To Number
let str = "456";
let num1 = Number(str); // 456
let num2 = parseInt(str); // 456
let num3 = parseFloat("45.67"); // 45.67
let num4 = +str; // 456

// To Boolean
let bool1 = Boolean(1); // true
let bool2 = Boolean(0); // false
let bool3 = Boolean("hello"); // true
let bool4 = Boolean(""); // false
```

### Falsy Values

These values are considered `false` in boolean context:

- `false`
- `0`
- `-0`
- `0n` (BigInt)
- `""` (empty string)
- `null`
- `undefined`
- `NaN`

---

## TypeScript Types

TypeScript adds static type checking to JavaScript. Here's how to include types:

### Basic Type Annotations

```typescript
// Primitive types
let name: string = "Alice";
let age: number = 30;
let isStudent: boolean = true;
let data: any = "can be anything";
let nothing: void = undefined;
let never: never; // represents values that never occur
```

---

## Math Operations

JavaScript provides various ways to perform mathematical operations:

### Basic Arithmetic

```javascript
let a = 10;
let b = 3;

console.log(a + b); // 13 (Addition)
console.log(a - b); // 7  (Subtraction)
console.log(a * b); // 30 (Multiplication)
console.log(a / b); // 3.333... (Division)
console.log(a % b); // 1  (Modulus/Remainder)
console.log(a ** b); // 1000 (Exponentiation)
```

### Assignment Operators

```javascript
let x = 10;
x += 5; // x = x + 5  → 15
x -= 3; // x = x - 3  → 12
x *= 2; // x = x * 2  → 24
x /= 4; // x = x / 4  → 6
x %= 5; // x = x % 5  → 1
x **= 3; // x = x ** 3 → 1
```

### Increment and Decrement

```javascript
let count = 5;

// Pre-increment/decrement
console.log(++count); // 6 (increment first, then use)
console.log(--count); // 5 (decrement first, then use)

// Post-increment/decrement
console.log(count++); // 5 (use first, then increment)
console.log(count--); // 6 (use first, then decrement)
```

### Math Object

```javascript
// Constants
console.log(Math.PI); // 3.141592653589793
console.log(Math.E); // 2.718281828459045

// Common methods
console.log(Math.abs(-5)); // 5
console.log(Math.round(4.7)); // 5
console.log(Math.floor(4.7)); // 4
console.log(Math.ceil(4.1)); // 5
console.log(Math.max(1, 5, 3)); // 5
console.log(Math.min(1, 5, 3)); // 1
console.log(Math.pow(2, 3)); // 8
console.log(Math.sqrt(16)); // 4
console.log(Math.random()); // Random number between 0 and 1
```

---

## String Methods

Strings have many built-in methods for manipulation:

### Common String Methods

```javascript
let text = "  Hello, World!  ";

// Length
console.log(text.length); // 17

// Case conversion
console.log(text.toLowerCase()); // "  hello, world!  "
console.log(text.toUpperCase()); // "  HELLO, WORLD!  "

// Trimming whitespace
console.log(text.trim()); // "Hello, World!"
console.log(text.trimStart()); // "Hello, World!  "
console.log(text.trimEnd()); // "  Hello, World!"

// Searching
console.log(text.indexOf("World")); // 9
console.log(text.lastIndexOf("o")); // 10
console.log(text.includes("Hello")); // true
console.log(text.startsWith("  Hello")); // true
console.log(text.endsWith("!  ")); // true

// Extracting
console.log(text.slice(2, 7)); // "Hello"
console.log(text.substring(2, 7)); // "Hello"
console.log(text.substr(2, 5)); // "Hello" (deprecated)

// Replacing
console.log(text.replace("World", "JavaScript")); // "  Hello, JavaScript!  "
console.log(text.replaceAll("l", "L")); // "  HeLLo, WorLd!  "

// Splitting
let words = "apple,banana,orange".split(",");
console.log(words); // ["apple", "banana", "orange"]

// Template literals (ES6)
let name = "Alice";
let age = 25;
let message = `My name is ${name} and I'm ${age} years old.`;
```

### String Conversion

```javascript
// Converting other types to strings
let num = 123;
let bool = true;

console.log(String(num)); // "123"
console.log(num.toString()); // "123"
console.log(`${bool}`); // "true"
```

---

## Number Methods

Numbers also have useful built-in methods:

### Number Methods

```javascript
let num = 123.456789;

// Formatting
console.log(num.toFixed(2)); // "123.46"
console.log(num.toPrecision(5)); // "123.46"
console.log(num.toExponential(2)); // "1.23e+2"

// Parsing
console.log(Number.parseInt("123px")); // 123
console.log(Number.parseFloat("123.45px")); // 123.45

// Checking
console.log(Number.isInteger(123)); // true
console.log(Number.isInteger(123.45)); // false
console.log(Number.isNaN(NaN)); // true
console.log(Number.isFinite(123)); // true
console.log(Number.isFinite(Infinity)); // false

// Constants
console.log(Number.MAX_VALUE); // Largest possible number
console.log(Number.MIN_VALUE); // Smallest positive number
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991
```

### Converting to Numbers

```javascript
// Different ways to convert to numbers
console.log(Number("123")); // 123
console.log(parseInt("123px")); // 123
console.log(parseFloat("123.45px")); // 123.45
console.log(+"123"); // 123 (unary plus operator)

// Handling invalid conversions
console.log(Number("abc")); // NaN
console.log(parseInt("abc")); // NaN
console.log(isNaN(Number("abc"))); // true
```

---

## Date Type

JavaScript's Date object is used for working with dates and times:

### Creating Dates

```javascript
// Current date and time
let now = new Date();
console.log(now);

// Specific date
let specificDate = new Date("2024-01-15");
let anotherDate = new Date(2024, 0, 15); // Year, Month (0-indexed), Day
let fullDate = new Date(2024, 0, 15, 14, 30, 0); // Year, Month, Day, Hour, Minute, Second

// From timestamp
let fromTimestamp = new Date(1642204800000);
```

### Getting Date Components

```javascript
let date = new Date();

console.log(date.getFullYear()); // 2024
console.log(date.getMonth()); // 0-11 (January = 0)
console.log(date.getDate()); // 1-31
console.log(date.getDay()); // 0-6 (Sunday = 0)
console.log(date.getHours()); // 0-23
console.log(date.getMinutes()); // 0-59
console.log(date.getSeconds()); // 0-59
console.log(date.getMilliseconds()); // 0-999
console.log(date.getTime()); // Timestamp in milliseconds
```

### Setting Date Components

```javascript
let date = new Date();

date.setFullYear(2025);
date.setMonth(11); // December (0-indexed)
date.setDate(25);
date.setHours(10);
date.setMinutes(30);
date.setSeconds(0);
```

### Formatting Dates

```javascript
let date = new Date();

console.log(date.toString()); // Full date string
console.log(date.toDateString()); // Date portion only
console.log(date.toTimeString()); // Time portion only
console.log(date.toISOString()); // ISO format
console.log(date.toLocaleDateString()); // Locale-specific date
console.log(date.toLocaleTimeString()); // Locale-specific time

// Custom formatting with options
let options = {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long",
};
console.log(date.toLocaleDateString("en-US", options));
```

### Date Calculations

```javascript
let date1 = new Date("2024-01-01");
let date2 = new Date("2024-01-15");

// Difference in milliseconds
let diff = date2.getTime() - date1.getTime();

// Convert to days
let daysDiff = Math.ceil(diff / (1000 * 60 * 60 * 24));
console.log(daysDiff); // 14

// Adding/subtracting time
let tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

let nextWeek = new Date();
nextWeek.setDate(nextWeek.getDate() + 7);
```

---

## Practice Exercises

Try these exercises to reinforce your learning:

1. **Variables**: Create variables for your personal information using appropriate `const` and `let` keywords.

2. **Type Conversion**: Convert a string "123.45" to a number and then back to a string with 2 decimal places.

3. **TypeScript**: Create an interface for a `Book` object with title, author, pages, and an optional ISBN.

4. **Math**: Calculate the area of a circle given its radius using `Math.PI`.

5. **Strings**: Take a full name string and extract the first and last names separately.

6. **Numbers**: Format a large number (like 1234567.89) to display with commas and 2 decimal places.

7. **Dates**: Calculate your age in days from your birth date to today.

---

## Resources

- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [JavaScript.info](https://javascript.info/)

Happy coding! 🚀
