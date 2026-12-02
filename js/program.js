// Страница об образовательной программе: данные берём из файла data/program.json.

fetch("./data/program.json")
  .then(response => response.json())
  .then(showProgram)
  .catch(() => {
    document.getElementById("program-description").textContent = "Не удалось загрузить данные";
  });

function showProgram(data) {
  // Описание программы и ссылка на её сайт
  document.getElementById("program-description").textContent = data.program.description;
  document.getElementById("program-details").textContent = data.program.details;
  document.getElementById("program-link").innerHTML =
    `<a href="${data.program.url}" target="_blank">Сайт образовательной программы</a>`;

  // Карточка на каждого человека: студент, руководитель, менеджер
  const peopleList = document.getElementById("people-list");

  for (const person of data.people) {
    // Ссылки человека собираем в список
    let links = "";
    for (const link of person.links) {
      links += `<li><a href="${link.url}" target="_blank">${link.title}</a></li>`;
    }

    const card = document.createElement("div");
    card.className = "person";
    card.innerHTML = `
      <img src="${person.photo}" alt="${person.name}">
      <div>
        <h3>${person.name}</h3>
        <p>${person.role}</p>
        <p><a href="mailto:${person.email}">${person.email}</a></p>
        <ul>${links}</ul>
      </div>
    `;

    peopleList.appendChild(card);
  }
}
