/* 
Developer: Jonathan hernandez. 
(multi-line comment)
 */

// (single-line comment) Day-2 Variables

/* In JavaScript, variables are used to store data values. You can declare variables using var, let, or cont.

** let ** is used to declare variables that have a block scope. let can be reassigned within its block scope. An example of this would be:
*/

let myVariable = 10;    // This is a changeable variable, that I can insert different value as I code. 
myVariable = 20; // This is allowed 

// Explain why?  // This is a changeable variable, that I can insert different value as I code. 

/*

const is used to declare variables that have a block scope and cannot be reassigned. 
const is preferred when you want to create a variable that should not be reassigned.
A const binding cannot be reassigned. Object properties and array elements can still be modified. 

An example of this would be:
*/
//using const in an array

const myArray= [1, 2, 3]; // an Array has brackets *hint*
    // index: 0 1 2 ...
console.log(myArray);

myArray.push(4); // This is allowed.     // .push allows you to insert a new value into the end of the array. 
// myArray = [5, 6, 7]; // Deliberate error: a const binding cannot be reassigned.
//It will display the error in the terminal output: TypeError: Assignment to constant variable.

//using const in a basic variable

const HRPlatoon = 25;

// const HRPlatoon = 12; // This will always result in an error, due to conditions of const not allowing to be reassigned. 
// reassigned (declared again).

// A const declares a variable the same way as let, but it doesn't allow you to reassign it another value. 

/*
var is used to declare variables that have a function scope or global scope if declared outside a function. 
var remains valid JavaScript, but let and const are generally preferred in modern code. 
The reason is that var can lead to unexpected behavior due to its function/global scope.

An example of this would be:
*/
var myVar = 30;
myVar = 22; // This is allowed but why?
var currentYear = 2026;

// Variable declaration examples: 

var name = "John"; // Global Scope being used
var name2 = ["John", "Chris", "Mike", "Sam", "Brandon", "Buddy"];
let age = 35; // Block Scope being used
const country = "USA"; // Block Scope with constant (const) Value.

function ageAccess(birthYear) {
    return currentYear - birthYear; // Approximate age by year.
}

function nameVerify(index) {
    return name2[index]; // Read the array with bracket notation.
}

console.log(ageAccess(2000));
console.log(nameVerify(0));
