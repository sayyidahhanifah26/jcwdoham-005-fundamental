// thisIsANumber can hold any type of value
let thisIsANumber: any = 42;
thisIsANumber = "Now I'm a string!";
thisIsANumber = true;
thisIsANumber = undefined;

// thisIsAString can only hold string values
let thisIsAString: string = "Hello, TypeScript!";

// thisIsABoolean can only hold boolean values
let thisIsABoolean: boolean = false;

// multiple types using union types
let thisIsEither: number | string | boolean;
thisIsEither = 100;
thisIsEither = "Now I'm a string!";
thisIsEither = true;

// String -> "", '', ``
// Build-in methods for strings

let greeting: string = "Hello, World!";
console.log(greeting.toUpperCase()); // "HELLO, WORLD!"
console.log(greeting.includes("World")); // true
console.log(greeting.split(", ")); // ["Hello", "World!"]

// Template Literals -> ``
let guest: string = "Nanda";
let speech: string = `Hello, ${guest}. Welcome to the TypeScript world!`;
console.log(speech);

// Date Type
let currentDate: Date = new Date();
console.log(currentDate);
console.log(currentDate.toDateString());
console.log(currentDate.toLocaleString());
console.log(currentDate.toISOString());
console.log(currentDate.getFullYear());
console.log(currentDate.getMonth() + 1); // Months are zero-based

// Exercise
// 01. Calculate the area of a rectangle
// - create variables for width and height
// - create a variable for area and calculate the area of the rectangle
// - log the area to the console

let widthInMeter: number = 5; // in meter
let heightInMeter: number = 10; // in meter
let areaInSquareMeter: number = widthInMeter * heightInMeter;
console.log(`The area of the rectangle is ${areaInSquareMeter} square meters.`);

// 02. Given a value number in days, convert it to years, months, and days
// assume 1 year = 365 days and 1 month = 30 days

let totalDays: number = 1000;

let years: number = Math.floor(totalDays / 365);
console.log("years", years);

let remainingDaysAfterYears: number = totalDays % 365;
let months: number = Math.floor(remainingDaysAfterYears / 30);
console.log("months", months);

let days: number = remainingDaysAfterYears % 30;
console.log("days", days);
console.log(
  `${totalDays} days is approximately ${years} years, ${months} months, and ${days} days.`
);
