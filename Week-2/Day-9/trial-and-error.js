// Day 9 — object methods and arrow functions, corrected.

const person = {
  name: "Alex",
  greet: function () {
    console.log("Hi, " + this.name);
  },
};

// Call the method outside the object declaration.
person.greet(); // Hi, Alex

// Arrow functions do not bind their own this.
// Use a regular function or method shorthand when this must refer to person.

const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter((number) => number % 2 === 0);
const oddNumbers = numbers.filter((number) => number % 2 !== 0);

console.log(evenNumbers); // [2, 4, 6]
console.log(oddNumbers); // [1, 3, 5]
