document.addEventListener("DOMContentLoaded", () => {
      students.forEach(student => {
        if(student.kurs == "Frontend"){
            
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
        }
  });
});    
