// TROQUE PELO NÚMERO REAL DA LOJA (55 + DDD + NÚMERO)
const WHATSAPP_NUMBER = '5591999999999';

const CATEGORIES = [
  { id: 'cat-promocao', title: 'Promoção', subtitle: '4 peças em oferta especial', filter: p => p.promo === true },
  { id: 'cat-regata', title: 'Regata', subtitle: '4 regatas leves para o dia a dia', filter: p => !p.promo && p.category === 'regata' },
  { id: 'cat-basica', title: 'Camisa Básica', subtitle: '4 camisas básicas V Company • Frente e Verso', filter: p => !p.promo && p.category === 'basica' },
  { id: 'cat-moletom', title: 'Moletom', subtitle: '4 moletons encorpados', filter: p => !p.promo && p.category === 'moletom' },
  { id: 'cat-streetwear', title: 'Streetwear', subtitle: '4 peças urbanas em destaque', filter: p => !p.promo && p.category === 'streetwear' }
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
  { id: 'promo-1', name: 'Basic Preta (30% OFF)', category: 'basica', imageFront: 'img/basic-preta.png', imageBack: 'img/basic-preta-verso.png', shape: 'tee', color: 'black', price: 83.93, oldPrice: 119.90, promo: true, tag: '-30%', desc: 'Camisa Basic Preta V Company com desconto promocional.' },
  { id: 'promo-2', name: 'Basic Branca (25% OFF)', category: 'basica', imageFront: 'img/basic-branca.png', imageBack: 'img/basic-branca-verso.png', shape: 'tee', color: 'white', price: 89.90, oldPrice: 119.90, promo: true, tag: '-25%', desc: 'Camisa Basic Branca V Company com desconto especial.' },
  { id: 'promo-3', name: 'Core Hoodie Grey (20% OFF)', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'grey', price: 159.90, oldPrice: 199.90, promo: true, tag: '-20%', desc: 'Moletom cinza macio com capuz e bolso canguru.' },
  { id: 'promo-4', name: 'Boxy Tee Olive (20% OFF)', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'green', price: 111.90, oldPrice: 139.90, promo: true, tag: '-20%', desc: 'Camiseta boxy streetwear verde oliva em oferta.' },

  // 2. REGATA
  { id: 'reg-1', name: 'Tank Top Onyx', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'black', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata preta com caimento limpo e acabamento reforçado.' },
  { id: 'reg-2', name: 'Tank Top Cloud', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'white', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata branca confortável para calor e treinos.' },
  { id: 'reg-3', name: 'Tank Top Ash', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'grey', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata cinza mescla com toque suave.' },
  { id: 'reg-4', name: 'Tank Top Navy', category: 'regata', imageFront: null, imageBack: null, shape: 'tank', color: 'navy', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata azul marinho com modelagem versátil.' },

  // 3. CAMISA BÁSICA (Frente e Verso em img/)
  { id: 'bas-1', name: 'Camisa Basic Preta', category: 'basica', imageFront: 'img/basic-preta.png', imageBack: 'img/basic-preta-verso.png', shape: 'tee', color: 'black', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa Basic V Company Preta — Frente e Verso.' },
  { id: 'bas-2', name: 'Camisa Basic Branca', category: 'basica', imageFront: 'img/basic-branca.png', imageBack: 'img/basic-branca-verso.png', shape: 'tee', color: 'white', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa Basic V Company Branca — Frente e Verso.' },
  { id: 'bas-3', name: 'Camisa Basic Cinza', category: 'basica', imageFront: 'img/basic-cinza.png', imageBack: 'img/basic-cinza-verso.png', shape: 'tee', color: 'grey', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa Basic V Company Cinza — Frente e Verso.' },
  { id: 'bas-4', name: 'Camisa Basic Vermelha', category: 'basica', imageFront: 'img/basic-vermelha.png', imageBack: 'img/basic-vermelha-verso.png', shape: 'tee', color: 'rose', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa Basic V Company Vermelha — Frente e Verso.' },

  // 4. MOLETOM
  { id: 'mol-1', name: 'Crewneck Sand', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'sand', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom areia estruturado com ótimo caimento.' },
  { id: 'mol-2', name: 'Crewneck Rose', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'rose', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom tom suave com interior felpado macio.' },
  { id: 'mol-3', name: 'Crewneck Black', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'black', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom preto minimalista e resistente.' },
  { id: 'mol-4', name: 'Crewneck Navy', category: 'moletom', imageFront: null, imageBack: null, shape: 'hoodie', color: 'navy', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom azul marinho com punhos firmes.' },

  // 5. STREETWEAR
  { id: 'str-1', name: 'Street Boxy Black', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'black', price: 139.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Modelagem boxy ampla e contemporânea em preto.' },
  { id: 'str-2', name: 'Street Boxy Sand', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'sand', price: 139.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Peça streetwear em areia com visual urbano.' },
  { id: 'str-3', name: 'Street Hoodie Green', category: 'streetwear', imageFront: null, imageBack: null, shape: 'hoodie', color: 'green', price: 219.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Moletom streetwear verde com presença marcante.' },
  { id: 'str-4', name: 'Street Boxy Navy', category: 'streetwear', imageFront: null, imageBack: null, shape: 'boxy', color: 'navy', price: 139.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Camiseta boxy marinho com estampa discreta Vibe.' }
];

function renderRealisticHangerSVG() {
  return `
    <div class="realistic-hanger">
      <svg viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M60 17 C60 12.5 54.5 12 54.5 7.5 C54.5 4.2 57 2 60 2 C63.2 2 65.5 4.5 65.5 7.5 C65.5 9.6 64 11 62.2 12"
              stroke="#52525b" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M60 17 C54 21 26 28 13 33.5 C10.2 34.7 10.8 38 14.2 38 L105.8 38 C109.2 38 109.8 34.7 107 33.5 C94 28 66 21 60 17 Z"
              fill="#cbd5e1" stroke="#64748b" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="22" y1="34.5" x2="98" y2="34.5" stroke="#94a3b8" stroke-width="1.3" stroke-linecap="round"/>
      </svg>
    </div>
  `;
}

function renderGarmentSVG(product, side = 'front') {
  const pal = PALETTE[product.color] || PALETTE.black;
  const label = side === 'back' ? 'VERSO' : product.name.split(' ')[0].toUpperCase();

  if (product.shape === 'tank') {
    return `
      <svg class="garment-svg" viewBox="0 0 140 165" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M42 14 H54 C54 25 86 25 86 14 H98 L93 48 C91 64 97 118 101 152 H39 C43 118 49 64 47 48 Z"
              fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <text x="70" y="88" text-anchor="middle" fill="${pal.accent}" font-size="11" font-weight="800" letter-spacing="1.2">${label}</text>
      </svg>
    `;
  }

  if (product.shape === 'hoodie') {
    return `
      <svg class="garment-svg" viewBox="0 0 140 165" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 16 C54 27 86 27 92 16 L124 38 L131 112 L109 116 L104 66 L104 152 H36 L36 66 L31 116 L9 112 L16 38 Z"
              fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <text x="70" y="76" text-anchor="middle" fill="${pal.accent}" font-size="11" font-weight="800" letter-spacing="1.4">${label}</text>
      </svg>
    `;
  }

  if (product.shape === 'boxy') {
    return `
      <svg class="garment-svg" viewBox="0 0 140 165" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 18 C55 28 85 28 92 18 L128 38 L119 72 L100 64 L100 144 H40 L40 64 L21 72 L12 38 Z"
              fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <text x="70" y="82" text-anchor="middle" fill="${pal.accent}" font-size="11" font-weight="800" letter-spacing="1.5">${label}</text>
      </svg>
    `;
  }

  return `
    <svg class="garment-svg" viewBox="0 0 140 165" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 18 C56 27 84 27 90 18 L122 36 L112 66 L96 58 L96 148 H44 L44 58 L28 66 L18 36 Z"
            fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
      <text x="70" y="82" text-anchor="middle" fill="${pal.accent}" font-size="11" font-weight="800" letter-spacing="1.5">${label}</text>
    </svg>
  `;
}

function renderGarmentVisual(product, side = 'front') {
  const chosenSrc = side === 'back'
    ? (product.imageBack || product.imageFront)
    : (product.imageFront || product.imageBack);

  if (chosenSrc) {
    return `<img src="${chosenSrc}" alt="${product.name} (${side === 'back' ? 'Verso' : 'Frente'})" onerror="this.onerror=null; this.replaceWith(createFallbackElement('${product.id}', '${side}'));">`;
  }
  return renderGarmentSVG(product, side);
}

function createFallbackElement(productId, side) {
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  const wrapper = document.createElement('div');
  wrapper.style.width = '100%';
  wrapper.style.height = '100%';
  wrapper.innerHTML = renderGarmentSVG(product, side);
  return wrapper.firstElementChild;
}

let cart = JSON.parse(localStorage.getItem('vibe_cart')) || [];
let selectedSizes = {};
let selectedSides = {};
let currentDetailProduct = PRODUCTS[0];
let currentDetailSize = 'G';
let currentDetailSide = 'front';

function formatBRL(value) {
  return 'R$ ' + value.toFixed(2).replace('.', ',');
}

function saveCart() {
  localStorage.setItem('vibe_cart', JSON.stringify(cart));
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToCategory(sectionId, btn = null) {
  showPage('home');
  if (btn) {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
  }
  setTimeout(() => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

function switchItemSide(productId, side, btn, scopeId = null) {
  selectedSides[productId] = side;
  const container = scopeId ? document.getElementById(scopeId) : btn.closest('.hanger-item');
  if (!container) return;

  const visualBox = container.querySelector('.garment-visual');
  const product = PRODUCTS.find(p => p.id === productId);
  if (visualBox && product) {
    const badgeHtml = product.promo ? `<span class="promo-tag-floating">${product.tag}</span>` : '';
    visualBox.innerHTML = `${badgeHtml}${renderGarmentVisual(product, side)}`;
  }

  container.querySelectorAll('.view-toggle-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.side === side);
  });
}

function createHangerItem(product, index, trackId) {
  if (!selectedSizes[product.id]) selectedSizes[product.id] = 'G';
  if (!selectedSides[product.id]) selectedSides[product.id] = 'front';

  const activeSize = selectedSizes[product.id];
  const activeSide = selectedSides[product.id];
  const uniqueCardId = `${trackId}-${product.id}-${index}`;

  return `
    <div id="${uniqueCardId}" class="hanger-item ${index === 0 ? 'active' : ''}"
         onmouseenter="setActiveHanger(this, false)"
         onclick="setActiveHanger(this, true)">
      ${renderRealisticHangerSVG()}

      <div class="garment-visual" ondblclick="event.stopPropagation(); openProductDetail('${product.id}', selectedSides['${product.id}'] || 'front')">
        ${product.promo ? `<span class="promo-tag-floating">${product.tag}</span>` : ''}
        ${renderGarmentVisual(product, activeSide)}
      </div>

      <div class="view-toggle-bar" onclick="event.stopPropagation()">
        <button type="button"
                class="view-toggle-btn ${activeSide === 'front' ? 'active' : ''}"
                data-side="front"
                onclick="switchItemSide('${product.id}', 'front', this, '${uniqueCardId}')">
          Frente
        </button>
        <button type="button"
                class="view-toggle-btn ${activeSide === 'back' ? 'active' : ''}"
                data-side="back"
                onclick="switchItemSide('${product.id}', 'back', this, '${uniqueCardId}')">
          Verso
        </button>
      </div>

      <div class="garment-meta" onclick="event.stopPropagation(); openProductDetail('${product.id}', selectedSides['${product.id}'] || 'front')">
        <div class="garment-name">${product.name}</div>
        <div class="garment-price-wrap">
          ${product.oldPrice ? `<span class="garment-old">${formatBRL(product.oldPrice)}</span>` : ''}
          <span class="garment-price">${formatBRL(product.price)}</span>
        </div>
      </div>

      <div class="garment-actions" onclick="event.stopPropagation()">
        <div class="mini-sizes">
          ${['P', 'M', 'G', 'GG'].map(size => `
            <button type="button"
              class="${activeSize === size ? 'active' : ''}"
              onclick="selectCardSize('${product.id}', '${size}', this)">
              ${size}
            </button>
          `).join('')}
        </div>
        <button type="button" class="btn btn-sm btn-black" onclick="addToCart('${product.id}')">
          Adicionar
        </button>
      </div>
    </div>
  `;
}

function setActiveHanger(itemEl, shouldCenter = false) {
  const track = itemEl.parentElement;
  if (!track) return;
  track.querySelectorAll('.hanger-item').forEach(el => el.classList.remove('active'));
  itemEl.classList.add('active');
  if (shouldCenter) {
    itemEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function slideRack(trackId, direction) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const items = Array.from(track.querySelectorAll('.hanger-item'));
  if (!items.length) return;

  const currentIdx = items.findIndex(el => el.classList.contains('active'));
  const nextIdx = Math.max(0, Math.min(items.length - 1, (currentIdx === -1 ? 0 : currentIdx) + direction));
  setActiveHanger(items[nextIdx], true);
}

function renderAllRacks() {
  const container = document.getElementById('categoriesContainer');

  container.innerHTML = CATEGORIES.map(cat => {
    const items = PRODUCTS.filter(cat.filter).slice(0, 4);
    const trackId = `track-${cat.id}`;

    return `
      <section id="${cat.id}" class="category-section">
        <div class="section-header">
          <div>
            <h2>${cat.title}</h2>
            <p>${cat.subtitle}</p>
          </div>
          <div class="rack-controls">
            <button type="button" class="rack-arrow" aria-label="Anterior" onclick="slideRack('${trackId}', -1)">‹</button>
            <button type="button" class="rack-arrow" aria-label="Próximo" onclick="slideRack('${trackId}', 1)">›</button>
          </div>
        </div>

        <div class="rack-stage">
          <div class="rack-bar"></div>
          <div id="${trackId}" class="rack-track">
            ${items.map((prod, idx) => createHangerItem(prod, idx, trackId)).join('')}
          </div>
        </div>
      </section>
    `;
  }).join('');

  const promoItems = PRODUCTS.filter(p => p.promo).slice(0, 4);
  document.getElementById('promoRackContainer').innerHTML = `
    <section class="category-section">
      <div class="section-header">
        <div>
          <h2>Ofertas da Semana</h2>
          <p>Passe o mouse ou clique na peça para ver Frente e Verso</p>
        </div>
        <div class="rack-controls">
          <button type="button" class="rack-arrow" aria-label="Anterior" onclick="slideRack('track-promo-page', -1)">‹</button>
          <button type="button" class="rack-arrow" aria-label="Próximo" onclick="slideRack('track-promo-page', 1)">›</button>
        </div>
      </div>
      <div class="rack-stage">
        <div class="rack-bar"></div>
        <div id="track-promo-page" class="rack-track">
          ${promoItems.map((prod, idx) => createHangerItem(prod, idx, 'track-promo-page')).join('')}
        </div>
      </div>
    </section>
  `;
}

function selectCardSize(productId, size, btn) {
  selectedSizes[productId] = size;
  const parent = btn.parentElement;
  parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function updateDetailVisual() {
  document.getElementById('detailVisual').innerHTML = renderGarmentVisual(currentDetailProduct, currentDetailSide);
  document.querySelectorAll('#detailSideSwitch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.side === currentDetailSide);
  });
}

function openProductDetail(productId, side = 'front') {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  currentDetailProduct = product;
  currentDetailSize = selectedSizes[productId] || 'G';
  currentDetailSide = side;

  document.getElementById('detailBadge').textContent = product.tag;
  document.getElementById('detailName').textContent = product.name;
  document.getElementById('detailDesc').textContent = product.desc;
  document.getElementById('detailPrice').textContent = formatBRL(product.price);

  const oldEl = document.getElementById('detailOldPrice');
  if (product.oldPrice) {
    oldEl.style.display = 'inline';
    oldEl.textContent = formatBRL(product.oldPrice);
  } else {
    oldEl.style.display = 'none';
  }

  document.querySelectorAll('#detailSizes button').forEach(btn => {
    btn.classList.toggle('active', btn.textContent === currentDetailSize);
  });

  updateDetailVisual();

  document.getElementById('detailAddBtn').onclick = () => {
    addToCart(product.id, currentDetailSize);
  };

  document.getElementById('detailWhatsBtn').onclick = () => {
    const msg = `Olá Vibe Company! Tenho interesse na *${product.name}* (Tamanho: *${currentDetailSize}*) no valor de *${formatBRL(product.price)}*.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  showPage('produto');
}

function setDetailSide(side) {
  currentDetailSide = side;
  updateDetailVisual();
}

function selectDetailSize(btn, size) {
  currentDetailSize = size;
  document.querySelectorAll('#detailSizes button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function addToCart(productId, forcedSize = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const size = forcedSize || selectedSizes[productId] || 'G';
  const existing = cart.find(item => item.id === productId && item.size === size);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      imageFront: product.imageFront,
      imageBack: product.imageBack,
      shape: product.shape,
      color: product.color,
      price: product.price,
      size: size,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} (${size}) adicionado ao carrinho!`);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalItems;

  const cartItemsEl = document.getElementById('cartItems');

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart">
        <p><strong>Seu carrinho está vazio.</strong></p>
        <p style="margin-top:6px;">Escolha suas peças nas araras para começar.</p>
      </div>
    `;
    document.getElementById('subtotal').textContent = 'R$ 0,00';
    document.getElementById('shippingText').textContent = 'A calcular';
    document.getElementById('total').textContent = 'R$ 0,00';
    return;
  }

  let subtotal = 0;

  cartItemsEl.innerHTML = cart.map((item, i) => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="cart-item">
        <div class="cart-thumb">${renderGarmentVisual(item, 'front')}</div>
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <div class="cart-item-meta">Tamanho: <b>${item.size}</b> • Unitário: ${formatBRL(item.price)}</div>
          <div class="qty-controls">
            <button type="button" onclick="changeQty(${i}, -1)">-</button>
            <span>${item.qty}</span>
            <button type="button" onclick="changeQty(${i}, 1)">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <strong style="display:block; margin-bottom:4px;">${formatBRL(itemTotal)}</strong>
          <button class="remove-btn" onclick="removeItem(${i})" title="Remover item">✕</button>
        </div>
      </div>
    `;
  }).join('');

  const shippingLabel = subtotal >= 199.90 ? 'Grátis' : 'A combinar';
  document.getElementById('subtotal').textContent = formatBRL(subtotal);
  document.getElementById('shippingText').textContent = shippingLabel;
  document.getElementById('total').textContent = formatBRL(subtotal);
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    showToast('Adicione pelo menos uma peça ao carrinho primeiro.');
    return;
  }

  const name = document.getElementById('customerName').value.trim();
  const payment = document.getElementById('paymentMethod').value;
  const city = document.getElementById('deliveryCity').value.trim();

  let subtotal = 0;
  const itemsText = cart.map(item => {
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;
    return `• ${item.qty}x ${item.name} (Tam: ${item.size}) — ${formatBRL(lineTotal)}`;
  }).join('\n');

  const shippingText = subtotal >= 199.90 ? 'Grátis' : 'A combinar';

  let msg = `Olá *VIBE COMPANY*! Gostaria de finalizar meu pedido:\n\n`;
  msg += `*Itens do Pedido:*\n${itemsText}\n\n`;
  msg += `*Subtotal:* ${formatBRL(subtotal)}\n`;
  msg += `*Frete:* ${shippingText}\n`;
  msg += `*Total:* ${formatBRL(subtotal)}\n\n`;
  msg += `*Pagamento:* ${payment}\n`;
  if (name) msg += `*Cliente:* ${name}\n`;
  if (city) msg += `*Local de entrega:* ${city}\n`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

function openDirectWhatsApp() {
  const msg = 'Olá Vibe Company! Vim pelo site e gostaria de tirar uma dúvida.';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

renderAllRacks();
updateCartUI();