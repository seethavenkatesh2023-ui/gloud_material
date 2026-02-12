// 1. Number
let age = 16;
let price = 99.99;

// 2. String
let name = "Alex";
let message = 'Hello, JavaScript!';

// 3. Boolean
let isStudent = true;
let isOnline = false;

// 4. Undefined
let score;
console.log(score); // undefined

// 5. Null
let selectedItem = null;

// 6. BigInt
let bigNumber = 123456789012345678901234567890n;

// 7. Symbol
let id = Symbol("userId");

// 8. Object
let person = {
  name: "Alex",
  age: 16,
  isStudent: true
};

// 9. Array (special type of object)
let colors = ["red", "green", "blue"];

// 10. Function (also an object)
function greet() {
  return "Hello!";
}

// Checking data types
console.log(typeof age);        // number
console.log(typeof name);       // string
console.log(typeof isStudent);  // boolean
console.log(typeof score);      // undefined
console.log(typeof selectedItem); // object (JS quirk)