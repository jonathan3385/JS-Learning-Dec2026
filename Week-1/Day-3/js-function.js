//Developer: Jonathan Hernandez
// Function of JavaScript - Day 3
/*
The normal way to define a function in JavaScript is by using the function keyword followed by the 
function name and parentheses ()

The code block inside the curly braces {} contains the statements that define the function's behavior.
Parentheses() are used to enclose the arguments when calling a function. 

If a function does not require any arguments, you still need to include the parentheses when calling it. 

To call a function, you simply use the function name followed by parentheses (). If the function
requires arguments, you pass them  inside the parentheses.
*/

//Example of Function (simple)

function greet(name) {              //argument (name = "String")
    console.log("Hello, " + name + "!");
}

greet("Chris"); // Output: Hello, Chris!

function currency(money) {
    console.log("$" + money + "USD"); //Library for Symbol and USD abbre. are Location js-function.js 65 (Function Currency (Fetch));
}
currency(3.99); //Output: $3.99USD

/*
Functions can take parameters and return values.
Parameters are inputs to the function, and the return value is the output of the function.
*/
//Example of Parameters and Return Values

function add(a,b) {
    return a + b;
}

function fullName(first, last) {
    return first + " " + last;
}

console.log(add(7, 8));

console.log(fullName("Buddy", "Smith"));

/*

Arguments are the actual values posed to the function when it is called.

*/
//Example:

function section(name) {
    console.log("Good Morning, " + name + "!"); 
}
section("Bravo");  //Output: Good Morning, Bravo!

/* Difference between Parameters and Arguments are the location in which it's used.

Parameters are used in the creation of the function itself i.e Function person(name) {}. // name being the parameter
*/
//example: 
function person(name) {         //The "name" within the parentheses is the parameter.
    console.log("Good Morning, " + name);
    //or
    return "Good Morning" + name;
}

/*
Arguments are used when the function is being called and requires the user to input a value for the parameters (see next line)
i.e console.log(person("John")); & person("John");   //Which "John" would be the argument and used to plug into the parameter inside the
function. 
*/
//example:

console.log(person("Buddy")); //The argument is considered the word "Buddy" in both examples.
// console.log outside of a function, calls for the function to be printed inside the console. Output when there is a return value.
//or
person("Buddy");
// use just the function  will call the function that has a console.log inside of it, if you want to print it.

//Using a function then adding it to another function without having to print it, (console.log in any manner for the first function)
//PEMDAS: 23 ** 2 + 16 - 2 = ?

function pemdas(a, b, c, d) {
    //Exponents
    function exp(a, b) {
        return a ** b;
    }
    function add(c) {
        return exp(a, b) + c; 
    }
    function sub(d) {
        return (add(c) - d);
    }
    console.log(sub(d)); 
    return sub(d);
    //console.log(sub(d));    //console.log will always print at any level within your code..
}

//pemdas(23, 2, 16, 2); //Output: 543

function check() {
    console.log(pemdas(23, 2, 16, 2));
}

check(); 

//function expression     Use of Operators to perform equations

// A function Expression creates a function and stores it in a variable

//Example:
const multiply = function(a, b) {
    return a * b;
}

console.log(multiply(2, 2)); //Output: 4

// Arrow Function

// A arrow function is a shorter way to write a function expression.

const divide = (b, d) => {
    return b / d;
}

/*

As quick comparison, const multiply = function (a, b) { ... }

and

const multiply = (a, b) => { ... } both store a function of a variable.

*/
