const container = document.getElementById("products");
const categoriesList = document.getElementById("categories");

const cartIcon = document.querySelector(".cart-icon");
const cartModal = document.querySelector(".cart-modal");
const cartClose = document.querySelector(".cart-close");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products = [];
let currentProduct = null;

// Modal
const modal = document.querySelector(".modal");
const modalImg = document.getElementById("modalImg");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalAddCart = document.getElementById("modalAddCart");
const closeBtn = document.querySelector(".close");

// ===== CART FUNCTIONS =====
function updateCartUI() {
  cartItemsEl.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - $${item.price} <button onclick="removeFromCart(${i})">x</button>`;
    cartItemsEl.appendChild(li);
  });
  cartCountEl.textContent = cart.length;
  cartTotalEl.textContent = total;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  cart.push(product);
  updateCartUI();
}

window.removeFromCart = function (i) {
  cart.splice(i, 1);
  updateCartUI();
};

cartIcon.addEventListener("click", () => cartModal.classList.toggle("hidden"));
cartClose.addEventListener("click", () => cartModal.classList.add("hidden"));

// ===== LOAD PRODUCTS =====
async function loadProducts() {
  try {
    const res = await fetch("products.json");
    products = await res.json();
    displayProducts(products);
    setupCategories(products);
    updateCartUI();
  } catch (err) {
    console.error("Failed to load products:", err);
  }
}

// ===== DISPLAY PRODUCTS =====
function displayProducts(list) {
  container.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <span>${p.name}</span>
      <p>$${p.price}</p>
      <button class="add-cart">Add to Cart</button>
    `;
    container.appendChild(card);

    card.querySelector("img").addEventListener("click", () => showModal(p));
    card
      .querySelector(".add-cart")
      .addEventListener("click", () => addToCart(p));
  });
}

// ===== CATEGORIES =====
function setupCategories(products) {
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  categoriesList.innerHTML = categories.map((c) => `<li>${c}</li>`).join("");
  categoriesList.querySelectorAll("li").forEach((li) => {
    li.addEventListener("click", () => {
      const cat = li.textContent;
      displayProducts(
        cat === "All" ? products : products.filter((p) => p.category === cat)
      );
    });
  });
}

// ===== MODAL =====
function showModal(p) {
  currentProduct = p;
  modal.classList.remove("hidden");
  modalImg.src = p.img;
  modalName.textContent = p.name;
  modalPrice.textContent = "$" + p.price;
  modalDesc.textContent = p.description || "No description available.";
}

closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});
modalAddCart.addEventListener("click", () => {
  if (currentProduct) addToCart(currentProduct);
});

// ===== INIT =====
loadProducts();
