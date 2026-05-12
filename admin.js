function refresh() {
  const db = getData();

  document.getElementById('adminMenuList').innerHTML = db.menu.map(item =>
    `<div class="item"><span>${item.name} (${item.price})</span><button class="btn" onclick="removeFood(${item.id})">Remove</button></div>`
  ).join('');

  document.getElementById('areaList').innerHTML = db.deliveryAreas.map((a, i) =>
    `<div class="item"><span>${a}</span><button class="btn" onclick="removeArea(${i})">Remove</button></div>`
  ).join('');

  document.getElementById('couponList').innerHTML = db.coupons.map((c, i) =>
    `<div class="item"><span>${c.code} - ${c.discount}%</span><button class="btn" onclick="removeCoupon(${i})">Remove</button></div>`
  ).join('');

  document.getElementById('ordersList').innerHTML = db.orders.map(order => `
    <article class="card"><div class="content">
      <div class="item"><strong>#${order.id}</strong><span class="tag">${order.status}</span></div>
      <p>${order.createdAt} • ${order.area || 'N/A'} • ₹${Math.round(order.total)}</p>
      <p>${order.items.join(', ')} • ${order.paymentMode}</p>
      <div class="field-row">
        ${['Placed','Accepted','On the Go','Completed','Cancelled'].map(s =>
          `<button class="btn" onclick="setStatus(${order.id}, '${s}')">${s}</button>`).join('')}
      </div>
    </div></article>
  `).join('') || '<p class="note">No orders yet.</p>';
}

document.getElementById('addFoodBtn').onclick = () => {
  const db = getData();
  const name = document.getElementById('foodName').value.trim();
  const price = Number(document.getElementById('foodPrice').value);
  const image = document.getElementById('foodImage').value.trim();
  if (!name || !price || !image) return;
  db.menu.push({ id: Date.now(), name, price, image });
  setData(db); refresh();
};

document.getElementById('addAreaBtn').onclick = () => {
  const db = getData();
  const area = document.getElementById('areaName').value.trim();
  if (!area) return;
  db.deliveryAreas.push(area);
  setData(db); refresh();
};

document.getElementById('addCouponBtn').onclick = () => {
  const db = getData();
  const code = document.getElementById('couponCode').value.trim().toUpperCase();
  const discount = Number(document.getElementById('couponDiscount').value);
  if (!code || !discount) return;
  db.coupons.push({ code, discount });
  setData(db); refresh();
};

document.getElementById('savePaymentKeyBtn').onclick = () => {
  const db = getData();
  const key = document.getElementById('paymentKeyInput').value.trim();
  if (!key) return;
  db.paymentKey = key;
  setData(db);
  alert('Payment key updated');
};

window.removeFood = (id) => { const db = getData(); db.menu = db.menu.filter(m => m.id !== id); setData(db); refresh(); };
window.removeArea = (i) => { const db = getData(); db.deliveryAreas.splice(i, 1); setData(db); refresh(); };
window.removeCoupon = (i) => { const db = getData(); db.coupons.splice(i, 1); setData(db); refresh(); };
window.setStatus = (id, status) => {
  const db = getData();
  const order = db.orders.find(o => o.id === id);
  if (!order) return;
  order.status = status;
  setData(db); refresh();
};

refresh();
