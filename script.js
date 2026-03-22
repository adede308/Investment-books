const ebooks = [
  { id: "p1", title: "Share Market Fundamentals", desc: "Learn how shares work, market cycles, and entry strategy.", price: 2200 },
  { id: "p2", title: "Dividend Growth Strategy", desc: "Build a passive income portfolio with dividends and reinvestment.", price: 1880 },
  { id: "p3", title: "Value Investing In 30 Days", desc: "Stepwise path to discover undervalued opportunities safely.", price: 2470 },
  { id: "p4", title: "ETF & Index Investing", desc: "Low-cost, long-term portfolio design for consistent growth.", price: 1630 },
  { id: "p5", title: "Risk Management For New Traders", desc: "Protect gains and set smart stop-loss rules.", price: 1720 },
  { id: "p6", title: "Mental Game of Investing", desc: "Stay disciplined in volatility with emotional resilience techniques.", price: 1430 },
];

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("search");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const itemCountEl = document.getElementById("itemCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutOverlay = document.getElementById("checkoutOverlay");
const checkoutSummary = document.getElementById("checkoutSummary");
const confirmPurchaseBtn = document.getElementById("confirmPurchaseBtn");
const closeOverlayBtn = document.getElementById("closeOverlayBtn");
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const mpesaForm = document.getElementById("mpesaForm");
const mpesaPhone = document.getElementById("mpesaPhone");

let cart = {};

function formatMoney(value) {
  return value.toLocaleString("en-KE", { style: "currency", currency: "KES" });
}

function renderProducts(list) {
  productsGrid.innerHTML = "";
  list.forEach((book) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <h4>${book.title}</h4>
      <p>${book.desc}</p>
      <div class="product-meta">
        <span>${formatMoney(book.price)}</span>
        <button data-id="${book.id}" class="btn btn-primary add-btn">Add to Cart</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function updateCartUI() {
  const items = Object.values(cart);
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  cartItemsEl.innerHTML = "";

  if (items.length === 0) {
    cartItemsEl.innerHTML = '<p style="color:#586d88; padding:1rem">Cart is empty. Add some eBooks!</p>';
  } else {
    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div>
          <p style="font-weight:600;">${item.title}</p>
          <p>${item.qty} x ${formatMoney(item.price)}</p>
        </div>
        <div class="cart-actions">
          <button data-id="${item.id}" class="qty-decrease">−</button>
          <button data-id="${item.id}" class="qty-increase">+</button>
          <button data-id="${item.id}" class="remove-item">✕</button>
        </div>
      `;
      cartItemsEl.appendChild(row);
    });
  }

  cartCount.textContent = count;
  itemCountEl.textContent = count;
  cartTotalEl.textContent = formatMoney(total);
}

function addToCart(bookId) {
  const book = ebooks.find((item) => item.id === bookId);
  if (!book) return;
  if (!cart[bookId]) {
    cart[bookId] = { ...book, qty: 1 };
  } else {
    cart[bookId].qty += 1;
  }
  updateCartUI();
  openCart();
}

function changeQuantity(bookId, delta) {
  if (!cart[bookId]) return;
  cart[bookId].qty += delta;
  if (cart[bookId].qty <= 0) delete cart[bookId];
  updateCartUI();
}

function removeItem(bookId) {
  delete cart[bookId];
  updateCartUI();
}

function openCart() {
  cartDrawer.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
}

function openCheckout() {
  const itemCount = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  if (itemCount === 0) {
    alert("Add at least one eBook before checkout.");
    return;
  }
  const total = Object.values(cart).reduce((sum, item) => sum + item.qty * item.price, 0);
  checkoutSummary.innerHTML = `You are purchasing ${itemCount} eBook(s) for <strong>${formatMoney(total)}</strong>.`;
  
  // Reset payment method to card and hide M-Pesa form
  document.querySelector('input[name="payment"][value="card"]').checked = true;
  mpesaForm.classList.add('hidden');
  mpesaPhone.value = '';
  
  checkoutOverlay.classList.remove("hidden");
}

function closeCheckout() {
  checkoutOverlay.classList.add("hidden");
}

function confirmPurchase() {
  const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
  const total = Object.values(cart).reduce((sum, item) => sum + item.qty * item.price, 0);

  if (selectedPayment === 'mpesa') {
    const phone = mpesaPhone.value.trim();
    if (!phone) {
      alert("Please enter your M-Pesa phone number.");
      return;
    }
    // Simulate M-Pesa payment popup
    const confirmed = confirm(`M-Pesa Payment\nAmount: ${formatMoney(total)}\nPhone: ${phone}\n\nA payment request will be sent to your phone. Confirm to proceed.`);
    if (!confirmed) return;
    
    // Simulate payment processing
    alert(`Payment request sent to ${phone}. Please check your phone and enter your M-Pesa PIN to complete the payment.`);
  } else {
    // For card payment, you could integrate with a payment gateway here
    alert("Card payment integration would go here. For demo purposes, proceeding with purchase.");
  }

  cart = {};
  updateCartUI();
  closeCheckout();
  closeCart();
  alert("Thank you! Your order is confirmed. Download links are available in your email.");
}

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  const filtered = ebooks.filter((book) => book.title.toLowerCase().includes(query) || book.desc.toLowerCase().includes(query));
  renderProducts(filtered);
});

productsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  addToCart(btn.dataset.id);
});

cartItemsEl.addEventListener("click", (e) => {
  const increase = e.target.closest(".qty-increase");
  const decrease = e.target.closest(".qty-decrease");
  const remove = e.target.closest(".remove-item");
  if (increase) changeQuantity(increase.dataset.id, 1);
  if (decrease) changeQuantity(decrease.dataset.id, -1);
  if (remove) removeItem(remove.dataset.id);
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
checkoutBtn.addEventListener("click", openCheckout);
closeOverlayBtn.addEventListener("click", closeCheckout);
confirmPurchaseBtn.addEventListener("click", confirmPurchase);

// Payment method change handler
paymentOptions.forEach(option => {
  option.addEventListener('change', (e) => {
    if (e.target.value === 'mpesa') {
      mpesaForm.classList.remove('hidden');
    } else {
      mpesaForm.classList.add('hidden');
    }
  });
});

renderProducts(ebooks);
updateCartUI();
