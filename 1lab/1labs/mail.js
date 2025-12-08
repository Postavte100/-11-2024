// main.js
console.log("Main.js (body-end) executed");

const persons = require('./persons');

console.log('--- Using for loop ---');
for (let i = 0; i < persons.length; i++) {
  console.log(persons[i]);
}

console.log('--- Using for...of ---');
for (const p of persons) {
  console.log(p);
}

console.log('--- Array properties ---');
console.log('groupName:', persons.groupName);
console.log('teacher:', persons.teacher);
console.log('year:', persons.year);
