const deliveryOptions = document.querySelectorAll('input[name="delivery_type"]');
const addressField = document.getElementById("address-field");
const addressInput = addressField.querySelector('input[name="address"]');

function updateAddressVisibility() {
  const isPickup = document.querySelector('input[name="delivery_type"]:checked').value === "pickup";
  addressField.hidden = isPickup;
  addressInput.disabled = isPickup;
}

deliveryOptions.forEach(option => {
  option.addEventListener("change", updateAddressVisibility);
});
updateAddressVisibility();

fetch("./data/shop.json")
  .then(response => response.json())
  .then(products => {
    const modelSelect = document.getElementById("model-color");
    const memorySelect = document.getElementById("memory");

    modelSelect.innerHTML = products.map(product =>
      `<option value="${product.code}">${product.title} — ${product.color}</option>`
    ).join("");

    function updateMemories() {
      const product = products.find(item => item.code === modelSelect.value);
      if (!product) return;

      memorySelect.innerHTML = product.memories.map(memory =>
        `<option value="${memory}">${memory}</option>`
      ).join("");
    }

    const requestedModel = new URLSearchParams(window.location.search).get("model");
    if (requestedModel && products.some(product => product.code === requestedModel)) {
      modelSelect.value = requestedModel;
    }

    modelSelect.addEventListener("change", updateMemories);
    updateMemories();
  })
  .catch(error => {
    console.error("Не удалось загрузить товары:", error);
  });
