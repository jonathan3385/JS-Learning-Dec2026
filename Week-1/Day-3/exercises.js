/*
 * Day 8 - BASIC ARRAY METHODS
 * Run from the VS code terminal: node Basic.js
 */

//PURPOSE: creates a small array that students can inspect and process
const colors = ["red", "green", "blue"];

//LOGIC: The array stores three relates strings. Array positions begin at index zero.
console.log("Original colors:", colors);

//PURPOSE: Visit each color and print its index and value.
colors.forEach(function (color, index) {
  console.log(`index ${index}: ${color}`);
});

//LOGIC: forEach() runs the callback once for each item. It is useful when an action is needed for every item.

//PURPOSE: Store numbers that will be transformed into double values.
const numbers = [1, 2, 3, 4];

//LOGIC: map() reads each number and creates a new array from the values returned by its callback.

//PURPOSE: Create a new array containing each number multiplied by two.
const doubleNumbers = numbers.map(function (number) {
  return number * 2;
});

// LOGIC: The callback returns one new value per item. map() collects those returned values in a new array.
console.log("Original numbers:", numbers);
console.log("Double numbers:", doubleNumbers);

// PURPOSE: Store scores so students can practice selecting items that meet a condition.
const scores = [3, 8, 5, 10, 2, 7];

//LOGIC: filter() tests every score and keeps only the values whose callback result is true.

// PURPOSE: Create a new array containing scores greater than 5.
const passingScores = scores.filter(function (score) {
  return score > 5;
});

//LOGIC: filter() keeps an original item when the callback returns true. It does not change the original array.
console.log("All scores:", scores);
console.log("Scores greater than 5:", passingScores);

// PURPOSE: Demonstrate a missing-return bug students commonly make with map().
const brokenMap = numbers.map(function (number) {
  number * 2;
});

//LOGIC: The callback calculates a value but does not return it. map() therefore stores undefined for each item.
console.log("missing-return result:", brokenMap);

//PURPOSE: Correct the missing-return bug by returning the calculated value.
const fixedMap = numbers.map(function (number) {
  return number * 2;
});

//LOGIC: return sends the calculated number back to map(), which places it in the new array.
console.log("Corrected result:", fixedMap);

//PURPOSE: Give students a function to debug against a clear requirement.
function getNumbersGreaterThanFive(values) {
  return values.filter(function (value) {
    return value > 5; // Fixed: requirement says greater than five.
  });
}

//LOGIC: The comparison operator was corrected from < to >. Compare the result with the expected output.

//PURPOSE: Run the challenge with predicatable test data.
const challengeValues = [2, 4, 6, 8, 10];
console.log("Debug challenge - requirementL numbers greater than five.");
console.log("Expected after correction: [6, 8, 10]");
console.log("Current result:", getNumbersGreaterThanFive(challengeValues));

//PURPOSE: Print a repeatable checklist students can use while investigating a bug.
console.log("\n DEBUGGING CHECKLIST");
console.log("1. What should the program do?");
console.log("2. What did it actually do?");
console.log("3. Is the input data correct?");
console.log("4. What value enters the callback?");
console.log("5. Is the condition correct?");
console.log("6. Does the callback return a value when needed?");
console.log("7. Did I test the fix?");

//LOGIC: Debugging uses evidence and repeatable test. Change one thing at a time and verify the result.
