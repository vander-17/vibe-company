// TROQUE PELO NÚMERO REAL DA LOJA (55 + DDD + NÚMERO)
const WHATSAPP_NUMBER = '5591999999999';

// As 5 categorias solicitadas
const CATEGORIES = [
  { id: 'cat-promocao', title: 'Promoção', subtitle: '4 peças em oferta especial', filter: p => p.promo === true },
  { id: 'cat-regata', title: 'Regata', subtitle: '4 regatas leves para o dia a dia', filter: p => !p.promo && p.category === 'regata' },
  { id: 'cat-basica', title: 'Camisa Básica', subtitle: '4 camisas básicas 100% algodão', filter: p => !p.promo && p.category === 'basica' },
  { id: 'cat-moletom', title: 'Moletom', subtitle: '4 moletons encorpados', filter: p => !p.promo && p.category === 'moletom' },
  { id: 'cat-streetwear', title: 'Streetwear', subtitle: '4 peças urbanas em destaque', filter: p => !p.promo && p.category === 'streetwear' }
];

const PALETTE = {
  black:  { fill: '#141416', stroke: '#09090b', accent: '#ffffff', label: 'PRETO' },
  white:  { fill: '#f8fafc', stroke: '#cbd5e1', accent: '#111111', label: 'BRANCO' },
  grey:   { fill: '#9ca3af', stroke: '#6b7280', accent: '#111111', label: 'CINZA' },
  green:  { fill: '#4d6138', stroke: '#364526', accent: '#f3f4f6', label: 'VERDE' },
  navy:   { fill: '#1e293b', stroke: '#0f172a', accent: '#e2e8f0', label: 'MARINHO' },
  sand:   { fill: '#dfd3be', stroke: '#b8a98e', accent: '#1f2937', label: 'AREIA' },
  rose:   { fill: '#e8b4bc', stroke: '#c78c96', accent: '#1f2937', label: 'ROSA' }
};

// 4 peças em cada uma das 5 categorias = 20 peças totais
const PRODUCTS = [
  // 1. PROMOÇÃO (4 peças)
  { id: 'promo-1', name: 'Vibe Basic Black', category: 'basica', shape: 'tee', color: 'black', price: 83.93, oldPrice: 119.90, promo: true, tag: '-30%', desc: 'Camisa básica preta em algodão penteado com desconto promocional.' },
  { id: 'promo-2', name: 'Vibe Tank White', category: 'regata', shape: 'tank', color: 'white', price: 67.40, oldPrice: 89.90, promo: true, tag: '-25%', desc: 'Regata branca leve e respirável com desconto especial.' },
  { id: 'promo-3', name: 'Core Hoodie Grey', category: 'moletom', shape: 'hoodie', color: 'grey', price: 159.90, oldPrice: 199.90, promo: true, tag: '-20%', desc: 'Moletom cinza macio com capuz e bolso canguru.' },
  { id: 'promo-4', name: 'Boxy Tee Olive', category: 'streetwear', shape: 'boxy', color: 'green', price: 111.90, oldPrice: 139.90, promo: true, tag: '-20%', desc: 'Camiseta boxy streetwear verde oliva em oferta.' },

  // 2. REGATA (4 peças)
  { id: 'reg-1', name: 'Tank Top Onyx', category: 'regata', shape: 'tank', color: 'black', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata preta com caimento limpo e acabamento reforçado.' },
  { id: 'reg-2', name: 'Tank Top Cloud', category: 'regata', shape: 'tank', color: 'white', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata branca confortável para calor e treinos.' },
  { id: 'reg-3', name: 'Tank Top Ash', category: 'regata', shape: 'tank', color: 'grey', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata cinza mescla com toque suave.' },
  { id: 'reg-4', name: 'Tank Top Navy', category: 'regata', shape: 'tank', color: 'navy', price: 89.90, oldPrice: null, promo: false, tag: 'REGATA', desc: 'Regata azul marinho com modelagem versátil.' },

  // 3. CAMISA BÁSICA (4 peças)
  { id: 'bas-1', name: 'Basic Tee Black', category: 'basica', shape: 'tee', color: 'black', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa básica preta 100% algodão fio 30.1 penteado.' },
  { id: 'bas-2', name: 'Basic Tee White', category: 'basica', shape: 'tee', color: 'white', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa básica branca encorpada de uso diário.' },
  { id: 'bas-3', name: 'Basic Tee Sand', category: 'basica', shape: 'tee', color: 'sand', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa básica tom areia com gola canelada.' },
  { id: 'bas-4', name: 'Basic Tee Forest', category: 'basica', shape: 'tee', color: 'green', price: 119.90, oldPrice: null, promo: false, tag: 'BÁSICA', desc: 'Camisa básica verde escuro com costura reforçada.' },

  // 4. MOLETOM (4 peças)
  { id: 'mol-1', name: 'Crewneck Sand', category: 'moletom', shape: 'hoodie', color: 'sand', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom areia estruturado com ótimo caimento.' },
  { id: 'mol-2', name: 'Crewneck Rose', category: 'moletom', shape: 'hoodie', color: 'rose', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom tom suave com interior felpado macio.' },
  { id: 'mol-3', name: 'Crewneck Black', category: 'moletom', shape: 'hoodie', color: 'black', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom preto minimalista e resistente.' },
  { id: 'mol-4', name: 'Crewneck Navy', category: 'moletom', shape: 'hoodie', color: 'navy', price: 199.90, oldPrice: null, promo: false, tag: 'MOLETOM', desc: 'Moletom azul marinho com punhos firmes.' },

  // 5. STREETWEAR (4 peças)
  { id: 'str-1', name: 'Street Boxy Black', category: 'streetwear', shape: 'boxy', color: 'black', price: 139.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Modelagem boxy ampla e contemporânea em preto.' },
  { id: 'str-2', name: 'Street Boxy Sand', category: 'streetwear', shape: 'boxy', color: 'sand', price: 139.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Peça streetwear em areia com visual urbano.' },
  { id: 'str-3', name: 'Street Hoodie Green', category: 'streetwear', shape: 'hoodie', color: 'green', price: 219.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Moletom streetwear verde com presença marcante.' },
  { id: 'str-4', name: 'Street Boxy Navy', category: 'streetwear', shape: 'boxy', color: 'navy', price: 139.90, oldPrice: null, promo: false, tag: 'STREETWEAR', desc: 'Camiseta boxy marinho com estampa discreta Vibe.' }
];

// Gera silhueta limpa da roupa (sem quadrado de fundo)
function renderGarmentSVG(product) {
  const pal = PALETTE[product.color] || PALETTE.black;
  const label = product.name.split(' ')[0].toUpperCase();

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
        <path d="M53 18 C59 31 81 31 87 18" stroke="${pal.stroke}" stroke-width="2" fill="none"/>
        <path d="M50 106 H90 L94 134 H46 Z" stroke="${pal.stroke}" stroke-width="1.6" fill="none" opacity="0.6"/>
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

  // Padrão: camisa básica (tee)
  return `
    <svg class="garment-svg" viewBox="0 0 140 165" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 18 C56 27 84 27 90 18 L122 36 L112 66 L96 58 L96 148 H44 L44 58 L28 66 L18 36 Z"
            fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
      <text x="70" y="82" text-anchor="middle" fill="${pal.accent}" font-size="11" font-weight="800" letter-spacing="1.5">${label}</text>
    </svg>
  `;
}

let cart = JSON.parse(localStorage.getItem('vibe_cart')) || [];
let selectedSizes = {};
let currentDetailProduct = PRODUCTS[0];
let currentDetailSize = 'G';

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

function createHangerItem(product, index) {
  if (!selectedSizes[product.id]) selectedSizes[product.id] = 'G';
  const activeSize = selectedSizes[product.id];

  return `
    <div class="hanger-item ${index === 0 ? 'active' : ''}"
         onmouseenter="setActiveHanger(this, false)"
         onclick="setActiveHanger(this, true)">
      <div class="hanger-hook"></div>

      <div class="garment-visual" ondblclick="event.stopPropagation(); openProductDetail('${product.id}')">
        ${product.promo ? `<span class="promo-tag-floating">${product.tag}</span>` : ''}
        ${renderGarmentSVG(product)}
      </div>

      <div class="garment-meta" onclick="event.stopPropagation(); openProductDetail('${product.id}')">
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
            ${items.map((prod, idx) => createHangerItem(prod, idx)).join('')}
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
          <p>Passe o mouse ou clique na peça para destacar</p>
        </div>
        <div class="rack-controls">
          <button type="button" class="rack-arrow" aria-label="Anterior" onclick="slideRack('track-promo-page', -1)">‹</button>
          <button type="button" class="rack-arrow" aria-label="Próximo" onclick="slideRack('track-promo-page', 1)">›</button>
        </div>
      </div>
      <div class="rack-stage">
        <div class="rack-bar"></div>
        <div id="track-promo-page" class="rack-track">
          ${promoItems.map((prod, idx) => createHangerItem(prod, idx)).join('')}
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

function openProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  currentDetailProduct = product;
  currentDetailSize = selectedSizes[productId] || 'G';

  const pal = PALETTE[product.color] || PALETTE.black;
  document.getElementById('detailVisual').innerHTML = renderGarmentSVG(product);
  document.getElementById('detailColorTag').textContent = pal.label;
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

  document.getElementById('detailAddBtn').onclick = () => {
    addToCart(product.id, currentDetailSize);
  };

  document.getElementById('detailWhatsBtn').onclick = () => {
    const msg = `Olá Vibe Company! Tenho interesse na *${product.name}* (Tamanho: *${currentDetailSize}*) no valor de *${formatBRL(product.price)}*.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  showPage('produto');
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
        <div class="cart-thumb">${renderGarmentSVG(item)}</div>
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