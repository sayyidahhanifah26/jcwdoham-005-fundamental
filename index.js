console.log("Hello, World!");
console.log("This is a sample Node.js application.");

// Variable
// store a data value
let message = "Welcome to Node.js programming!";
var name = "Andy";
const AGE = 25;
// AGE = 15 // error: Assignment to constant variable.

let output; // undefined variable

// = assign value
output = "output";

console.log(message);

// const, let vs var
let fruit = "Apple";
// let fruit = "Banana"; // error: Identifier 'fruit' has already been declared

var car = "Toyota";
var car = "Honda"; // no error

console.log(car); // Output: Honda

// Scope {}
console.log(city);
let city = "New York"; // block scope
console.log(country);
var country = "USA"; // global variable

console.log(city); // Output: New York
console.log(country); // Output: USA

{
  // local scope
  let city = "Los Angeles"; // different variable
  var country = "Canada"; // same variable
  console.log(city);
}

console.log(city);
console.log(country); // Output: Canada

// Naming Variable
// 0

let x = 1;
let y = 2;
let my_name = "John Doe";

let myname;
let myName;

// _, cammelCase, PascalCase

// Data Types
// Primitive Data Types
let str = "This is a string"; // String, "", '', ``
let num = 100; // Number, NaN
let isTrue = true; // Boolean, true/false
let undef; // Undefined
let nul = null; // Null

// Non-Primitive Data Types -> Reference Data Types
let obj = { key: "value" };
let arr = [1, 2, 3];

console.log(typeof str); // Output: string
console.log(typeof num); // Output: number
console.log(typeof isTrue); // Output: boolean
console.log(typeof undef); // Output: undefined
console.log(typeof nul); // Output: object
console.log(typeof obj); // Output: object
console.log(typeof arr); // Output: object

let bigIntegerNum = 9007199254741991n; // BigInt
bigIntegerNum = "BigInt";

let isNumber = "42"; // string
isNumber = 42; // number

// 