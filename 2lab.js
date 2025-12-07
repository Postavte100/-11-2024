// 1
function average(...numbers) {
  if (numbers.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

console.log('1)', average(1, 2, 3, 4));

// 2
function values(f, low, high) {
  const result = [];
  for (let i = low; i <= high; i++) {
    result.push(f(i));
  }
  return result;
}

function square(x) {
  return x * x;
}

console.log('2)', values(square, 1, 5));

// 3
function callWithContext(obj, callback) {
  callback.call(obj);
}

const person = {
  name: 'Sasha',
  age: 18
};

function birthdayMessage() {
  const date = new Date().toLocaleDateString();
  console.log(`3) Today is ${date}! Happy birthday ${this.name}`);
}

callWithContext(person, birthdayMessage);

// 4
function createCounter(startValue) {
  let value = startValue || 0;
  return {
    increment: function () {
      value++;
    },
    getValue: function () {
      return value;
    }
  };
}

const counter = createCounter(0);
counter.increment();
counter.increment();
console.log('4)', counter.getValue());

// 5
function createGetGreeting() {
  let lastName = null;
  let lastResult = null;

  function getGreeting(name) {
    if (name === lastName) {
      return lastResult;
    }
    lastName = name;
    lastResult = 'Hello ' + name;
    return lastResult;
  }

  return getGreeting;
}

const getGreeting = createGetGreeting();

console.log('5)', getGreeting('Anna'));
console.log('5)', getGreeting('Anna'));
console.log('5)', getGreeting('Oleh'));

// 6
function makeAdder(firstNumber) {
  return function (secondNumber) {
    return firstNumber + secondNumber;
  };
}

const add5 = makeAdder(5);
console.log('6)', add5(10));
console.log('6)', makeAdder(3)(7));

// 7
function createTextChecker(stringsArray) {
  return function (text) {
    return stringsArray.indexOf(text) !== -1;
  };
}

const words = ['apple', 'banana', 'orange'];
const hasWord = createTextChecker(words);

console.log('7)', hasWord('apple'));
console.log('7)', hasWord('kiwi'));

// 8
const capitalizeProperty = (arr, propName) => {
  return arr.map(function (obj) {
    const copy = Object.assign({}, obj);
    const value = copy[propName];
    if (typeof value === 'string' && value.length > 0) {
      copy[propName] = value[0].toUpperCase() + value.slice(1);
    }
    return copy;
  });
};

const users = [
  { name: 'anna', age: 20 },
  { name: 'oleh', age: 18 }
];

const updatedUsers = capitalizeProperty(users, 'name');
console.log('8)', updatedUsers);

// 9
function showInfo(city, country) {
  console.log('9)', this.name + ', ' + this.age + ' years old, from ' + city + ', ' + country);
}

const user = { name: 'Maksym', age: 21 };

showInfo.call(user, 'Kyiv', 'Ukraine');
showInfo.apply(user, ['Lviv', 'Ukraine']);

const showMaksymFromKyiv = showInfo.bind(user, 'Kyiv');
showMaksymFromKyiv('Ukraine');

// 10
function logAndCall(callback, ...args) {
  const time = new Date().toLocaleTimeString();
  console.log('10) Function name:', callback.name || 'anonymous');
  console.log('10) Args:', args);
  console.log('10) Time:', time);
  return callback.apply(null, args);
}

function multiply(a, b) {
  return a * b;
}

const result10 = logAndCall(multiply, 3, 4);
console.log('10) Result:', result10);

// 11
function cacheFor10Seconds(fn) {
  let lastTime = 0;
  let lastArgs = null;
  let lastResult;

  return function (...args) {
    const now = Date.now();

    if (
      lastArgs !== null &&
      now - lastTime <= 10000 &&
      JSON.stringify(args) === JSON.stringify(lastArgs)
    ) {
      console.log('11) from cache');
      return lastResult;
    }

    lastTime = now;
    lastArgs = args;
    lastResult = fn.apply(this, args);
    console.log('11) new call');
    return lastResult;
  };
}

function sum(a, b) {
  return a + b;
}

const cachedSum = cacheFor10Seconds(sum);

console.log('11)', cachedSum(1, 2));
setTimeout(function () {
  console.log('11)', cachedSum(1, 2));
}, 3000);
