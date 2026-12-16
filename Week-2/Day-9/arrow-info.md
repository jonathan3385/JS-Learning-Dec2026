# Day 9 - Arrow Functions

Developer: Jonathan Hernandez

## What are Arrow Functions?

Arrow functions provide a shorter syntax for writing JavaScript
functions. They were introduced in ES6.

## 1. Traditional Function

```javascript
function add(a, b) {
  return a + b;
}
```

## 2. Arrow Function

```javascript
const add = (a, b) => {
  return a + b;
};
```

## 3. Implicit Return

When an arrow function contains a single expression,
the return keyword and curly braces can be omitted.

```javascript
const add = (a, b) => a + b;
```

## 4. Single Parameter

Parentheses are optional with a single parameter.

```javascript
const double = (number) => number * 2;
```

## 5. No Parameters

```javascript
const greet = () => console.log("Hello!");
```

## 6. Arrow Functions with Array Methods

### map()

Creates a new array containing transformed values.

```javascript
const numbers = [1, 2, 3, 4];
const doubled = numbers.map((number) => number * 2);
```

### filter()

Creates a new array containing elements that meet a condition.

```javascript
const evenNumbers = numbers.filter((number) => number % 2 === 0);
```

### forEach()

Executes a function for each element in an array.

```javascript
numbers.forEach((number) => console.log(number));
```

## 7. Understanding the this Keyword

Arrow functions do not have their own this binding.
They inherit this from their surrounding scope.

Regular object methods are preferred when this needs
to reference the object calling the method.

```javascript
const person = {
  name: "Alex",
  greet() {
    console.log("Hi, " + this.name);
  },
};

person.greet();
```

## Key Takeaways

- Arrow functions provide shorter syntax.
- Implicit returns work with single expressions.
- They are useful with array methods.
- Arrow functions do not have their own this binding.
- Arrow functions cannot be used as constructors.
