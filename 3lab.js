function invokeAfterDelay(fn, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = fn();
      resolve(result);
    }, delay);
  });
}

invokeAfterDelay(() => Math.floor(Math.random() * 11), 1000)
  .then((number) => console.log(number));

function produceRandomAfterDelay(delay) {
  return invokeAfterDelay(() => Math.floor(Math.random() * 11), delay);
}

Promise.all([
  produceRandomAfterDelay(1000),
  produceRandomAfterDelay(1500)
]).then(([a, b]) => {
  console.log(a, b, a + b);
});

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function demoSleep() {
  await sleep(1000);
}
demoSleep();

const usersDB = [
  { id: 0, name: "Іван", age: 19, city: "Київ" },
  { id: 1, name: "Марія", age: 20, city: "Львів" },
  { id: 2, name: "Олег", age: 21, city: "Одеса" },
  { id: 3, name: "Анна", age: 18, city: "Харків" },
];

function getUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = usersDB.find((u) => u.id === id);
      user ? resolve(user) : reject(new Error("User not found"));
    }, 1000);
  });
}

getUser(1)
  .then((user) => console.log(user))
  .catch((err) => console.error(err.message));

function loadUsers(ids) {
  const promises = ids.map((id) => getUser(id));
  return Promise.allSettled(promises).then((results) => {
    const users = [];
    results.forEach((r) => {
      if (r.status === "fulfilled") users.push(r.value);
    });
    return users;
  });
}

loadUsers([0, 1, 5, 3]).then((users) => console.log(users));

function logCall(callback) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(new Date().toLocaleTimeString());
      if (callback) callback();
      resolve();
    }, 1000);
  });
}

logCall(() => console.log("1"))
  .then(() => logCall(() => console.log("2")))
  .then(() => logCall(() => console.log("3")))
  .then(() => logCall(() => console.log("4")));

async function showUsers(ids) {
  console.log("loading");
  try {
    const users = await loadUsers(ids);
    console.log(users);
  } finally {
    console.log("loading finished");
  }
}

showUsers([0, 2, 3]);
showUsers([0, 2, 10]);
