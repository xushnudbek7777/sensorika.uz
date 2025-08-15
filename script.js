document.addEventListener("DOMContentLoaded", () => {
  let username = localStorage.getItem("username");
let password = localStorage.getItem("password");
let role = localStorage.getItem("role");

if (username && password) {
    let auth = document.querySelector(".auth");
    auth.innerHTML = `<b style="color:white">${username}</b>
                      <a class="btn btn-outline-danger " href="./inside.html">Log out</a>`;
}

if (role == 1) {
    let menuItems = document.querySelector(".menuItems");
    let li = document.createElement("li");
    li.classList.add("nav-item");
    li.innerHTML = `<a class="nav-link" href="./adminPanel.html">Admin Panel</a>`;
    menuItems.append(li);
}


  students.forEach(student => {
    let col3 = document.createElement("div");
    col3.classList.add("col-3");
    col3.innerHTML = `
      <div class="card" style="width: 18rem;">
        <img src="${student.rasm}" class="card-img">
        <div class="card-body">
          <h5 class="card-title">${student.fish}</h5>
          <p class="card-text">${student.kurs}</p>
          <a href="sinlePage.html?id=${student.id}" class="btn btn-primary">Batafsil</a>
        </div>
      </div>
    `;
    document.querySelector(".row").append(col3);
  });
})
