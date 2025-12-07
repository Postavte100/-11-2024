let loadedUsers = [];
let table;
let editMode = false;

function init() {
  const root = document.getElementById("main");

  const header = document.createElement("div");
  header.id = "header";

  const main = document.createElement("div");
  main.id = "mainBlock";

  const footer = document.createElement("div");
  footer.id = "footer";

  const left = document.createElement("div");
  left.id = "leftPanel";

  const cont = document.createElement("div");
  cont.id = "content";

  const right = document.createElement("div");
  right.id = "rightPanel";

  const l1 = document.createElement("div");
  const l2 = document.createElement("div");
  const l3 = document.createElement("div");
  l1.className = "loader";
  l2.className = "loader";
  l3.className = "loader";
  left.append(l1);
  cont.append(l2);
  right.append(l3);

  main.append(left, cont, right);
  root.append(header, main, footer);

  const btns = ["User Rating", "News", "Contacts", "About"];
  btns.forEach(t => {
    const b = document.createElement("button");
    b.innerText = t;
    b.onclick = () => {
      cont.innerHTML = "<h2>" + t + "</h2>";
    };
    header.append(b);
  });

  const curr = document.createElement("div");
  const newUsers = document.createElement("div");

  curr.id = "currUsers";
  newUsers.id = "newUsers";

  curr.innerText = "Current users: 0";
  newUsers.innerText = "New users: " + getNewUsers().join(", ");

  footer.append(curr, newUsers);

  setTimeout(() => {
    cont.innerHTML = "";
    const msg = document.createElement("div");
    msg.innerText = "No users";
    const btn = document.createElement("button");
    btn.innerText = "Get Users";
    btn.onclick = loadUsers;
    cont.append(msg, btn);
  }, 1000);

  setTimeout(() => {
    left.innerHTML = "";
    const input = document.createElement("input");
    input.id = "searchInput";
    const btn = document.createElement("button");
    btn.innerText = "Search";
    btn.onclick = () => searchRows(input.value);
    left.append(input, btn);
  }, 1000);

  setTimeout(() => {
    right.innerHTML = "";
    const sum = document.createElement("div");
    sum.id = "sumScores";
    sum.innerText = "Score Sum: 0";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.id = "editTable";
    cb.onchange = toggleEdit;
    const lbl = document.createElement("label");
    lbl.innerText = "Edit table";
    lbl.htmlFor = "editTable";
    right.append(sum, cb, lbl);
  }, 1000);
}

function loadUsers() {
  const cont = document.getElementById("content");
  cont.innerHTML = "";
  const loader = document.createElement("div");
  loader.className = "loader";
  cont.append(loader);

  fetchUsers().then(users => {
    loadedUsers = users;
    renderTable();
    updateFooter();
    updateSum();
  });
}

function renderTable() {
  const cont = document.getElementById("content");
  cont.innerHTML = "";
  table = document.createElement("table");

  const header = document.createElement("tr");
  const th1 = document.createElement("th");
  th1.innerText = "Lastname";
  th1.onclick = sortTable;
  const th2 = document.createElement("th");
  th2.innerText = "Firstname";
  const th3 = document.createElement("th");
  th3.innerText = "Score";

  header.append(th1, th2, th3);
  if (editMode) {
    const th4 = document.createElement("th");
    th4.innerText = "Delete";
    header.append(th4);
  }
  table.append(header);

  loadedUsers.forEach((u, i) => {
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    const td2 = document.createElement("td");
    const td3 = document.createElement("td");

    td1.innerText = u.lastname;
    td2.innerText = u.firstname;
    td3.innerText = u.score;

    tr.append(td1, td2, td3);

    if (editMode) {
      const td4 = document.createElement("td");
      const btn = document.createElement("button");
      btn.innerText = "Delete";
      btn.onclick = () => {
        loadedUsers.splice(i, 1);
        renderTable();
        updateSum();
      };
      td4.append(btn);
      tr.append(td4);
    }

    table.append(tr);
  });

  cont.append(table);
}

function updateFooter() {
  document.getElementById("currUsers").innerText = "Current users: " + loadedUsers.length;
}

function searchRows(text) {
  const rows = table.getElementsByTagName("tr");
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i].innerText.toLowerCase();
    rows[i].style.background = r.includes(text.toLowerCase()) ? "yellow" : "";
  }
}

function updateSum() {
  const s = loadedUsers.reduce((a, b) => a + b.score, 0);
  document.getElementById("sumScores").innerText = "Score Sum: " + s;
}

function toggleEdit(e) {
  editMode = e.target.checked;
  renderTable();
}
