// EXERCISE

// 1: Declare three variables using let, const, and var
// Assign your name , birth year, and country
// Log all three

let name = "Abdulrahman";
const year = 2005;
var country = "Uganda";
console.log(name)
console.log(year)
console.log (country)

// 2:Try to reassign a const variable. What error do u get?
// (uncomment to test, then comment back)


const birth = 2006;
console.log(year)


// 3: Check the typeof for each of these values and log the results:
// 42, "hello", true, undefined, null, [1,2,3], {name:"Ali"}
let hello = "name";
console.log(typeof hello);
let _true = "true";
console.log(typeof true);
let _call = "letter";
console.log(typeof call);
let _null = "nothing";
console.log(typeof null);
let _number = 123;
console.log(typeof number);

// 4: Convert the string "123" to a number, add 7 to it, and log the result
let str = "123";
let num = Number(str + 7);
console.log(num);


// 5:Use template literals to create a message:
// "My name is [name],.I am [age]" years old, and I live in [city]."
// Use variables for name,age, and city

let $name = "Rayah";
let age = 18;
let city = "Gayaza";
let sentence = (`My name is ${name},I am ${age} years old, and I live in ${Gayaza}.`);
console.log(sentence);



// 6: Create a const array called "hobbies" with 3 items
// Add a 4th item using push (this should work)
// Try reasigning hobbies to a new array (this should fail)

const hobbies = ["Soccer","gaming","meditating"];
hobbies.push("Learning");
console.log(hobbies);


// 7: What will these log? Predict first, then run to check:
// console.log(typeof NaN);
// console.log(typeof undefined)
// console.log(typeof null);
// console.log("5" + 3);
// console.log("5" - 3);

// your predictions:
// your code here:
    NaN
    undefined
    null
    53
    2





// 8: Swap the values of two variables without using a third variable
// let a = 10;
// let b = 20;
// after swap; a should be 20, b should be 10

let a = 10;
let b = 20;
a = a+a;
b = a-b;
a = a-b;
console.log(a,b);




let _a = 10;
console.log(a);
 a = 20;
 console.log(a);
 let $b =20;
 console.log(b);
 b = 10;
 console.log(b);