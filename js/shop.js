// Каталог: читаем товары из файла data/shop.json и рисуем по карточке на каждый.

const list = document.getElementById("shop-list");

// fetch загружает файл, .json() превращает текст файла в массив объектов
fetch("./data/shop.json")
  .then(response => response.json())
  .then(showProducts)
  .catch(() => {
    list.textContent = "Не удалось загрузить каталог";
  });

function showProducts(products) {
  for (const product of products) {
    const card = document.createElement("li");
    card.className = "card";

    const memories = product.memories.join(" / ");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}, ${product.color}">
      <h3>${product.title}</h3>
      <p class="color-name"><span class="color-swatch" style="background:${product.colorHex}"></span>Цвет: ${product.color}</p>
      <p>${product.text}</p>
      <p>Память: ${memories}</p>
      <p class="price">от ${product.price.toLocaleString("ru-RU")} ₽</p>
      <a class="button" href="./form.html?model=${encodeURIComponent(product.code)}">Заказать</a>
    `;

    list.appendChild(card);
  }
}
