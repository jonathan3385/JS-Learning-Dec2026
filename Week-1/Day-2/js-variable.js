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
const can be reassigned only if it is a n object or array, but the reference itself cannot be changed. 

An example of this would be:
*/
//using const in an array

const myArray= [1, 2, 3]; // an Array has brackets *hint*
    // index: 0 1 2 ...
console.log(myArray);

myArray.push(4); // This is allowed.     // .push allows you to insert a new value into the end of the array. 
myArray = [5, 6, 7] ; //This will throw an error.. but why?
//It will display the error in the terminal output: TypeError: Assignment to constant variable.

//using const in a basic variable

const HRPlatoon = 25;

// const HRPlatoon = 12; // This will always result in an error, due to conditions of const not allowing to be reassigned. 
// reassigned (declared again).

// A const declares a variable the same way as let, but it doesn't allow you to reassign it another value. 

/*
var is used to declare variables that have a function scope or global scope if declared outside a function. 
var is deprecated in modern JavaScript in favor of let and const. 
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

function ageAccess() {
    Access = myVar - currentYear ;
    console.log(ageAccess);
}
function nameVerify () {
    verification = name2(user.input) //user.input is only (0-5) use index as ID#..
    console.log(nameVerify);
}


