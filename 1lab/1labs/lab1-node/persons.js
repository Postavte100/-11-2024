const persons = [
  { name: 'John',  age: 23, city: 'Boston' },
  { name: 'Alice', age: 30, city: 'New York' },
  { name: 'Bob',   age: 19, city: 'Chicago' },
  { name: 'Emma',  age: 21, city: 'Seattle' },
  { name: 'Mark',  age: 25, city: 'San Francisco' },
];

// додаткові властивості масиву
persons.groupName = 'A';
persons.teacher   = 'Joan Doe';
persons.year      = 2023;

// експортуємо, якщо це Node.js модуль
module.exports = persons;




