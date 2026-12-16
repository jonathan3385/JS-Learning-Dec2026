// Day 9 — arrow-function practice reconstructed from your arrow-info.md.

// Traditional function
function addTraditional(a, b) {
  return a + b;
}
console.log(addTraditional(2, 3)); // 5

// Arrow function with explicit return
const add = (a, b) => {
  return a + b;
};
console.log(add(2, 3)); // 5

// Single-expression arrow function (implicit return)
const double = (number) => number * 2;
console.log(double(5)); // 10

// No parameters
const greet = () => console.log("Hello!");
greet();

// Array callbacks
const numbers = [1, 2, 3, 4, 5, 6];
const doubledNumbers = numbers.map((number) => number * 2);
const evenNumbers = numbers.filter((number) => number % 2 === 0);
const oddNumbers = numbers.filter((number) => number % 2 !== 0);
console.log(doubledNumbers); // [2, 4, 6, 8, 10, 12]
console.log(evenNumbers); // [2, 4, 6]
console.log(oddNumbers); // [1, 3, 5]
numbers.forEach((number, index) => {
  console.log(index, number);
});

// A regular object method gets this from the object used to call it.
const person = {
  name: "Alex",
  greet() {
    console.log("Hi, " + this.name);
  },
};
person.greet(); // Hi, Alex
