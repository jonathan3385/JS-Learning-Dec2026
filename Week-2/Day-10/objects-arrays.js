// Objects + Object Arrays

  // Objects store related information together {}
  let student = {
    name: "Alex",
    age: 22,
    course: "JavaScript",
  };

  // format needs to be first, last, age, course, version(Type of Stacks), Completed courses:. next course: completed courses should be in a list of sort, same going for next courses.
  //basic version (single-object code) 
  let studentProfile = {
    firstName: "Alex",
    lastName: "Smith",
    age: 22,
    course: "JavaScript", //["HTML / CSS", "JavaScript", "React", "MySQL", "Python", "GPT"]
    version: "Full-Stack", // ["Front-end", "Back-end", "Full-Stack", "DevOps", "SecDevOps", "Cyber"] 
    completedCourses: ["HTML / CSS"],
    nextCourses: ["React", "MySQL", "Python", "GPT"]
  };


  
  // Complex Version (Object Array + Dynamic Logic)

  const allCourses = ["HTML / CSS", "JavaScript", "React", "MySQL", "Python", "GPT"];
  const allVersions = ["Front-end", "Back-end", "Full-Stack", "DevOps", "SecDevOps", "Cyber"];

  let sampleStudents = [
  {
    first: "Alex",
    last: "Smith",
    age: 22,
    course: "JavaScript",
    version: Versions[2], // versions[2] refers Full-Stack]
    completedCourses: allCourses[0],
    nextCourses: allCourses[2][3][4][5]
  },
  {
    first: "Taylor",
    last: "Chen",
    age: 19,
    course: allCourses[0],
    version: version[5], // versions[5] refers Cyber]
    completedCourses: [ ],
    nextCourses: allCourses[1][2][3][4][5],
  }];

  // Accessing data within an Object Array
  console.log(students[0].first); //Alex
  console.log("Hello, " + students[0].first + " " + students[0].last); // Hello, Alex Smith
  console.log("Hello, " + students[1].first + " " + students[1].last); // Hello, Taylor Chen
  
  console.log(students[1].completedCourses);

  students.forEach((s) => {
    console.log(`${s.first} (${s.version}) is currently in ${s.course}. Next up: ${s.nextCourses[4] || "Graduation!"}`);
  });

{
  // Accessing Object Properties
  // Dot notation is the most common method
  // student.name
  console.log(student.name)
  // Bracket notation
  console.log(student['name'])
}

// Real apps rarely use single objects. 
// Most apps often have lists of objects stored in arrays
  let students = [
    { name: "Alex", level: "Beginner" },
    { name: "Sam", level: "Intermediate" },
    { name: "Jordan", level: "Advanced" },
  ];





  // Accessing objects in arrays
  console.log(sampleStudents[0].name)

{
  sampleStudents.forEach(student => {
    console.log(student)
    console.log(student.name)
    console.log(student.level)
  })
} 

// go over this piece of code this weekend and debug and initialize it against 