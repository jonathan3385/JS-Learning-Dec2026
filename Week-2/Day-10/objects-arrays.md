# Objects and Object Arrays

## Lesson Overview

This lesson introduces JavaScript objects as a way to keep related values together, then combines objects with arrays to represent and work with lists of records. Students use object properties to display information, filter a list, and create simple page content from data.

## Learning Objectives

By the end of the lesson, students should be able to:

- Describe an object as a collection of key-value pairs.
- Create an object and access its properties with dot notation and bracket notation.
- Store multiple objects in an array and access a property on a particular object.
- Use `forEach()` to work with each object in an array.
- Use `filter()` and `map()` to select records and produce a list of values.
- Use object-array data to create and update simple HTML elements.

## Key Concepts

### Objects

An object groups related information into named properties. Each property has a key and a value.

```javascript
let student = {
  name: "Alex",
  age: 22,
  course: "JavaScript",
};
```

In this example, `name`, `age`, and `course` are keys. Their associated values are `"Alex"`, `22`, and `"JavaScript"`.

### Accessing Object Properties

Use dot notation for a property whose name is known:

```javascript
console.log(student.name);
```

Bracket notation uses a string containing the property name:

```javascript
console.log(student["name"]);
```

Both examples access the `name` property and display `"Alex"`.

### Arrays of Objects

An array can hold multiple objects with the same general shape. This is useful when working with lists of students, products, projects, users, or other records.

```javascript
let students = [
  { name: "Alex", level: "Beginner" },
  { name: "Sam", level: "Intermediate" },
  { name: "Jordan", level: "Advanced" },
];
```

Use an array index to get an object, then use a property name to get a value from it:

```javascript
console.log(students[0].name); // Alex
```

Array indexes start at `0`, so `students[0]` refers to the first object.

### Looping Through an Object Array

`forEach()` runs a callback function once for each array item. The callback parameter represents the current object:

```javascript
students.forEach((student) => {
  console.log(student.name);
});
```

The callback parameter can be named to describe each item. Avoid reusing the array's name for the parameter; using a singular name such as `student` makes the code easier to follow.

### Filtering and Transforming Data

`filter()` returns a new array containing the items that pass a condition. `map()` returns a new array made from the result of transforming each item.

```javascript
let users = [
  { name: "Alex", active: true },
  { name: "Sam", active: false },
  { name: "Jordan", active: true },
];

let activeUserNames = users
  .filter((user) => user.active)
  .map((user) => user.name);

console.log(activeUserNames); // ["Alex", "Jordan"]
```

Here, `filter()` keeps the active users, and `map()` extracts each remaining user's name.

