// VARIABLES - containers that store data 

// WAYS TO DECLARE VARIABLES

// let - can be changed later (use this most of the time)
let name = "John";
console.log(name); // "John"

name = "Sara";     // changed
console.log(name); // "Sara"

// const - cannot be changed (use for values that stay the same)
const PI = 3.14159;
console.log(PI); 

PI = 5;
console.log(PI);
// PI = 5; // ERROR -cannot reassign const

// var - old way, avoid using it (has scoping issues)
var oldway = "dont use this";


// WHY NOT VAR?
// var is function scoped, let and const are block scoped

if (true) {
    var leaked = "I leak out";  // accessible outside the block
    let stayed = "I stay in"; // only accessible inside the block
}

console.log(leaked); // works (bad - var leaks)
// console.log(stayed); // ERROR - (good - let stays in block)

// DATA TYPES

// String - text
let greeting = "Hello, world!";
let single = 'single quotes" work too';
let backtick = `backticks allow ${name} inside`; // template literally
console.log(backtick); // "backticks allow Sara inside"

// number - integers and decimals
let age = 25;
let price = 99.99;
let negative = -10;

// boolean - true or false
let isLoggedIn = true;
let isAdmin = false;

// undefined - declared but no value asigned
let x;
console.log(x); // undefined

// null - intentionally empty
let emptyValue = null;
console.log(emptyValue); // null

// typeof - check the type of a value
console.log(typeof greeting); // "string"
console.log(typeof age);      // "number"
console.log(typeof isLoggedIn); //"boolean"
console.log(typeof x);          //"undefined"
console.log(typeof null);       //"object" (known JS bug)


// NAMING RULES
// - must start with letter , $ or_
// - cannot start with a number 
// - case sensitive (name and Name are different)
// - use camelCase for multiple words 

let firstName = "John";   // camelCase (recommended)
let last_name = "Doe";    // snake_case (works but not common in JS)
let $price = 100;         // starts with $
let _temp = "temporary";  // starts with _
// let 1name = "error";   // ERROR - cannot start with number

// TYPE CONVERSION

// string to number
let str = "42";
let num = Number(str);
console.log(num);      // 42
console.log(typeof num);// "num"

let parsed = parseInt("100px"); // extracts number from start 
console.log(parsed);  // 100

let decimal = parseFloat("3.14abc");
console.log(decimal);  // 3.14

// number to string 
let n = 50;
let s = String(n);
console.log(s);   // "50"
console.log(typeof s); // "string"


let s2 = n.toString();
console.log(s2); //"50"

// to boolean
console.log(Boolean(1));     // true
console.log(Boolean(0));     // false
console.log(Boolean("hi"));  // true
console.log(Boolean(""));    // false
console.log(Boolean(null));  // false


// TEMPLATE LITERALS (backticks)
let user = "Ali";
let userAge = 25;

// old way - concentration
console.log("Hello " + user + ", you are " + userAge);

// new way - template literals (easier to read)
console.log(`Hello ${user}, you are ${userAge}`);

// multiline strings
let message = `
  Hello ${user},
  You are ${userAge} years old.
  Welcome!
`;
console.log(message);


// CONST WITH OBJECTS AND ARRAYS
// const prevents reassignment, but object/array contents can change 

const colors = ["red", "blue"];
colors.push("green");       // works - modifying contents
console.log(colors);        // ["red", "blue", "green"]
// colors = ["yellow"];     // ERROR -cannot reassign

const person = { name: "Ali" };
person.name = "Sara";       // works - modifying property
console,log(person);        // { name: "Sara" }
// person = { name: "John" }; // ERROR - cannot reassign


// LET VS CONST - when to use which
// use const by default
// use let only when you know the value will change 

const maxScore = 100;      // never changes, use const
let currentScore = 0;      // will change, use let
currentScore = 50;  


// CHEAT SHEET
// let          - changeable variable (block scoped)
// const        - constant variable (block scoped)
// var          - old way (avoid, function scoped)
// typeof       - check data type 
// Number()     - convert  to number
// String()     - convert to string
// Boolean()    - convert to boolean
// parseInt()   - string to integer
// parseFloat() - string to decimal
// `${var}`     - template literal



