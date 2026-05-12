const key = 'alister_food_data_v1';

const defaults = {
  deliveryAreas: ['Andheri East', 'Powai', 'Bandra West'],
  paymentKey: 'UPI_KEY_SAMPLE@okbank',
  coupons: [{ code: 'SAVE10', discount: 10 }],
  menu: [
    { id: 1, name: 'Paneer Tikka Wrap', price: 180, image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: 'Masala Dosa', price: 120, image: 'https://images.unsplash.com/photo-1630409351217-bc4fa6422075?auto=format&fit=crop&w=800&q=80' },
    { id: 3, name: 'Veg Biryani', price: 220, image: 'https://images.unsplash.com/photo-1701579231305-d84d8af9d1fd?auto=format&fit=crop&w=800&q=80' }
  ],
  orders: []
};

function getData() {
  const parsed = JSON.parse(localStorage.getItem(key) || 'null');
  if (!parsed) {
    localStorage.setItem(key, JSON.stringify(defaults));
    return structuredClone(defaults);
  }
  return parsed;
}
function setData(data) { localStorage.setItem(key, JSON.stringify(data)); }
