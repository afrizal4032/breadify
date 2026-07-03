const products = [
  {
    id: 1,
    name: 'Roti Tawar Gandum',
    price: 18000,
    description: 'Roti tawar sehat dengan gandum utuh dan rasa lembut.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Croissant Cokelat',
    price: 24000,
    description: 'Croissant renyah dengan isi cokelat lembut.',
    image: 'https://images.unsplash.com/photo-1515548215494-57b2f259f2f6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Roti Isi Keju',
    price: 22000,
    description: 'Roti hangat dengan isian keju leleh yang gurih.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Bolu Strawberry',
    price: 20000,
    description: 'Bolu lembut dengan topping strawberry segar.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Roti Tawar Manis',
    price: 15000,
    description: 'Roti manis klasik yang pas untuk sarapan pagi.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Donat Spesial',
    price: 17000,
    description: 'Donat empuk dengan taburan gula dan topping istimewa.',
    image: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f1f5?auto=format&fit=crop&w=800&q=80',
  },
];

const cart = [];

const productGrid = document.getElementById('product-grid');
const cartList = document.getElementById('cart-list');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const cartEmpty = document.getElementById('cart-empty');

function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);
}

function renderProducts() {
  productGrid.innerHTML = '';
  products.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price">${formatRupiah(product.price)}</div>
      <button data-id="${product.id}">Tambah ke Keranjang</button>
    `;
    productGrid.appendChild(card);
  });
}

function updateCartUI() {
  cartList.innerHTML = '';

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartTotal.textContent = formatRupiah(0);
    cartCount.textContent = 0;
    return;
  }

  cartEmpty.style.display = 'none';
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  cart.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <div>
        <span class="item-name">${item.name}</span>
        <span class="item-meta">${item.quantity} × ${formatRupiah(item.price)}</span>
      </div>
      <div>
        <span class="item-meta">${formatRupiah(item.price * item.quantity)}</span>
      </div>
      <button data-id="${item.id}">Hapus</button>
    `;
    cartList.appendChild(li);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatRupiah(total);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
}

function removeFromCart(productId) {
  const index = cart.findIndex((item) => item.id === productId);
  if (index === -1) return;

  cart.splice(index, 1);
  updateCartUI();
}

function handleProductClick(event) {
  const button = event.target.closest('button[data-id]');
  if (!button) return;

  const productId = Number(button.dataset.id);
  addToCart(productId);
}

function handleCartClick(event) {
  const button = event.target.closest('button[data-id]');
  if (!button) return;

  const productId = Number(button.dataset.id);
  removeFromCart(productId);
}

function setupEventListeners() {
  productGrid.addEventListener('click', handleProductClick);
  cartList.addEventListener('click', handleCartClick);
}

function init() {
  renderProducts();
  updateCartUI();
  setupEventListeners();
}

init();
