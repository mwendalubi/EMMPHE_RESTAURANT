  // ── CART STATE ──
  let cart = [];

  function addToCart(name, price, icon) {
    const existing = cart.find(i => i.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, icon, qty: 1 });
    }
    updateCartUI();
    showToast(`${icon} Added to cart!`);
  }

  function removeFromCart(name) {
    cart = cart.filter(i => i.name !== name);
    updateCartUI();
  }

  function changeQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(name);
    else updateCartUI();
  }

  function getSubtotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
  function getTotal() { return getSubtotal() + (cart.length > 0 ? 25 : 0); }

  function updateCartUI() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = count;

    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');

    if (cart.length === 0) {
      itemsEl.innerHTML = `<div class="cart-empty"><span class="ce-icon">🍽️</span><p>Your order is empty.<br>Add something delicious!</p></div>`;
      footerEl.style.display = 'none';
      return;
    }

    footerEl.style.display = 'block';
    itemsEl.innerHTML = cart.map(i => `
      <div class="cart-row">
        <div class="cr-icon">${i.icon}</div>
        <div class="cr-info">
          <div class="cr-name">${i.name}</div>
          <div class="cr-price">K ${(i.price * i.qty).toLocaleString()}</div>
        </div>
        <div class="cr-qty">
          <button class="qty-btn" onclick="changeQty('${i.name}', -1)">−</button>
          <span class="qty-num">${i.qty}</span>
          <button class="qty-btn" onclick="changeQty('${i.name}', 1)">+</button>
        </div>
        <button class="cr-remove" onclick="removeFromCart('${i.name}')">🗑</button>
      </div>
    `).join('');

    document.getElementById('cartSubtotal').textContent = `K ${getSubtotal().toLocaleString()}`;
    document.getElementById('cartTotal').textContent = `K ${getTotal().toLocaleString()}`;
  }

  // ── CART OPEN/CLOSE ──
  function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
  }
  function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
  }

  // ── CHECKOUT MODAL ──
  function openCheckout() {
    if (cart.length === 0) return;
    closeCart();
    // Build order summary
    const summary = document.getElementById('orderSummary');
    summary.innerHTML = `
      <div class="mos-title">Order Summary</div>
      ${cart.map(i => `<div class="mos-item"><span>${i.icon} ${i.name} ×${i.qty}</span><span>K ${(i.price*i.qty).toLocaleString()}</span></div>`).join('')}
      <div class="mos-item"><span>Delivery</span><span>K 25</span></div>
      <div class="mos-total"><span>Total</span><span>K ${getTotal().toLocaleString()}</span></div>
    `;
    document.getElementById('checkoutContent').style.display = 'block';
    document.getElementById('successState').style.display = 'none';
    document.getElementById('modalOverlay').classList.add('open');
  }

  function closeCheckout() {
    document.getElementById('modalOverlay').classList.remove('open');
  }

  function placeOrder() {
    const fname = document.getElementById('fname').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const addr  = document.getElementById('address').value.trim();
    if (!fname || !phone) { alert('Please enter your name and phone number.'); return; }
    // Show success
    document.getElementById('checkoutContent').style.display = 'none';
    document.getElementById('successState').style.display = 'block';
    // Clear cart
    cart = [];
    updateCartUI();
  }

  // ── CATEGORY FILTER ──
  function filterMenu(cat, btn) {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.menu-item').forEach(item => {
      item.classList.toggle('hidden', cat !== 'all' && item.dataset.cat !== cat);
    });
  }

  // ── TOAST ──
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  }

  // ── SCROLL REVEAL ──
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), i * 80);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => io.observe(el));

  function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }