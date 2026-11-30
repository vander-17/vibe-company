// TROQUE PELO NÚMERO REAL DA LOJA (55 + DDD + NÚMERO)
const WHATSAPP_NUMBER = '5591999999999';

const CATEGORIES = [
  { id: 'cat-promocao', title: 'PROMOÇÃO', filter: p => p.promo === true },
  { id: 'cat-regata', title: 'REGATA', filter: p => !p.promo && p.category === 'regata' },
  { id: 'cat-basica', title: 'CAMISA BÁSICA', filter: p => !p.promo && p.category === 'basica' },
  { id: 'cat-moletom', title: 'MOLETOM', filter: p => !p.promo && p.category === 'moletom' },
  { id: 'cat-streetwear', title: 'STREETWEAR', filter: p => !p.promo && p.category === 'streetwear' }
];

const PALETTE = {
  black:  { fill: '#141416', stroke: '#09090b', accent: '#ffffff' },
  white:  { fill: '#f8fafc', stroke: '#cbd5e1', accent: '#111111' },
  grey:   { fill: '#9ca3af', stroke: '#6b7280', accent: '#111111' },
  green:  { fill: '#4d6138', stroke: '#364526', accent: '#f3f4f6' },
  navy:   { fill: '#1e293b', stroke: '#0f172a', accent: '#e2e8f0' },
  sand:   { fill: '#dfd3be', stroke: '#b8a98e', accent: '#1f2937' },
  rose:   { fill: '#e8b4bc', stroke: '#c78c96', accent: '#1f2937' }
};

// 4 peças em cada uma das 5 categorias
const PRODUCTS = [
  // 1. PROMOÇÃO
  { id: 'promo-1', name: 'CAMISA BASIC PRETA OFF', category: 'basica', imageFront: 'img/basic-preta.png', imageBack: 'img/basic-preta-verso.png', shape: 'tee', color: 'black', price: 83.93, promo: true },
  { id: 'promo-2', name: 'CAMISA BASIC BRANCA OFF', category: 'basica', imageFront: 'img/basic-branca.png', imageBack: 'img/basic-branca-verso.png', shape: 'tee', color: 'white', price: 89.90, promo: true },
  { id: 'promo-3', name: 'CORE HOODIE GREY OFF', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'grey', price: 159.90, promo: true },
  { id: 'promo-4', name: 'BOXY TEE OLIVE OFF', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'green', price: 111.90, promo: true },

  // 2. REGATA
  { id: 'reg-1', name: 'TANK TOP ONYX', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'black', price: 89.90, promo: false },
  { id: 'reg-2', name: 'TANK TOP CLOUD', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'white', price: 89.90, promo: false },
  { id: 'reg-3', name: 'TANK TOP ASH', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'grey', price: 89.90, promo: false },
  { id: 'reg-4', name: 'TANK TOP NAVY', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'navy', price: 89.90, promo: false },

  // 3. CAMISA BÁSICA (suas imagens reais em img/)
  { id: 'bas-1', name: 'CAMISA BASIC PRETA', category: 'basica', imageFront: 'img/basic-preta.png', imageBack: 'img/basic-preta-verso.png', shape: 'tee', color: 'black', price: 119.90, promo: false },
  { id: 'bas-2', name: 'CAMISA BASIC BRANCA', category: 'basica', imageFront: 'img/basic-branca.png', imageBack: 'img/basic-branca-verso.png', shape: 'tee', color: 'white', price: 119.90, promo: false },
  { id: 'bas-3', name: 'CAMISA BASIC CINZA', category: 'basica', imageFront: 'img/basic-cinza.png', imageBack: 'img/basic-cinza-verso.png', shape: 'tee', color: 'grey', price: 119.90, promo: false },
  { id: 'bas-4', name: 'CAMISA BASIC VERMELHA', category: 'basica', imageFront: 'img/basic-vermelha.png', imageBack: 'img/basic-vermelha-verso.png', shape: 'tee', color: 'rose', price: 119.90, promo: false },

  // 4. MOLETOM
  { id: 'mol-1', name: 'CREWNECK SAND', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'sand', price: 199.90, promo: false },
  { id: 'mol-2', name: 'CREWNECK ROSE', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'rose', price: 199.90, promo: false },
  { id: 'mol-3', name: 'CREWNECK BLACK', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'black', price: 199.90, promo: false },
  { id: 'mol-4', name: 'CREWNECK NAVY', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'navy', price: 199.90, promo: false },

  // 5. STREETWEAR
  { id: 'str-1', name: 'STREET BOXY BLACK', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'black', price: 139.90, promo: false },
  { id: 'str-2', name: 'STREET BOXY SAND', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'sand', price: 139.90, promo: false },
  { id: 'str-3', name: 'STREET HOODIE GREEN', category: 'streetwear', imageFront: null, imageBack: null, shape: 'hoodie', color: 'green', price: 219.90, promo: false },
  { id: 'str-4', name: 'STREET BOXY NAVY', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'navy', price: 139.90, promo: false }
];

function renderGarmentSVG(product, side = 'front') {
  const pal = PALETTE[product.color] || PALETTE.black;
  const tagText = side === 'back' ? 'BACK' : 'VIBE';

  if (product.shape === 'tank') {
    return `
      <svg viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 12 H47 C47 22 73 22 73 12 H84 L80 44 C78 60 84 110 88 140 H32 C36 110 42 60 40 44 Z"
              fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2" stroke-linejoin="round"/>
        <text x="60" y="80" text-anchor="middle" fill="${pal.accent}" font-size="9" font-weight="800" letter-spacing="1.2">${tagText}</text>
      </svg>
    `;
  }

  if (product.shape === 'hoodie') {
    return `
      <svg viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M41 14 C47 24 73 24 79 14 L108 34 L114 102 L94 106 L90 60 L90 140 H30 L30 60 L26 106 L6 102 L12 34 Z"
              fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2" stroke-linejoin="round"/>
        <text x="60" y="70" text-anchor="middle" fill="${pal.accent}" font-size="9" font-weight="800" letter-spacing="1.2">${tagText}</text>
      </svg>
    `;
  }

  if (product.shape === 'boxy') {
    return `
      <svg viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M41 16 C48 25 72 25 79 16 L110 34 L102 64 L86 58 L86 132 H34 L34 58 L18 64 L10 34 Z"
              fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2" stroke-linejoin="round"/>
        <text x="60" y="74" text-anchor="middle" fill="${pal.accent}" font-size="9" font-weight="800" letter-spacing="1.2">${tagText}</text>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M43 16 C49 24 71 24 77 16 L106 32 L97 60 L83 52 L83 136 H37 L37 52 L23 60 L14 32 Z"
            fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2" stroke-linejoin="round"/>
      <text x="60" y="74" text-anchor="middle" fill="${pal.accent}" font-size="9" font-weight="800" letter-spacing="1.2">${tagText}</text>
    </svg>
  `;
}

function renderArtwork(product, side = 'front') {
  const src = side === 'back' ? (product.imageBack || product.imageFront) : (product.imageFront || product.imageBack);
  if (src) {
    return `<img src="${src}" alt="${product.name}" onerror="this.onerror=null; this.outerHTML=renderGarmentSVG(PRODUCTS.find(x=>x.id==='${product.id}')||{}, '${side}');">`;
  }
  return renderGarmentSVG(product, side);
}

let cart = JSON.parse(localStorage.getItem('vibe_cart')) || [];
let spotlightProduct = PRODUCTS.find(p => p.id === 'bas-1') || PRODUCTS[0];
let spotlightSide = 'front';
let spotlightSize = 'G';

function formatBRL(v) {
  return 'R$ ' + v.toFixed(2).replace('.', ',');
}

function saveCart() {
  localStorage.setItem('vibe_cart', JSON.stringify(cart));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelectorAll('.main-nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.page === pageId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToRack(sectionId, chipEl = null) {
  showPage('home');
  if (chipEl) {
    document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
    chipEl.classList.add('active');
  }
  setTimeout(() => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 40);
}

function renderRackBlock(title, items) {
  const fourItems = items.slice(0, 4);
  return `
    <div class="rack-header">
      <span class="rack-title">${title}</span>
      <span class="rack-count">${fourItems.length} peças</span>
    </div>
    <div class="rack-rod-wrap">
      <span class="rack-rod-cap"></span>
      <div class="rack-rod"></div>
      <span class="rack-rod-cap"></span>
    </div>
    <div class="rack-strip">
      ${fourItems.map(p => `
        <div class="rack-piece" onclick="openSpotlight('${p.id}')">
          <div class="piece-hook"></div>
          <div class="piece-art">${renderArtwork(p, 'front')}</div>
          <div class="piece-mini-label">${p.name}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderRacks() {
  document.getElementById('racksContainer').innerHTML = CATEGORIES.map(cat => `
    <section id="${cat.id}" class="rack-section">
      ${renderRackBlock(cat.title, PRODUCTS.filter(cat.filter))}
    </section>
  `).join('');

  document.getElementById('promoRackContainer').innerHTML = `
    <section class="rack-section">
      ${renderRackBlock('PROMOÇÃO', PRODUCTS.filter(p => p.promo))}
    </section>
  `;
}

function openSpotlight(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  spotlightProduct = prod;
  spotlightSide = 'front';
  spotlightSize = 'G';

  document.getElementById('spotlightTitle').textContent = prod.name;
  document.getElementById('spotlightPrice').textContent = formatBRL(prod.price);

  // Variantes ao lado direito como no vídeo
  const group = PRODUCTS.filter(p => p.category === prod.category && p.promo === prod.promo).slice(0, 3);
  document.getElementById('spotlightVariants').innerHTML = group.map(item => `
    <button type="button"
            class="variant-mini ${item.id === prod.id ? 'active' : ''}"
            title="${item.name}"
            onclick="openSpotlight('${item.id}')">
      ${renderArtwork(item, 'front')}
    </button>
  `).join('');

  document.querySelectorAll('#spotlightSizes button').forEach(btn => {
    btn.classList.toggle('active', btn.textContent === spotlightSize);
  });

  syncSpotlightSideUI();

  document.getElementById('spotlightAddBtn').onclick = () => {
    addToCart(spotlightProduct.id, spotlightSize);
  };

  document.getElementById('spotlightWaBtn').onclick = () => {
    const msg = `Olá Vibe Company! Quero a *${spotlightProduct.name}* (Tamanho *${spotlightSize}*, lado *${spotlightSide.toUpperCase()}*) — ${formatBRL(spotlightProduct.price)}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  showPage('spotlight');
}

function setSpotlightSide(side) {
  spotlightSide = side;
  syncSpotlightSideUI();
}

function syncSpotlightSideUI() {
  const sw = document.getElementById('sideSwitch');
  sw.classList.toggle('is-back', spotlightSide === 'back');

  document.querySelectorAll('.side-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.side === spotlightSide);
  });

  document.getElementById('spotlightGarment').innerHTML = renderArtwork(spotlightProduct, spotlightSide);
}

function setSpotlightSize(size, btn) {
  spotlightSize = size;
  document.querySelectorAll('#spotlightSizes button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function addToCart(productId, size = 'G') {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const found = cart.find(i => i.id === prod.id && i.size === size);
  if (found) found.qty += 1;
  else {
    cart.push({
      id: prod.id,
      name: prod.name,
      imageFront: prod.imageFront,
      imageBack: prod.imageBack,
      shape: prod.shape,
      color: prod.color,
      price: prod.price,
      size,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${prod.name} (${size}) adicionado`);
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  updateCartUI();
}

function removeItem(idx) {
  cart.splice(idx, 1);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((acc, i) => acc + i.qty, 0);
  document.getElementById('cartCount').textContent = count;

  const listEl = document.getElementById('cartItems');
  if (!cart.length) {
    listEl.innerHTML = `<div class="empty-msg">Seu carrinho está vazio. Clique em uma peça na arara para escolher.</div>`;
    document.getElementById('subtotal').textContent = 'R$ 0,00';
    document.getElementById('shippingText').textContent = 'A calcular';
    document.getElementById('total').textContent = 'R$ 0,00';
    return;
  }

  let subtotal = 0;
  listEl.innerHTML = cart.map((item, i) => {
    const line = item.price * item.qty;
    subtotal += line;
    return `
      <div class="cart-row-item">
        <div class="cart-mini-thumb">${renderArtwork(item, 'front')}</div>
        <div class="cart-item-body">
          <strong>${item.name}</strong>
          <span>Tam: ${item.size} • ${formatBRL(item.price)}</span>
          <div class="qty-box">
            <button type="button" onclick="changeQty(${i}, -1)">-</button>
            <span>${item.qty}</span>
            <button type="button" onclick="changeQty(${i}, 1)">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <strong style="display:block;font-size:13px;">${formatBRL(line)}</strong>
          <button type="button" class="remove-x" onclick="removeItem(${i})">✕</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('subtotal').textContent = formatBRL(subtotal);
  document.getElementById('shippingText').textContent = subtotal >= 199.90 ? 'Grátis' : 'A combinar';
  document.getElementById('total').textContent = formatBRL(subtotal);
}

function checkoutWhatsApp() {
  if (!cart.length) {
    showToast('Adicione uma peça ao carrinho primeiro.');
    return;
  }

  const name = document.getElementById('customerName').value.trim();
  const payment = document.getElementById('paymentMethod').value;
  const city = document.getElementById('deliveryCity').value.trim();

  let subtotal = 0;
  const lines = cart.map(i => {
    const t = i.price * i.qty;
    subtotal += t;
    return `• ${i.qty}x ${i.name} (${i.size}) — ${formatBRL(t)}`;
  }).join('\n');

  let msg = `Olá *VIBE COMPANY*! Pedido:\n\n${lines}\n\nTotal: *${formatBRL(subtotal)}*\nPagamento: ${payment}`;
  if (name) msg += `\nNome: ${name}`;
  if (city) msg += `\nLocal: ${city}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

function openDirectWhatsApp() {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá Vibe Company!')}`, '_blank');
}

renderRacks();
updateCartUI();