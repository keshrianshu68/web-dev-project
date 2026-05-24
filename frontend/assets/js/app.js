const API = '/api';

const fallbackProducts = [
  {
    _id: 'local-steel',
    name: 'Stainless Steel Bottle',
    slug: 'stainless-steel-bottle',
    price: 39,
    capacity: '750ml',
    material: '18/8 Stainless Steel',
    temperatureRetention: '24h cold / 12h hot',
    durabilityRating: 5,
    leakProof: true,
    ecoFriendly: true,
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85'],
    description: 'A vacuum insulated everyday bottle with a polished premium finish.',
    features: ['Double-wall insulation', 'Sweat-free exterior', 'Wide mouth design'],
    durability: 'Impact tested stainless body with reinforced base.',
    rustResistance: 'Food-grade 18/8 steel resists oxidation and metallic taste.',
    bpaFree: true,
    heatRetention: 'Keeps coffee and tea warm for up to 12 hours.',
    coldRetention: 'Maintains chilled drinks for up to 24 hours.',
    warranty: 'Lifetime limited warranty.',
    usageRecommendations: ['Office', 'Travel', 'Daily commute'],
    cleaningInstructions: ['Hand wash cap', 'Use mild soap', 'Air dry open'],
    rating: 4.9,
    reviewCount: 84
  },
  {
    _id: 'local-smart',
    name: 'Smart Temperature Bottle',
    slug: 'smart-temperature-bottle',
    price: 69,
    capacity: '500ml',
    material: 'Smart Steel + LED Sensor',
    temperatureRetention: '20h cold / 10h hot',
    durabilityRating: 5,
    leakProof: true,
    ecoFriendly: true,
    images: ['https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85'],
    description: 'A sleek smart bottle with touch temperature display built into the lid.',
    features: ['LED temperature cap', 'Recharge-free sensor', 'Tea infuser included'],
    durability: 'Water-resistant lid and scratch-resistant powder coating.',
    rustResistance: 'Medical-grade liner resists corrosion.',
    bpaFree: true,
    heatRetention: 'Keeps drinks hot for up to 10 hours.',
    coldRetention: 'Keeps drinks cold for up to 20 hours.',
    warranty: '2 year smart-lid warranty.',
    usageRecommendations: ['Tea', 'Coffee', 'Long work days'],
    cleaningInstructions: ['Do not soak smart cap', 'Wipe display lid', 'Bottle hand wash only'],
    rating: 4.8,
    reviewCount: 59
  },
  {
    _id: 'local-copper',
    name: 'Copper Bottle',
    slug: 'copper-bottle',
    price: 49,
    capacity: '1L',
    material: 'Pure Copper',
    temperatureRetention: 'Naturally cool',
    durabilityRating: 4,
    leakProof: true,
    ecoFriendly: true,
    images: ['https://images.unsplash.com/photo-1615486511262-c7e5f8b2c84f?auto=format&fit=crop&w=900&q=85'],
    description: 'A wellness-focused copper bottle with a hammered artisan finish.',
    features: ['Pure copper body', 'Ayurvedic-inspired design', 'Natural patina finish'],
    durability: 'Thick copper wall with leak-resistant threaded cap.',
    rustResistance: 'Copper does not rust and develops a natural patina over time.',
    bpaFree: true,
    heatRetention: 'Best used for room-temperature water.',
    coldRetention: 'Naturally keeps water pleasantly cool.',
    warranty: '1 year material warranty.',
    usageRecommendations: ['Morning hydration', 'Yoga', 'Home wellness'],
    cleaningInstructions: ['Use lemon and salt monthly', 'Avoid dishwasher', 'Dry immediately'],
    rating: 4.7,
    reviewCount: 42
  },
  {
    _id: 'local-sports',
    name: 'Sports Bottle',
    slug: 'sports-bottle',
    price: 34,
    capacity: '1L',
    material: 'Tritan BPA-Free Polymer',
    temperatureRetention: '12h cold',
    durabilityRating: 5,
    leakProof: true,
    ecoFriendly: true,
    images: ['https://images.unsplash.com/photo-1576243345690-4e4b79b63288?auto=format&fit=crop&w=900&q=85'],
    description: 'A rugged high-flow bottle built for workouts, hiking, and training.',
    features: ['One-hand flip lid', 'Carry loop', 'Measurement markers'],
    durability: 'Drop-tested polymer shell with grip texture.',
    rustResistance: 'Rust-free polymer construction.',
    bpaFree: true,
    heatRetention: 'Designed for cold and room-temperature drinks.',
    coldRetention: 'Keeps water cold for up to 12 hours with ice.',
    warranty: '18 month active-use warranty.',
    usageRecommendations: ['Gym', 'Cycling', 'Hiking'],
    cleaningInstructions: ['Top-rack dishwasher safe', 'Remove silicone seal weekly', 'Dry before storing'],
    rating: 4.9,
    reviewCount: 101
  },
  {
    _id: 'local-kids',
    name: 'Kids Water Bottle',
    slug: 'kids-water-bottle',
    price: 29,
    capacity: '500ml',
    material: 'BPA-Free Stainless Steel',
    temperatureRetention: '18h cold / 8h hot',
    durabilityRating: 5,
    leakProof: true,
    ecoFriendly: true,
    images: ['https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85'],
    description: 'A compact leak-proof bottle with soft-touch grip for school days.',
    features: ['Soft straw lid', 'Name label base', 'Easy-grip shape'],
    durability: 'Dent-resistant shell with protective boot.',
    rustResistance: 'Food-safe steel interior keeps flavors fresh.',
    bpaFree: true,
    heatRetention: 'Warm drinks stay cozy for up to 8 hours.',
    coldRetention: 'Cold drinks stay chilled for up to 18 hours.',
    warranty: '1 year kid-proof warranty.',
    usageRecommendations: ['School', 'Picnics', 'Sports practice'],
    cleaningInstructions: ['Wash straw daily', 'Use bottle brush', 'Do not microwave'],
    rating: 4.8,
    reviewCount: 36
  }
];

const store = {
  get cart() {
    return JSON.parse(localStorage.getItem('aquaflow-cart') || '[]');
  },
  set cart(value) {
    localStorage.setItem('aquaflow-cart', JSON.stringify(value));
    updateCartCount();
  },
  get wishlist() {
    return JSON.parse(localStorage.getItem('aquaflow-wishlist') || '[]');
  },
  set wishlist(value) {
    localStorage.setItem('aquaflow-wishlist', JSON.stringify(value));
  },
  get token() {
    return localStorage.getItem('aquaflow-token');
  },
  set token(value) {
    value ? localStorage.setItem('aquaflow-token', value) : localStorage.removeItem('aquaflow-token');
  },
  get user() {
    return JSON.parse(localStorage.getItem('aquaflow-user') || 'null');
  },
  set user(value) {
    value ? localStorage.setItem('aquaflow-user', JSON.stringify(value)) : localStorage.removeItem('aquaflow-user');
  }
};

const money = (value) => `$${Number(value || 0).toFixed(0)}`;
const page = document.body.dataset.page;

document.addEventListener('DOMContentLoaded', () => {
  injectSharedChrome();
  setupTheme();
  setupNavigation();
  setupReveals();
  setupChat();
  setupSimpleForms();
  updateCartCount();

  if (page === 'home') initHome();
  if (page === 'products') initProducts();
  if (page === 'product-detail') initProductDetail();
  if (page === 'cart') initCart();
  if (page === 'auth') initAuth();
  if (page === 'admin') initAdmin();
  if (page === 'checkout') initCheckout();

  setTimeout(() => document.getElementById('loader')?.classList.add('hidden'), 450);
});

function injectSharedChrome() {
  const header = document.querySelector('.site-header');
  if (header && !header.children.length) {
    header.innerHTML = `
      <a class="brand" href="index.html"><span>A</span>AquaFlow</a>
      <button class="nav-toggle" aria-label="Open menu">Menu</button>
      <nav class="nav-links">
        <a href="index.html">Home</a>
        <a href="products.html">Products</a>
        <a href="index.html#customize">Customize</a>
        <a href="contact.html">Contact</a>
        <a href="admin.html">Admin</a>
      </nav>
      <div class="header-actions">
        <button class="icon-button theme-toggle" aria-label="Toggle dark mode">Mode</button>
        <a class="icon-button" href="cart.html" aria-label="Cart">Bag <b data-cart-count>0</b></a>
        <a class="pill-button" href="auth.html">${store.user ? store.user.name.split(' ')[0] : 'Login'}</a>
      </div>`;
  }

  document.querySelectorAll('.site-footer').forEach((footer) => {
    if (!footer.children.length) {
      footer.innerHTML = '<b>AquaFlow</b><span>Reusable bottles. Cleaner routines. Better taste.</span>';
    }
  });
}

function setupTheme() {
  const saved = localStorage.getItem('aquaflow-theme');
  if (saved) document.documentElement.dataset.theme = saved;
  document.querySelectorAll('.theme-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('aquaflow-theme', next);
    });
  });
}

function setupNavigation() {
  document.querySelectorAll('.nav-toggle').forEach((button) => {
    button.addEventListener('click', () => button.closest('.site-header').classList.toggle('open'));
  });
}

function setupReveals() {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
    { threshold: 0.15 }
  );
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function setupChat() {
  document.querySelectorAll('[data-chat-toggle]').forEach((button) => {
    button.addEventListener('click', () => button.parentElement.querySelector('[data-chat-box]').classList.toggle('open'));
  });
}

function setupSimpleForms() {
  document.querySelector('[data-newsletter]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('[data-newsletter-status]').textContent = 'Subscribed. Welcome to AquaFlow.';
    event.target.reset();
  });

  document.querySelector('[data-contact-form]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('[data-contact-status]').textContent = 'Thanks. We will reply shortly.';
    event.target.reset();
  });
}

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (store.token) headers.Authorization = `Bearer ${store.token}`;
  const response = await fetch(`${API}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

async function loadProducts() {
  try {
    const products = await api('/products');
    return products.length ? products : fallbackProducts;
  } catch {
    return fallbackProducts;
  }
}

function productUrl(product) {
  return `product.html?id=${encodeURIComponent(product.slug || product._id)}`;
}

function productCard(product) {
  const wished = store.wishlist.includes(product._id);
  return `
    <article class="product-card">
      <a href="${productUrl(product)}"><img src="${product.images?.[0]}" alt="${product.name}" loading="lazy"></a>
      <div class="product-body">
        <div class="price-row"><h3>${product.name}</h3><b>${money(product.price)}</b></div>
        <span class="badge">${product.ecoFriendly ? 'Eco-friendly' : 'Premium'}</span>
        <div class="specs">
          <span class="spec-row"><span>Capacity</span><b>${product.capacity}</b></span>
          <span class="spec-row"><span>Material</span><b>${product.material}</b></span>
          <span class="spec-row"><span>Retention</span><b>${product.temperatureRetention}</b></span>
          <span class="spec-row"><span>Durability</span><b>${product.durabilityRating}/5</b></span>
          <span class="spec-row"><span>Leak proof</span><b>${product.leakProof ? 'Yes' : 'No'}</b></span>
        </div>
        <div class="card-actions">
          <button class="primary-button" data-add-cart="${product._id}">Add to Cart</button>
          <button class="icon-button" data-wishlist="${product._id}" aria-label="Wishlist">${wished ? 'Saved' : 'Save'}</button>
        </div>
      </div>
    </article>`;
}

function bindProductActions(products) {
  document.querySelectorAll('[data-add-cart]').forEach((button) => {
    button.addEventListener('click', () => addToCart(products.find((item) => item._id === button.dataset.addCart)));
  });

  document.querySelectorAll('[data-wishlist]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.wishlist;
      store.wishlist = store.wishlist.includes(id)
        ? store.wishlist.filter((item) => item !== id)
        : [...store.wishlist, id];
      button.textContent = store.wishlist.includes(id) ? 'Saved' : 'Save';
    });
  });
}

async function initHome() {
  const products = (await loadProducts()).slice(0, 3);
  const target = document.querySelector('[data-featured-products]');
  target.innerHTML = products.map(productCard).join('');
  bindProductActions(products);
  initCustomizer();
}

function initCustomizer() {
  const root = document.querySelector('[data-customizer]');
  if (!root) return;

  const form = root.querySelector('[data-customizer-form]');
  const body = root.querySelector('[data-body-preview]');
  const cap = root.querySelector('[data-cap-preview]');
  const bottle = root.querySelector('[data-bottle-preview]');
  const previewText = root.querySelector('[data-preview-text]');
  const logoPreview = root.querySelector('[data-logo-preview]');
  const stickerPreview = root.querySelector('[data-preview-sticker]');
  const priceTarget = root.querySelector('[data-custom-price]');
  const breakdown = root.querySelector('[data-price-breakdown]');
  const designTarget = document.querySelector('[data-design-id]');
  const status = root.querySelector('[data-custom-status]');
  const uploadZone = root.querySelector('[data-upload-zone]');
  const logoInput = form.querySelector('[name="logo"]');
  let logoData = '';
  let rotation = 0;
  let zoom = 1;
  let side = 'front';
  const designId = `AQF-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  const selected = (name) => form.querySelector(`[name="${name}"]:checked`);
  const checked = (name) => [...form.querySelectorAll(`[name="${name}"]:checked`)];
  const optionPrice = (element) => Number(element?.dataset.price || element?.selectedOptions?.[0]?.dataset.price || 0);

  const render = () => {
    const data = new FormData(form);
    const type = selected('type');
    const size = selected('size');
    const finish = selected('finish');
    const gradient = form.elements.gradient;
    const stickers = checked('stickers');
    const engraving = data.get('engraving')?.trim();
    const message = data.get('message')?.trim();
    const customCapacity = data.get('customCapacity')?.trim();
    const bodyColor = data.get('bodyColor');
    const capColor = data.get('capColor');
    const fontColor = data.get('fontColor');
    const font = data.get('font');
    const textPosition = data.get('textPosition');
    const logoScale = Number(data.get('logoScale') || 82);
    const logoRotate = Number(data.get('logoRotate') || 0);
    const gradientStyle = gradient.value === 'aqua'
      ? `linear-gradient(160deg, ${bodyColor}, #16d9e3)`
      : gradient.value === 'sunset'
        ? `linear-gradient(160deg, ${bodyColor}, #ff8a5c)`
        : gradient.value === 'mono'
          ? `linear-gradient(160deg, ${bodyColor}, #f5f7fb)`
          : bodyColor;
    const extras = [
      ['base', optionPrice(type)],
      ['size', optionPrice(size)],
      ['finish', optionPrice(finish)],
      ['gradient', optionPrice(gradient)],
      ['engraving', engraving ? 7 : 0],
      ['message', message ? 5 : 0],
      ['logo', logoData ? 10 : 0],
      ['stickers', stickers.reduce((sum, item) => sum + optionPrice(item), 0)]
    ];
    const total = extras.reduce((sum, [, amount]) => sum + amount, 0);
    const label = engraving || message || 'AquaFlow';

    cap.style.background = capColor;
    body.style.background = gradientStyle;
    body.dataset.finish = finish.value.includes('Gloss') ? 'gloss' : 'matte';
    body.dataset.position = textPosition;
    previewText.textContent = label;
    previewText.style.color = fontColor;
    previewText.style.fontFamily = font;
    logoPreview.src = logoData;
    logoPreview.style.display = logoData ? 'block' : 'none';
    logoPreview.style.width = `${logoScale}px`;
    logoPreview.style.transform = `translate(-50%, -50%) rotate(${logoRotate}deg)`;
    stickerPreview.textContent = stickers[0]?.value || 'Minimal';
    stickerPreview.hidden = !stickers.length;
    bottle.style.transform = `rotateY(${rotation + (side === 'back' ? 180 : 0)}deg) scale(${zoom})`;

    priceTarget.textContent = money(total);
    breakdown.textContent = `${type.value}, ${size.value === 'Custom capacity' && customCapacity ? customCapacity : size.value}, ${finish.value}. Extras: ${Math.max(0, extras.filter(([, amount]) => amount > 0).length - 1)}.`;
    designTarget.textContent = `Design ID: ${designId}`;
  };

  const readLogo = (file) => {
    if (!file?.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      logoData = reader.result;
      render();
    });
    reader.readAsDataURL(file);
  };

  form.addEventListener('input', render);
  logoInput.addEventListener('change', () => readLogo(logoInput.files[0]));

  ['dragenter', 'dragover'].forEach((eventName) => {
    uploadZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      uploadZone.classList.add('dragging');
    });
  });
  ['dragleave', 'drop'].forEach((eventName) => {
    uploadZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      uploadZone.classList.remove('dragging');
    });
  });
  uploadZone.addEventListener('drop', (event) => readLogo(event.dataTransfer.files[0]));

  root.querySelectorAll('[data-view]').forEach((button) => {
    button.addEventListener('click', () => {
      side = button.dataset.view;
      root.querySelectorAll('[data-view]').forEach((item) => item.classList.toggle('active', item === button));
      render();
    });
  });
  root.querySelector('[data-rotate]').addEventListener('click', () => {
    rotation += 20;
    render();
  });
  root.querySelector('[data-zoom]').addEventListener('click', () => {
    zoom = zoom >= 1.2 ? 0.9 : Number((zoom + 0.1).toFixed(1));
    render();
  });
  root.querySelector('[data-save-custom]').addEventListener('click', () => {
    const data = new FormData(form);
    const product = {
      _id: `custom-${designId}`,
      name: `${selected('type').value} - Custom`,
      slug: `custom-${designId.toLowerCase()}`,
      price: Number(priceTarget.textContent.replace(/[^0-9.]/g, '')),
      capacity: selected('size').value === 'Custom capacity' && data.get('customCapacity') ? data.get('customCapacity') : selected('size').value,
      material: selected('type').value,
      temperatureRetention: selected('finish').value,
      durabilityRating: 5,
      leakProof: true,
      ecoFriendly: true,
      images: [logoData || 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85'],
      description: `Custom AquaFlow design ${designId}`,
      features: [`Design ID ${designId}`, data.get('engraving') || 'No engraving', checked('stickers').map((item) => item.value).join(', ') || 'No stickers'],
      quantity: 1,
      customDesign: {
        designId,
        bodyColor: data.get('bodyColor'),
        capColor: data.get('capColor'),
        fontColor: data.get('fontColor'),
        font: data.get('font'),
        textPosition: data.get('textPosition'),
        engraving: data.get('engraving'),
        message: data.get('message'),
        stickers: checked('stickers').map((item) => item.value)
      }
    };
    store.cart = [...store.cart, product];
    status.textContent = `Saved ${designId} and added it to your cart.`;
  });

  render();
}

async function initProducts() {
  const allProducts = await loadProducts();
  const grid = document.querySelector('[data-products]');
  const search = document.querySelector('[data-search]');
  const capacity = document.querySelector('[data-capacity]');
  const material = document.querySelector('[data-material]');
  const maxPrice = document.querySelector('[data-max-price]');
  const priceLabel = document.querySelector('[data-price-label]');

  const render = () => {
    priceLabel.textContent = money(maxPrice.value);
    const products = allProducts.filter((product) => {
      return (
        product.name.toLowerCase().includes(search.value.toLowerCase()) &&
        (!capacity.value || product.capacity === capacity.value) &&
        product.material.toLowerCase().includes(material.value.toLowerCase()) &&
        Number(product.price) <= Number(maxPrice.value)
      );
    });
    grid.innerHTML = products.map(productCard).join('') || '<p>No products match your filters.</p>';
    bindProductActions(products);
  };

  [search, capacity, material, maxPrice].forEach((input) => input.addEventListener('input', render));
  document.querySelector('[data-clear-filters]').addEventListener('click', () => {
    search.value = '';
    capacity.value = '';
    material.value = '';
    maxPrice.value = 100;
    render();
  });
  render();
}

async function initProductDetail() {
  const id = new URLSearchParams(location.search).get('id');
  const products = await loadProducts();
  let product = products.find((item) => item.slug === id || item._id === id);
  if (!product) {
    try {
      product = await api(`/products/${id}`);
    } catch {
      product = products[0];
    }
  }

  const related = products.filter((item) => item._id !== product._id).slice(0, 3);
  document.querySelector('[data-product-detail]').innerHTML = `
    <section class="product-detail reveal visible">
      <div>
        <img class="gallery-main" data-gallery-main src="${product.images?.[0]}" alt="${product.name}">
        <div class="thumbs">${(product.images || []).map((image, index) => `<img class="${index === 0 ? 'active' : ''}" src="${image}" alt="${product.name} view ${index + 1}" loading="lazy">`).join('')}</div>
      </div>
      <article class="detail-panel">
        <p class="eyebrow">${product.capacity} | ${product.material}</p>
        <h1>${product.name}</h1>
        <p>${product.description}</p>
        <div class="price-row"><b>${money(product.price)}</b><span>${product.rating}/5 (${product.reviewCount || 0})</span></div>
        <ul class="detail-list">
          <li><b>Features:</b> ${product.features.join(', ')}</li>
          <li><b>Durability:</b> ${product.durability}</li>
          <li><b>Rust resistance:</b> ${product.rustResistance}</li>
          <li><b>BPA-free:</b> ${product.bpaFree ? 'Yes' : 'No'}</li>
          <li><b>Heat retention:</b> ${product.heatRetention}</li>
          <li><b>Cold retention:</b> ${product.coldRetention}</li>
          <li><b>Warranty:</b> ${product.warranty}</li>
          <li><b>Usage:</b> ${product.usageRecommendations.join(', ')}</li>
          <li><b>Cleaning:</b> ${product.cleaningInstructions.join(', ')}</li>
        </ul>
        <button class="primary-button" data-add-cart="${product._id}">Add to Cart</button>
      </article>
    </section>
    <section class="section reveal visible">
      <div class="section-heading"><p class="eyebrow">Related</p><h2>Customers also viewed</h2></div>
      <div class="product-grid">${related.map(productCard).join('')}</div>
    </section>`;

  document.querySelectorAll('.thumbs img').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      document.querySelector('[data-gallery-main]').src = thumb.src;
      document.querySelectorAll('.thumbs img').forEach((item) => item.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
  bindProductActions([product, ...related]);
}

function addToCart(product) {
  if (!product) return;
  const cart = store.cart;
  const existing = cart.find((item) => item._id === product._id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  store.cart = cart;
}

function updateCartCount() {
  const count = store.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('[data-cart-count]').forEach((element) => {
    element.textContent = count;
  });
}

function initCart() {
  const target = document.querySelector('[data-cart-items]');
  const render = () => {
    const cart = store.cart;
    target.innerHTML = cart.length
      ? cart.map((item) => `
        <article class="cart-item">
          <img src="${item.images?.[0]}" alt="${item.name}">
          <div><h3>${item.name}</h3><p>${item.capacity} | ${item.material}${item.customDesign?.designId ? ` | ${item.customDesign.designId}` : ''}</p></div>
          <div class="quantity"><button data-dec="${item._id}">-</button><b>${item.quantity}</b><button data-inc="${item._id}">+</button></div>
          <b>${money(item.price * item.quantity)}</b>
          <button class="ghost-button" data-remove="${item._id}">Remove</button>
        </article>`).join('')
      : '<p>Your cart is empty. Add a bottle to begin.</p>';

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.querySelector('[data-cart-subtotal]').textContent = money(total);
    document.querySelector('[data-cart-total]').textContent = money(total);
    bindCartControls(render);
  };
  render();
}

function bindCartControls(render) {
  document.querySelectorAll('[data-inc]').forEach((button) => {
    button.addEventListener('click', () => {
      store.cart = store.cart.map((item) => item._id === button.dataset.inc ? { ...item, quantity: item.quantity + 1 } : item);
      render();
    });
  });
  document.querySelectorAll('[data-dec]').forEach((button) => {
    button.addEventListener('click', () => {
      store.cart = store.cart.map((item) => item._id === button.dataset.dec ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item);
      render();
    });
  });
  document.querySelectorAll('[data-remove]').forEach((button) => {
    button.addEventListener('click', () => {
      store.cart = store.cart.filter((item) => item._id !== button.dataset.remove);
      render();
    });
  });
}

function initAuth() {
  const loginForm = document.querySelector('[data-login-form]');
  const signupForm = document.querySelector('[data-signup-form]');
  const status = document.querySelector('[data-auth-status]');

  document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-auth-tab]').forEach((item) => item.classList.remove('active'));
      tab.classList.add('active');
      loginForm.hidden = tab.dataset.authTab !== 'login';
      signupForm.hidden = tab.dataset.authTab !== 'signup';
    });
  });

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = 'Logging in...';
    try {
      const data = await api('/auth/login', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(loginForm))) });
      store.token = data.token;
      store.user = data.user;
      status.textContent = 'Login successful.';
      location.href = data.user.role === 'admin' ? 'admin.html' : 'products.html';
    } catch (error) {
      status.textContent = error.message;
    }
  });

  signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = 'Creating account...';
    try {
      const data = await api('/auth/signup', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(signupForm))) });
      store.token = data.token;
      store.user = data.user;
      status.textContent = 'Account created.';
      location.href = 'products.html';
    } catch (error) {
      status.textContent = error.message;
    }
  });
}

async function initAdmin() {
  const products = await loadProducts();
  const list = document.querySelector('[data-admin-list]');
  const status = document.querySelector('[data-admin-status]');
  document.querySelector('[data-admin-products]').textContent = products.length;

  try {
    const [users, orders] = await Promise.all([api('/auth/users'), api('/orders')]);
    document.querySelector('[data-admin-users]').textContent = users.length;
    document.querySelector('[data-admin-orders]').textContent = orders.length;
  } catch {
    document.querySelector('[data-admin-users]').textContent = 'Login';
    document.querySelector('[data-admin-orders]').textContent = 'Login';
  }

  list.innerHTML = products.map((product) => `
    <div class="admin-row">
      <span><b>${product.name}</b><br>${money(product.price)} | ${product.capacity}</span>
      <a class="ghost-button" href="${productUrl(product)}">View</a>
      <button class="ghost-button" data-delete-product="${product._id}">Delete</button>
    </div>`).join('');

  document.querySelector('[data-admin-product-form]').addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(event.target));
    const payload = {
      ...formData,
      price: Number(formData.price),
      images: [formData.images],
      durabilityRating: 5,
      leakProof: true,
      ecoFriendly: true,
      bpaFree: true,
      features: ['Premium finish', 'Leak-proof cap', 'Eco-friendly build'],
      durability: 'Designed for daily use.',
      rustResistance: 'Made with corrosion-resistant materials.',
      heatRetention: formData.temperatureRetention,
      coldRetention: formData.temperatureRetention,
      warranty: '1 year warranty.',
      usageRecommendations: ['Daily hydration'],
      cleaningInstructions: ['Wash regularly with mild soap']
    };
    try {
      await api('/products', { method: 'POST', body: JSON.stringify(payload) });
      status.textContent = 'Product added. Refreshing...';
      location.reload();
    } catch (error) {
      status.textContent = error.message;
    }
  });

  document.querySelectorAll('[data-delete-product]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        await api(`/products/${button.dataset.deleteProduct}`, { method: 'DELETE' });
        button.closest('.admin-row').remove();
      } catch (error) {
        status.textContent = error.message;
      }
    });
  });
}

function initCheckout() {
  const items = store.cart;
  const target = document.querySelector('[data-checkout-items]');
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  target.innerHTML = items.map((item) => `<p><span>${item.name} x ${item.quantity}</span><b>${money(item.price * item.quantity)}</b></p>`).join('');
  document.querySelector('[data-checkout-total]').textContent = money(total);

  document.querySelector('[data-checkout-form]').addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = document.querySelector('[data-checkout-status]');
    if (!items.length) {
      status.textContent = 'Your cart is empty.';
      return;
    }
    if (!store.token) {
      status.textContent = 'Please login before checkout.';
      location.href = 'auth.html';
      return;
    }

    const form = Object.fromEntries(new FormData(event.target));
    const orderItems = items.map((item) => ({
      product: item._id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      customDesign: item.customDesign || null
    }));

    try {
      status.textContent = 'Creating secure checkout...';
      await api('/orders', {
        method: 'POST',
        body: JSON.stringify({ items: orderItems, shippingAddress: form, paymentProvider: form.paymentProvider })
      });
      const payment = await api('/payments/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({ items: orderItems })
      });
      store.cart = [];
      location.href = payment.url || 'success.html';
    } catch (error) {
      status.textContent = error.message;
    }
  });
}
