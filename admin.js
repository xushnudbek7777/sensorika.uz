document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("name");
  const imgInput = document.getElementById("image");
  const courseInput = document.getElementById("course");
  const addBtn = document.getElementById("addBtn");
  const cardList = document.getElementById("cardList");

  let students = JSON.parse(localStorage.getItem("students")) || [];

  function renderCards() {
    cardList.innerHTML = "";
    students.forEach(student => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${student.image}" alt="Rasm">
        <h3>${student.name}</h3>
        <p>${student.course}</p>
      `;
      cardList.appendChild(card);
    });
  }

  addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const image = imgInput.value.trim();
    const course = courseInput.value.trim();

    if (!name || !image || !course) {
      alert("Iltimos barcha maydonlarni to‘ldiring.");
      return;
    }

    const newStudent = {
      name,
      image,
      course
    };

    students.push(newStudent);
    localStorage.setItem("students", JSON.stringify(students));

    nameInput.value = "";
    imgInput.value = "";
    courseInput.value = "";

    renderCards();
  });

  renderCards();
});
