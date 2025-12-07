const persons = require('./persons');

// ------------- TASK 2 -------------


const defaults = { mode: 'test', debugLevel: 'error', logFolder: 'root' };
const userSetting = { mode: 'production', debugLevel: 'trace' };

// 1) Object.assign
const merged1 = Object.assign({}, defaults, userSetting);
console.log('TASK 2 - merged1:', merged1);

// 2) Spread-оператор
const merged2 = { ...defaults, ...userSetting };
console.log('TASK 2 - merged2:', merged2);

// 3) Власна функція
function mergeSettings(base, override) {
  const result = {};
  for (const key in base) {
    result[key] = base[key];
  }
  for (const key in override) {
    result[key] = override[key];
  }
  return result;
}

const merged3 = mergeSettings(defaults, userSetting);
console.log('TASK 2 - merged3:', merged3);


// ------------- TASK 3 -------------
// Для одного person  додаємо тільки читання birthYear

const person = persons[0];

Object.defineProperty(person, 'birthYear', {
  get() {
    const currentYear = new Date().getFullYear();
    return currentYear - this.age;
  },
  enumerable: true,
  configurable: false
});

console.log('TASK 3 - person with birthYear:', person.name, person.birthYear);


// ------------- TASK 4 -------------
// Масиви

const arr1 = [1, 2];
const arr2 = [3, 4];

// 1) concat
const mergedArr1 = arr1.concat(arr2);
console.log('TASK 4 - mergedArr1 (concat):', mergedArr1);

// 2) spread
const mergedArr2 = [...arr1, ...arr2];
console.log('TASK 4 - mergedArr2 (spread):', mergedArr2);

// 3) push + spread (мутує arr1)
const arr3 = [1, 2];
const arr4 = [3, 4];
arr3.push(...arr4);
console.log('TASK 4 - arr3 after push(...arr4):', arr3);


// ------------- TASK 5 -------------
// Перетворити persons у масив рядків 'John from Boston born in 2000'

const personTexts = persons.map(p => {
  // використовуємо або getter birthYear, або рахуємо
  const birthYear = p.birthYear || (new Date().getFullYear() - p.age);
  return `${p.name} from ${p.city} born in ${birthYear}`;
});

console.log('TASK 5 - personTexts:', personTexts);


// ------------- TASK 6 -------------
// вік > 20

const olderThan20 = persons.filter(p => p.age > 20);
console.log('TASK 6 - persons older than 20:', olderThan20);


// ------------- TASK 7 -------------
// Деструктуризація name, city та першого елемента масиву

const personExample = persons[0];
const { name, city } = personExample;
console.log('TASK 7 - destructured name, city:', name, city);

const [firstPerson] = persons;
console.log('TASK 7 - firstPerson from array:', firstPerson);


// ------------- TASK 8 -------------
// getUserData + showUserInfo

function getUserData(userName) {
  const user = persons.find(p => p.name === userName);
  if (!user) {
    throw new Error('Unable to find user');
  }
  return user;
}

function showUserInfo(name) {
  console.log('TASK 8 - Loading');
  try {
    const user = getUserData(name);
    console.log('TASK 8 - user found:', user);
    console.log('TASK 8 - Loading finished');
  } catch (err) {
    console.log('TASK 8 - error:', err.message);
    console.log('TASK 8 - Loading finished');
  }
}

// приклади
showUserInfo('John');
showUserInfo('Unknown');


// ------------- TASK 9 -------------
// Перетворити текстовий фрагмент у масив букв

function stringToLetters(str) {
  return str.split('');
}

console.log('TASK 9 - stringToLetters("Hello"):', stringToLetters('Hello'));


// ------------- TASK 10 -------------
// Відобразити букви слова у зворотному порядку

function reverseWord(word) {
  return word.split('').reverse().join('');
}

console.log('TASK 10 - reverseWord("Hello"):', reverseWord('Hello'));


// ------------- TASK 11 ----------

// ------------- TASK 11 -------------
// Перевірити, чи файл формату ".js"

function isJsFile(filename) {
  return filename.endsWith('.js');
}

console.log('TASK 11 - isJsFile("test.js"):', isJsFile('test.js'));
console.log('TASK 11 - isJsFile("image.png"):', isJsFile('image.png'));


// ------------- TASK 12 -------------
// Перетворити речення на масив слів

function sentenceToWords(sentence) {
  return sentence.trim().split(/\s+/);
}

console.log(
  'TASK 12 - sentenceToWords("Hello world from JS"):',
  sentenceToWords('Hello world from JS')
);


// ------------- TASK 13 -------------
// Замінити певне слово у текстовому фрагменті

function replaceWord(text, fromWord, toWord) {
  return text.replace(fromWord, toWord); // тільки перше входження
}

function replaceWordAll(text, fromWord, toWord) {
  const pattern = new RegExp(fromWord, 'g');
  return text.replace(pattern, toWord);
}

const sampleText = 'Hello world, world is big';

console.log(
  'TASK 13 - replace first "world":',
  replaceWord(sampleText, 'world', 'Earth')
);
console.log(
  'TASK 13 - replace all "world":',
  replaceWordAll(sampleText, 'world', 'Earth')
);

