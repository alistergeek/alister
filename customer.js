let cart = [];
let discountApplied = 0;
const data = getData();

const fmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

document.getElementById('paymentKey').textContent = data.paymentKey;

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = data.menu.map(item => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}">
      <div class="content">
        <h4>${item.name}</h4>
        <p>${fmt.format(item.price)}</p>
        <button class="btn primary" onclick="addToCart(${item.id})">Add</button>
      </div>
    </article>
  `).join('');
}

window.addToCart = function(id) {
  const item = data.menu.find(x => x.id === id);
  cart.push(item);
  renderCart();
};

function renderCart() {
  const list = document.getElementById('cartItems');
  const subtotal = cart.reduce((s, i) => s + i.price, 0);
  const total = subtotal * (1 - discountApplied / 100);
  list.innerHTML = cart.map(i => `<div class="item"><span>${i.name}</span><span>${fmt.format(i.price)}</span></div>`).join('') || '<p class="note">No items yet.</p>';
  document.getElementById('cartTotal').textContent = fmt.format(total);
}

document.getElementById('checkAreaBtn').onclick = () => {
  const input = document.getElementById('areaInput').value.trim();
  const ok = data.deliveryAreas.some(a => a.toLowerCase() === input.toLowerCase());
  document.getElementById('areaResult').textContent = ok ? `✅ Delivery available in ${input}` : '❌ Sorry, this area is outside current service zone.';
};

document.getElementById('applyCouponBtn').onclick = () => {
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  const coupon = data.coupons.find(c => c.code.toUpperCase() === code);
  if (!coupon) {
    discountApplied = 0;
    document.getElementById('couponResult').textContent = 'Invalid coupon.';
  } else {
    discountApplied = coupon.discount;
    document.getElementById('couponResult').textContent = `Coupon applied: ${coupon.discount}% off`;
  }
  renderCart();
};

document.getElementById('placeOrderBtn').onclick = () => {
  if (!cart.length) return alert('Add items first.');
  const area = document.getElementById('areaInput').value.trim();
  const cod = document.getElementById('codMode').checked;
  const total = cart.reduce((s, i) => s + i.price, 0) * (1 - discountApplied / 100);

  const db = getData();
  db.orders.unshift({
    id: Date.now(),
    createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    area,
    items: cart.map(c => c.name),
    total,
    paymentMode: cod ? 'COD' : 'Online',
    status: 'Placed'
  });
  setData(db);
  alert('Order placed successfully!');
  cart = [];
  discountApplied = 0;
  renderCart();
};

renderMenu();
renderCart();
