const productsData = [
  { id: 1, name: "Tie-Dye Lounge Set", price: 150, img: "assets/product-1.jpg" },
  { id: 2, name: "Sunburst Tracksuit", price: 150, img: "assets/product-2.jpg" },
  { id: 3, name: "Retro Red Streetwear", price: 150, img: "assets/product-3.jpg" },
  { id: 4, name: "Urban Sportwear Combo", price: 150, img: "assets/product-4.jpg" },
  { id: 5, name: "Oversized Knit & Coat", price: 150, img: "assets/product-5.jpg" },
  { id: 6, name: "Chic Monochrome Blazer", price: 150, img: "assets/product-6.jpg" }
];

const productsContainer = document.querySelector(".products");
const bundleItemsContainer = document.querySelector(".bundle-items");
const progressText = document.querySelector(".progress-text");
const progressFill = document.querySelector(".progress-fill");
const discountAmount = document.querySelector(".discount-amount");
const subtotalAmount = document.querySelector(".subtotal");
const ctaBtn = document.querySelector(".cta-btn");

let selectedProducts = [];

// Render product cards
productsData.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");
  card.innerHTML = `
    <img src="${product.img}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <p>$${product.price.toFixed(2)}</p>
    <button class="add-btn" data-id="${product.id}">Add to Bundle</button>
  `;
  productsContainer.appendChild(card);
});

// Handle add/remove product from grid
productsContainer.addEventListener("click", e => {
  if (e.target.classList.contains("add-btn")) {
    const id = parseInt(e.target.dataset.id);
    const product = productsData.find(p => p.id === id);

    if (selectedProducts.some(p => p.id === id)) {
      selectedProducts = selectedProducts.filter(p => p.id !== id);
      e.target.textContent = "Add to Bundle";
      e.target.classList.remove("added");
    } else {
      selectedProducts.push({ ...product, qty: 1 }); // initial qty
      e.target.textContent = "Added ✓";
      e.target.classList.add("added");
    }
    updateSidebar();
  }
});

// Update sidebar
function updateSidebar() {
  progressText.textContent = `${selectedProducts.length}/3 items added`;
  progressFill.style.width = `${(selectedProducts.length / 3) * 100}%`;

  bundleItemsContainer.innerHTML = "";
  selectedProducts.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("bundle-item");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <span>${item.name}</span>
      <div class="quantity-controls">
        <button class="qty-btn minus" data-id="${item.id}">-</button>
        <span class="qty">${item.qty}</span>
        <button class="qty-btn plus" data-id="${item.id}">+</button>
      </div>
      <button class="remove-btn" data-id="${item.id}">🗑️</button>
    `;
    bundleItemsContainer.appendChild(div);
  });

  let total = selectedProducts.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = selectedProducts.length >= 3 ? total * 0.3 : 0;
  let subtotal = total - discount;

  discountAmount.textContent = `-$${discount.toFixed(2)}`;
  subtotalAmount.textContent = `$${subtotal.toFixed(2)}`;

  ctaBtn.disabled = selectedProducts.length < 3;
  ctaBtn.classList.toggle("active", selectedProducts.length >= 3);
}

// Handle quantity & removal inside sidebar
bundleItemsContainer.addEventListener("click", e => {
  const id = parseInt(e.target.dataset.id);
  const product = selectedProducts.find(p => p.id === id);

  if (e.target.classList.contains("plus")) {
    product.qty++;
  }
  if (e.target.classList.contains("minus") && product.qty > 1) {
    product.qty--;
  }
  if (e.target.classList.contains("remove-btn")) {
    selectedProducts = selectedProducts.filter(p => p.id !== id);
    const addBtn = document.querySelector(`.add-btn[data-id="${id}"]`);
    if (addBtn) {
      addBtn.textContent = "Add to Bundle";
      addBtn.classList.remove("added");
    }
  }
  updateSidebar();
});

// Log bundle on CTA click
ctaBtn.addEventListener("click", () => {
  console.log("Selected Bundle:", selectedProducts);
  alert("Bundle added! Check console for details.");
});
