const usersArr = [];
for (let i = 0; i < 20; i++) {
  usersArr.push({
    firstname: "User" + i,
    lastname: "Lastname" + i,
    score: Math.floor(Math.random() * 100)
  });
}

function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const res = [];
      while (res.length < 10) {
        const r = usersArr[Math.floor(Math.random() * usersArr.length)];
        if (!res.includes(r)) res.push(r);
      }
      resolve(res);
    }, 1000);
  });
}

function getNewUsers() {
  return usersArr.slice(0, 5).map(u => u.firstname);
}
