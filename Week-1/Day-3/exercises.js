// Day 3 - Function Exercises
// Developer: Jonathan Hernandez

// 1. Function without parameters
function sayHello() {
  console.log("Hello, world!");
}

sayHello();

// 2. Function with one parameter
function greet(name) {
  console.log("Hello, " + name + "!");
}

greet("Jonathan");

// 3. Return the sum
function add(a, b) {
  return a + b;
}

console.log(add(5, 7));

// 4. Return the square
function square(num) {
  return num * num;
}

console.log(square(4));

// 5. Return the array length
function getLength(arr) {
  return arr.length;
}

const users = ["Betty", "Dave", "Clarence", "Lucile", "Robert"];
const numbers = [8, 9, 10, 11, 13, 20];

console.log(getLength(users));
console.log(getLength(numbers));

// 6. Combine first and last names
function getFullName(firstName, lastName) {
  return firstName + " " + lastName;
}

console.log(getFullName("Alice", "Smith"));

// 7. Multiply three numbers
function multiply(x, y, z) {
  return x * y * z;
}

console.log(multiply(2, 3, 4));

// 8. Troubleshooting a function
function showMessage(msg) {
  console.log(msg);
}

showMessage("Hello there");

// 9. Print a favorite color
function favoriteColor(color) {
  console.log("My favorite color is " + color);
}

favoriteColor("blue");

// 10. Double a number
function double(number) {
  return number * 2;
}

const result = double(10);
console.log(result);
