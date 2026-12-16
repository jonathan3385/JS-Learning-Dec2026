// A single object.
const student = {
  name: "Alex",
  age: 22,
  course: "JavaScript",
};

const studentProfile = {
  firstName: "Alex",
  lastName: "Smith",
  age: 22,
  course: "JavaScript",
  version: "Full-Stack",
  completedCourses: ["HTML / CSS"],
  nextCourses: ["React", "MySQL", "Python", "GPT"],
};

// Available course and stack values.
const allCourses = [
  "HTML / CSS",
  "JavaScript",
  "React",
  "MySQL",
  "Python",
  "GPT",
];
const allVersions = [
  "Front-end",
  "Back-end",
  "Full-Stack",
  "DevOps",
  "SecDevOps",
  "Cyber",
];

// An array of student objects, with consistent property names.
const sampleStudents = [
  {
    first: "Alex",
    last: "Smith",
    age: 22,
    course: allCourses[1],
    version: allVersions[2],
    completedCourses: [allCourses[0]],
    nextCourses: allCourses.slice(2),
  },
  {
    first: "Taylor",
    last: "Chen",
    age: 19,
    course: allCourses[0],
    version: allVersions[5],
    completedCourses: [],
    nextCourses: allCourses.slice(1),
  },
];

// Access the first and second objects by array index.
console.log(sampleStudents[0].first);
console.log("Hello, " + sampleStudents[0].first + " " + sampleStudents[0].last);
console.log("Hello, " + sampleStudents[1].first + " " + sampleStudents[1].last);
console.log(sampleStudents[1].completedCourses);

sampleStudents.forEach((s) => {
  console.log(
    `${s.first} (${s.version}) is currently in ${s.course}. Next up: ${s.nextCourses[0] || "Graduation!"}`,
  );
});

// Dot and bracket notation.
console.log(student.name);
console.log(student["name"]);
console.log(studentProfile.firstName);

// A separate object array with name and level fields.
const students = [
  { name: "Alex", level: "Beginner" },
  { name: "Sam", level: "Intermediate" },
  { name: "Jordan", level: "Advanced" },
];

console.log(students[0].name);

students.forEach((student) => {
  console.log(student);
  console.log(student.name);
  console.log(student.level);
});
