
const products = [
  {
    id: 1,
    name: "Набор розовых шаров",
    category: "balloons",
    price: 3500,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600"
  },
  {
    id: 2,
    name: "Шары с конфетти",
    category: "balloons",
    price: 4200,
    image: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=600"
  },
  {
    id: 3,
    name: "Праздничная гирлянда",
    category: "decor",
    price: 2800,
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600"
  },
  {
    id: 4,
    name: "Декор для стола",
    category: "decor",
    price: 5000,
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600"
  },
  {
    id: 5,
    name: "Подарочная коробка",
    category: "gifts",
    price: 4500,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600"
  },
  {
    id: 6,
    name: "Праздничный набор",
    category: "gifts",
    price: 6500,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"
  },
  {
    id: 7,
    name: "Набор воздушных шаров",
    category: "balloons",
    price: 5500,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600"
  },
  {
    id: 8,
    name: "Украшения для праздника",
    category: "decor",
    price: 3200,
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=600"
  }
];

let cart = [];
let currentFilter = "all";

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const formatPrice = (price) =>
  new Intl.NumberFormat("ru-KZ").format(price) + " ₸";

function renderProducts() {
  const searchInput = document.getElementById("searchInput");
  const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      currentFilter === "all" || product.category === currentFilter;

    const matchesSearch = product.name.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = "<p>Товары не найдены.</p>";
    return;
  }

  productGrid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
        <button class="add-button" data-id="${product.id}">
          В корзину
        </button>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartTotal.textContent = formatPrice(
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Ваша корзина пока пуста.</p>";
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>${formatPrice(item.price)} × ${item.quantity}</p>
      </div>
      <button class="remove-button" data-id="${item.id}">
        Удалить
      </button>
    </div>
  `).join("");
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  const productId = Number(button.dataset.id);
  const product = products.find((item) => item.id === productId);
  const cartItem = cart.find((item) => item.id === productId);

  if (cartItem) {
    cartItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  button.textContent = "Добавлено!";
  setTimeout(() => {
    button.textContent = "В корзину";
  }, 1000);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-button");
  if (!button) return;

  const productId = Number(button.dataset.id);
  cart = cart.filter((item) => item.id !== productId);
  renderCart();
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderProducts();
  });
});

document.querySelectorAll("[data-category]").forEach((card) => {
  card.addEventListener("click", () => {
    currentFilter = card.dataset.category;
    renderProducts();
    document.getElementById("productGrid").scrollIntoView({
      behavior: "smooth"
    });
  });
});

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

const cartOverlay = document.getElementById("cartOverlay");

document.getElementById("openCart").addEventListener("click", () => {
  cartOverlay.classList.add("active");
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", (event) => {
  if (event.target === cartOverlay) {
    cartOverlay.classList.remove("active");
  }
});

const checkoutOverlay = document.getElementById("checkoutOverlay");

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Сначала добавьте товары в корзину.");
    return;
  }

  cartOverlay.classList.remove("active");
  checkoutOverlay.classList.add("active");
});

document.getElementById("closeCheckout").addEventListener("click", () => {
  checkoutOverlay.classList.remove("active");
});

document.getElementById("checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();

  if (!name || !phone) {
    alert("Заполните все поля.");
    return;
  }

  document.getElementById("checkoutMessage").textContent =
    `Спасибо, ${name}! Ваша демонстрационная заявка оформлена. Мы свяжемся с вами по номеру ${phone}.`;

  cart = [];
  renderCart();
  event.target.reset();
});

renderProducts();
renderCart();
