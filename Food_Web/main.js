
// ===============================
// SWIPER INITIALIZATION
// ===============================
var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

// ===============================
// DOM ELEMENTS
// ===============================
const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const cardList = document.querySelector('.card-list');

const hamburger = document.querySelector('.hamburger'); 
const mobileMenu = document.querySelector('.mobile-menu'); 
const bars = document.querySelector('.fa-bars');

const signinBtn = document.getElementById('signinBtn');
const signinModal = document.getElementById('signinModal');
const closeSigninBtn = document.querySelector('.close-signin');
const signinForm = document.getElementById('signinForm');

let productList = [];
let cartProduct = [];

// ===============================
// CART TOGGLE
// ===============================
cartIcon.addEventListener('click', () => {
  cartTab.classList.add('cart-tab-active');
  bars.classList.add('fa-xmark');
});

closeBtn.addEventListener('click', () => {
  cartTab.classList.remove('cart-tab-active');
  bars.classList.remove('fa-xmark');
});

// ===============================
// MOBILE MENU
// ===============================
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('mobile-menu-active');
});

// ===============================
// UPDATE CART TOTALS
// ===============================
const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;

  document.querySelectorAll('.item').forEach(item => {
    const quantity = parseInt(item.querySelector('.quantity-value').textContent);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('₱','')) || 0;

    totalPrice += price;
    totalQuantity += quantity;
  });

  cartTotal.textContent = `₱${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
};

// ===============================
// TOAST
// ===============================
const showToast = (message) => {
  const toast = document.createElement('div');
  toast.classList.add('toast-notif');
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show-toast'), 10);
  setTimeout(() => {
    toast.classList.remove('show-toast');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
};

// ===============================
// ADD TO CART
// ===============================
const addToCart = (product) => {
  const existingProduct = cartProduct.find(item => item.id === product.id);
  if (existingProduct) {
    alert('Food is already in your cart!');
    return;
  }

  cartProduct.push(product);

  let quantity = 1;
  let price = parseFloat(String(product.price).replace('₱','')) || 0;

  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  cartItem.innerHTML = `
    <div class="item-image">
      <img src="${product.image}">
    </div>
    <div class="detail">
      <h4>${product.name}</h4>
      <h4 class="item-total">₱${(price * quantity).toFixed(2)}</h4>
    </div>
    <div class="flex">
      <a href="#" class="quantity-btn minus"><i class="fa-solid fa-minus"></i></a>
      <h4 class="quantity-value">${quantity}</h4>
      <a href="#" class="quantity-btn plus"><i class="fa-solid fa-plus"></i></a>
    </div>
  `;

  cartList.appendChild(cartItem);
  updateTotals();

  const plusBtn = cartItem.querySelector('.plus');
  const minusBtn = cartItem.querySelector('.minus');
  const quantityValue = cartItem.querySelector('.quantity-value');
  const itemTotal = cartItem.querySelector('.item-total');

  plusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `₱${(price * quantity).toFixed(2)}`;
    updateTotals();
  });

  minusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `₱${(price * quantity).toFixed(2)}`;
      updateTotals();
    } else {
      cartItem.remove();
      cartProduct = cartProduct.filter(item => item.id !== product.id);
      updateTotals();
    }
  });
};

// ===============================
// SHOW PRODUCTS
// ===============================
const showCards = () => {
  cardList.innerHTML = "";
  productList.forEach(product => {
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');

    orderCard.innerHTML = `
      <div class="card-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <h4>${product.name}</h4>
      <h4 class="price">${product.price}</h4>
      <a href="#" class="btn card-btn">Add to cart</a>
    `;

    cardList.appendChild(orderCard);

    orderCard.querySelector('.card-btn').addEventListener('click', (e) => {
      e.preventDefault();
      addToCart(product);
      showToast(`${product.name} added to cart!`);
    });
  });
};

// ===============================
// LOAD PRODUCTS
// ===============================
const loadProducts = async () => {
  let defaultProducts = [];

  try {
    const res = await fetch('./products.json');
    if (!res.ok) throw new Error('Products file not loaded');
    defaultProducts = await res.json();
  } catch (err) {
    console.warn('Could not fetch products.json', err);
  }

  const adminItemsJson = localStorage.getItem('adminProducts');
  let adminProducts = [];

  try {
    adminProducts = adminItemsJson ? JSON.parse(adminItemsJson) : [];
  } catch (e) {
    adminProducts = [];
  }

  const map = new Map();
  defaultProducts.forEach(p => map.set(String(p.id), p));
  adminProducts.forEach(p => map.set(String(p.id), p));

  productList = Array.from(map.values());
  showCards();
};

// ===============================
// INIT
// ===============================
loadProducts();

// ===============================
// SIGN-IN MODAL
// ===============================
const openSignin = () => {
  signinModal.classList.add('show-signin');
  signinModal.setAttribute('aria-hidden', 'false');
  document.getElementById('signinUser').focus();
};

const closeSignin = () => {
  signinModal.classList.remove('show-signin');
  signinModal.setAttribute('aria-hidden', 'true');
};

signinBtn.addEventListener('click', (e) => {
  e.preventDefault();
  openSignin();
});

closeSigninBtn.addEventListener('click', closeSignin);

signinModal.addEventListener('click', (e) => {
  if (e.target === signinModal) closeSignin();
});

signinForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const user = document.getElementById('signinUser').value.trim();
  const pass = document.getElementById('signinPass').value;

  if (user === 'admin' && pass === '1234') {
    localStorage.setItem('isAdmin', 'true');
    showToast('Signed in as admin');
    window.location.href = 'admin-dashboard.html';
  } else {
    alert('Invalid credentials');
  }
});


// ===============================
// CHECKOUT FORM
// ===============================


const checkoutBtn = document.querySelector('.checkout-btn');

checkoutBtn.addEventListener('click', (e) => {
  e.preventDefault();
  if(cartProduct.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  // Create checkout modal
// Create checkout modal
const checkoutModal = document.createElement('div');
checkoutModal.classList.add('checkout-modal', 'show-checkout');
checkoutModal.innerHTML = `
  <div class="checkout-box">
    <h2>Checkout Form</h2>
    <form id="checkoutForm" class="checkout-form">
      <label>Name
        <input type="text" name="name" required>
      </label>
      <label>Address
        <input type="text" name="address" required>
      </label>
      <label>Contact Number
        <input type="tel" name="contact" required>
      </label>
      <div class="form-actions">
        <button type="button" class="btn close-checkout">Close</button>
        <button type="submit" class="btn">Submit</button>
      </div>
    </form>
  </div>
`;
document.body.appendChild(checkoutModal);

// ⭐ ADD THIS AFTER APPENDING MODAL
const contactInput = checkoutModal.querySelector('input[name="contact"]');
contactInput.addEventListener('input', () => {
  contactInput.value = contactInput.value.replace(/\D/g, ''); // only numbers
});


  // Close modal
  checkoutModal.querySelector('.close-checkout').addEventListener('click', () => {
    checkoutModal.remove();
  });

  // Handle form submit
  const checkoutForm = document.getElementById('checkoutForm');
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(checkoutForm);
    const customer = {
      name: formData.get('name'),
      address: formData.get('address'),
      contact: formData.get('contact')
    };

    // Generate receipt
    generateReceipt(customer);

    // Remove checkout modal
    checkoutModal.remove();

    // Clear cart
    cartProduct = [];
    cartList.innerHTML = '';
    updateTotals();
  });
});

// ===============================
// GENERATE RECEIPT
// ===============================
function generateReceipt(customer) {
  const receiptModal = document.createElement('div');
  receiptModal.classList.add('checkout-modal', 'show-checkout'); // reuse modal styling
  let itemsHTML = '';
  let totalPrice = 0;

  cartProduct.forEach(item => {
    const price = parseFloat(String(item.price).replace('₱','')) || 0;
    itemsHTML += `
      <div class="receipt-row">
        ${item.name} x ${item.quantity || 1} - ₱${(price * (item.quantity || 1)).toFixed(2)}
      </div>
    `;
    totalPrice += price * (item.quantity || 1);
  });

  receiptModal.innerHTML = `
    <div class="checkout-box">
      <h2>Receipt</h2>
      <p><strong>Name:</strong> ${customer.name}</p>
      <p><strong>Address:</strong> ${customer.address}</p>
      <p><strong>Contact:</strong> ${customer.contact}</p>
      <div class="receipt-items">
        ${itemsHTML}
      </div>
      <h3 class="receipt-total">Total: ₱${totalPrice.toFixed(2)}</h3>
      <div class="form-actions">
        <button class="btn close-checkout">Close</button>
        <button class="btn" onclick="window.print()">Print</button>
      </div>
    </div>
  `;
  document.body.appendChild(receiptModal);

  // Close receipt
  receiptModal.querySelector('.close-checkout').addEventListener('click', () => {
    receiptModal.remove();
  });
}
/// ===============================
// ADMIN MODE DETECTION
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const params = new URLSearchParams(window.location.search);

  const adminBanner = document.getElementById("adminBanner");
  const backBtn = document.getElementById("backToDashboardBtn");
  const signInButtons = document.querySelectorAll(".signin-open"); // <-- All Sign-in buttons

  // Admin mode ONLY when redirected from dashboard
  const adminMode = isAdmin && params.has("admin");

  // Show admin banner
  if (adminMode && adminBanner) {
    adminBanner.style.display = "block";
  } else if (adminBanner) {
    adminBanner.style.display = "none";
  }

  // Show Go Back to Dashboard for admin only
  if (adminMode && backBtn) {
    backBtn.style.display = "block";
  } else if (backBtn) {
    backBtn.style.display = "none";
  }

  // 🚫 HIDE SIGN IN BUTTONS WHEN ADMIN IS ACTIVE
  signInButtons.forEach(btn => {
    btn.style.display = adminMode ? "none" : "block";
  });
});


const mobileSigninBtn = document.querySelector(".mobile-menu .signin-open");
if (isAdmin && params.has("admin") && mobileSigninBtn) {
  mobileSigninBtn.style.display = "none";
}
// Show the "Go Back to Dashboard" button if admin mode is active
const backBtn = document.getElementById("backToDashboardBtn");
if (isAdmin && params.has("admin")) {
  if (backBtn) backBtn.style.display = "block";
} else {
  if (backBtn) backBtn.style.display = "none";
}

