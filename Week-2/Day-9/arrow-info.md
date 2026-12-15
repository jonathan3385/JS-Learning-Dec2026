# Arrow Functions

---

## What is an Arrow Function?

An arrow function is a shorter way to write a function in JavaScript. It was introduced in ES6 and is commonly used when writing modern JavaScript code.

Arrow functions are especially helpful when you want to write simple, readable code for things like:

- Array methods
- Event handlers
- Short callback functions
- Quick calculations

Instead of writing a full function declaration, you can write a shorter version using `=>`.

### Traditional Function

``` javascript
function add(a, b) {
    return a + b;
}

console.log(add(2, 3)); //5
```

### Arrow Function

``` javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(2, 3)); //5

/* 
    Some Differences are:
    1. function is replaces by const name = ....
    2. The function body is written after the => is placed.
    3. Some people feel that this is a often shorter and easier way to read the code. (Personal Opinions of Devs.)
*/
```
### Attempting to reassign the Arrow Function after being declared a "Const"

```javascript
let add = (x - 3);

// Using the const prior, blocks any attempt for reassignment, verify code with (testing) in console.log/ Terminal
```

```

## Why use Arrow Functions?

Arrow functions are useful because they: 

- reduce code length
- make callback functions easier to read
- Work well with array methods
- Keep code cleaner for simple logic

However, they are not always a perfect replacement for regular functions. One important difference is that arrow functions do not bind their own `this` value the same way normal functions do.\

This means arrow functions are often used in:

- event listeners
- array callbacks
- utility functions
- small reusable operations

Regular functions are still useful when you need their own `this` value or more complex behavior.

```

## Basic Arrow Function Syntax 

The general format is:

```javascript
const functionName = (parameter1, parameter2) => {
    return result;
}
```

If the function only has one expression, you can make it even shorter:

```javascript 
const double = number => number * 2;

console.log(double(5)); // 10
```

This is called an implicit return. The value after the arrow is automatically returned.

### Example

``` javascript
const greet = () => {
    console.log("Hello");
};

greet();
```

