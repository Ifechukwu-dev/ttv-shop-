// ==========================================
// Products Management (Loaded from Database)
// ==========================================
let products = window.serverProducts || [];

// Helper to resolve image paths from the public/images folder
function getImagePath(img) {
  // If the image already looks like a URL or absolute path, return as is
  if (img && (img.startsWith("http") || img.startsWith("/"))) return img;
  // Otherwise assume it's a filename stored in the DB and prepend the images folder
  return `/images/${img}`;
}

// ==========================================
// Cart State
// ==========================================
let cart = [];
const cartCount = document.getElementById("cartCount");
const cartEmpty = document.getElementById("cartEmpty");
const cartItems = document.getElementById("cartItems");

// Load cart from localStorage
function loadCart() {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartUI() {
  const cartFooter = document.getElementById("cartFooter");
  const cartTotal = document.getElementById("cartTotal");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    cartItems.innerHTML = "";
    cartFooter.style.display = "none";
  } else {
    cartEmpty.style.display = "none";
    cartFooter.style.display = "block";

    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${
          item.name
        }" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₦${item.price.toLocaleString()}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateCartQuantity(${
                          item.id
                        }, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${
                          item.id
                        }, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${
                  item.id
                })">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `
      )
      .join("");

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cartTotal.textContent = `₦${total.toLocaleString()}`;
  }
}

// ==========================================
// Initialize on DOM Load
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  loadCart();
  // displayProducts(); // Products are rendered server-side
  updateCartUI();
  initializeEventListeners();
});

// ==========================================
// Display Products
// ==========================================
function displayProducts(filter = null) {
  const productsGrid = document.getElementById("productsGrid");

  let filteredProducts = filter
    ? products.filter((p) => p.category === filter)
    : products;

  productsGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <div class="product-card" onclick="showProductModal(${product.id})">
            <div class="product-image-container">
                <img src="${getImagePath(product.image)}" alt="${
        product.name
      }" class="product-image">
                ${
                  product.badge
                    ? `<span class="product-badge">${product.badge}</span>`
                    : ""
                }
                <div class="product-quick-actions">
                    <button class="quick-action-btn" onclick="event.stopPropagation(); showProductModal(${
                      product.id
                    })" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="quick-action-btn" onclick="event.stopPropagation(); addToCart(${
                      product.id
                    })" title="Add to Cart">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₦${product.price.toLocaleString()}</p>
            </div>
        </div>
    `
    )
    .join("");
}

// ==========================================
// Event Listeners
// ==========================================
function initializeEventListeners() {
  // Header scroll effect
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
  });

  mobileMenuClose.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });

  // Mobile dropdown
  const mobileDropdownToggle = document.querySelector(
    ".mobile-dropdown-toggle"
  );
  if (mobileDropdownToggle) {
    mobileDropdownToggle.addEventListener("click", (e) => {
      e.preventDefault();
      const dropdown = mobileDropdownToggle.nextElementSibling;
      dropdown.classList.toggle("active");
      const icon = mobileDropdownToggle.querySelector("i");
      icon.style.transform = dropdown.classList.contains("active")
        ? "rotate(180deg)"
        : "rotate(0)";
    });
  }

  // Search overlay
  const searchBtn = document.getElementById("searchBtn");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("searchInput");

  searchBtn.addEventListener("click", () => {
    searchOverlay.classList.add("active");
    setTimeout(() => searchInput.focus(), 300);
  });

  searchClose.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
    searchInput.value = "";
    document.getElementById("searchResults").classList.remove("active");
  });

  searchOverlay.addEventListener("click", (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove("active");
      searchInput.value = "";
      document.getElementById("searchResults").classList.remove("active");
    }
  });

  searchInput.addEventListener("input", (e) => {
    performSearch(e.target.value);
  });

  // Cart sidebar
  const cartBtn = document.getElementById("cartBtn");
  const cartSidebar = document.getElementById("cartSidebar");
  const cartClose = document.getElementById("cartClose");

  cartBtn.addEventListener("click", () => {
    cartSidebar.classList.add("active");
  });

  cartClose.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
  });

  // Product modal
  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");

  modalOverlay.addEventListener("click", () => {
    document.getElementById("productModal").classList.remove("active");
  });

  modalClose.addEventListener("click", () => {
    document.getElementById("productModal").classList.remove("active");
  });

  // Newsletter form
  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Thank you for subscribing!");
    newsletterForm.reset();
  });
}

// ==========================================
// Search Functionality
// ==========================================
function performSearch(query) {
  const searchResults = document.getElementById("searchResults");

  if (!query.trim()) {
    searchResults.classList.remove("active");
    return;
  }

  const results = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
  );

  if (results.length === 0) {
    searchResults.innerHTML =
      '<div class="search-result-item"><p>No products found</p></div>';
  } else {
    searchResults.innerHTML = results
      .map(
        (product) => `
            <div class="search-result-item" onclick="showProductModal(${
              product.id
            }); document.getElementById('searchOverlay').classList.remove('active');">
                <img src="${getImagePath(product.image)}" alt="${
          product.name
        }" class="search-result-image">
                <div class="search-result-info">
                    <h4>${product.name}</h4>
                    <p>₦${product.price.toLocaleString()}</p>
                </div>
            </div>
        `
      )
      .join("");
  }

  searchResults.classList.add("active");
}

// ==========================================
// Product Modal
// ==========================================
function showProductModal(productId) {
  const product = products.find((p) => p.id == productId);
  if (!product) return;

  const modal = document.getElementById("productModal");
  const modalBody = document.getElementById("modalBody");

  modalBody.innerHTML = `
        <img src="${getImagePath(product.image)}" alt="${
    product.name
  }" class="modal-image">
        <div class="modal-details">
            <h2>${product.name}</h2>
            <p class="modal-price">₦${product.price.toLocaleString()}</p>
            <p class="modal-description">${product.description}</p>
            <button class="modal-add-cart" onclick="addToCart(${
              product.id
            }); document.getElementById('productModal').classList.remove('active');">
                <i class="fas fa-shopping-bag"></i>
                Add to Cart
            </button>
        </div>
    `;

  modal.classList.add("active");
}

// ==========================================
// Cart Functions
// ==========================================
function addToCart(productId) {
  const product = products.find((p) => p.id == productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id == productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  saveCart();
  updateCartUI();
  showToast("Added to cart!");
}

function updateCartQuantity(productId, change) {
  const item = cart.find((item) => item.id == productId);

  if (item) {
    item.quantity += change;

    if (item.quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    saveCart();
    updateCartUI();
  }
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id != productId);
  saveCart();
  updateCartUI();
}

// ==========================================
// Toast Notification
// ==========================================
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");

  toastMessage.textContent = message;
  toast.classList.add("active");

  setTimeout(() => {
    toast.classList.remove("active");
  }, 3000);
}

// ==========================================
// Smooth Scroll for Internal Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      // Close mobile menu if open
      document.getElementById("mobileMenu").classList.remove("active");
    }
  });
});
