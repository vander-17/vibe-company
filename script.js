// TROQUE PELO NÚMERO REAL DA LOJA (55 + DDD + NÚMERO)
const WHATSAPP_NUMBER = '5591999999999';

// As 5 categorias pedidas
const CATEGORIES = [
  { id: 'cat-promocao', title: 'Promoção', subtitle: 'Descontos especiais por tempo limitado', filter: p => p.promo === true },
  { id: 'cat-regata', title: 'Regata', subtitle: 'Leves e respiráveis para o calor e treino', filter: p => p.category === 'regata' },
  { id: 'cat-basica', title: 'Camisa Básica', subtitle: 'Essenciais 100% algodão para todos os dias', filter: p => p.category === 'basica' },
  { id: 'cat-moletom', title: 'Moletom', subtitle: 'Conforto encorpado com estilo urbano', filter: p => p.category === 'moletom' },
  { id: 'cat-streetwear', title: 'Streetwear', subtitle: 'Modelagens marcantes e visual autêntico', filter: p => p.category === 'streetwear' }
];

// Catálogo inicial com peças em todas as 5 categorias
const PRODUCTS = [
  // PROMOÇÃO
  {
    id: 'promo-basica-preta',
    name: 'Basic Preta (30% OFF)',
    category: 'basica',
    icon: '👕',
    color: 'black',
    colorLabel: 'PRETO',
    price: 83.93,
    oldPrice: 119.90,
    promo: true,
    tag: '-30% OFF',
    desc: 'Camisa Basic Preta em algodão penteado com 30% de desconto.'
  },
  {
    id: 'promo-regata-branca',
    name: 'Regata Vibe Branca (25% OFF)',
    category: 'regata',
    icon: '🎽',
    color: 'white',
    colorLabel: 'BRANCO',
    price: 67.40,
    oldPrice: 89.90,
    promo: true,
    tag: '-25% OFF',
    desc: 'Regata fresca de modelagem solta com desconto promocional.'
  },
  {
    id: 'promo-moletom-cinza',
    name: 'Moletom Core Cinza (20% OFF)',
    category: 'moletom',
    icon: '🧥',
    color: 'grey',
    colorLabel: 'CINZA',
    price: 159.90,
    oldPrice: 199.90,
    promo: true,
    tag: '-20% OFF',
    desc: 'Moletom macio por dentro e estruturado por fora.'
  },
  {
    id: 'promo-street-verde',
    name: 'Oversized Vibe Verde (20% OFF)',
    category: 'streetwear',
    icon: '👕',
    color: 'green',
    colorLabel: 'VERDE MILITAR',
    price: 111.90,
    oldPrice: 139.90,
    promo: true,
    tag: '-20% OFF',
    desc: 'Caimento boxy streetwear com preço promocional.'
  },

  // REGATA
  {
    id: 'regata-preta',
    name: 'Regata Vibe Preta',
    category: 'regata',
    icon: '🎽',
    color: 'black',
    colorLabel: 'PRETO',
    price: 89.90,
    oldPrice: null,
    promo: false,
    tag: 'REGATA',
    desc: 'Regata preta com cava ajustada e tecido leve de alta durabilidade.'
  },
  {
    id: 'regata-branca',
    name: 'Regata Vibe Branca',
    category: 'regata',
    icon: '🎽',
    color: 'white',
    colorLabel: 'BRANCO',
    price: 89.90,
    oldPrice: null,
    promo: false,
    tag: 'REGATA',
    desc: 'Regata branca versátil para dias quentes e composições casuais.'
  },
  {
    id: 'regata-cinza',
    name: 'Regata Vibe Cinza',
    category: 'regata',
    icon: '🎽',
    color: 'grey',
    colorLabel: 'CINZA',
    price: 89.90,
    oldPrice: null,
    promo: false,
    tag: 'REGATA',
    desc: 'Regata cinza mescla com toque macio e caimento confortável.'
  },
  {
    id: 'regata-marinho',
    name: 'Regata Vibe Marinho',
    category: 'regata',
    icon: '🎽',
    color: 'navy',
    colorLabel: 'AZUL MARINHO',
    price: 89.90,
    oldPrice: null,
    promo: false,
    tag: 'REGATA',
    desc: 'Regata azul marinho com acabamento limpo e gola reforçada.'
  },

  // CAMISA BÁSICA
  {
    id: 'basic-preta',
    name: 'Camisa Basic Preta',
    category: 'basica',
    icon: '👕',
    color: 'black',
    colorLabel: 'PRETO',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'CAMISA BÁSICA',
    desc: 'Camisa básica preta 100% algodão fio 30.1 penteado com gola reforçada.'
  },
  {
    id: 'basic-branca',
    name: 'Camisa Basic Branca',
    category: 'basica',
    icon: '👕',
    color: 'white',
    colorLabel: 'BRANCO',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'CAMISA BÁSICA',
    desc: 'Camisa básica branca encorpada e alinhada para qualquer ocasião.'
  },
  {
    id: 'basic-cinza',
    name: 'Camisa Basic Cinza',
    category: 'basica',
    icon: '👕',
    color: 'grey',
    colorLabel: 'CINZA',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'CAMISA BÁSICA',
    desc: 'Camisa básica cinza com ótimo caimento e toque suave.'
  },
  {
    id: 'basic-verde',
    name: 'Camisa Basic Verde',
    category: 'basica',
    icon: '👕',
    color: 'green',
    colorLabel: 'VERDE MILITAR',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'CAMISA BÁSICA',
    desc: 'Camisa básica verde militar com assinatura Vibe Company.'
  },

  // MOLETOM
  {
    id: 'moletom-preto',
    name: 'Moletom Vibe Preto',
    category: 'moletom',
    icon: '🧥',
    color: 'black',
    colorLabel: 'PRETO',
    price: 199.90,
    oldPrice: null,
    promo: false,
    tag: 'MOLETOM',
    desc: 'Moletom preto encorpado com punhos firmes e visual minimalista.'
  },
  {
    id: 'moletom-areia',
    name: 'Moletom Vibe Areia',
    category: 'moletom',
    icon: '🧥',
    color: 'sand',
    colorLabel: 'AREIA',
    price: 199.90,
    oldPrice: null,
    promo: false,
    tag: 'MOLETOM',
    desc: 'Moletom tom areia sofisticado com excelente estrutura.'
  },
  {
    id: 'moletom-cinza',
    name: 'Moletom Vibe Cinza',
    category: 'moletom',
    icon: '🧥',
    color: 'grey',
    colorLabel: 'CINZA',
    price: 199.90,
    oldPrice: null,
    promo: false,
    tag: 'MOLETOM',
    desc: 'Moletom cinza clássico para dias mais frescos com máximo conforto.'
  },
  {
    id: 'moletom-marinho',
    name: 'Moletom Vibe Marinho',
    category: 'moletom',
    icon: '🧥',
    color: 'navy',
    colorLabel: 'AZUL MARINHO',
    price: 199.90,
    oldPrice: null,
    promo: false,
    tag: 'MOLETOM',
    desc: 'Moletom azul marinho com acabamento resistente e caimento limpo.'
  },

  // STREETWEAR
  {
    id: 'street-boxy-preta',
    name: 'Boxy Tee Vibe Preto',
    category: 'streetwear',
    icon: '👕',
    color: 'black',
    colorLabel: 'PRETO',
    price: 139.90,
    oldPrice: null,
    promo: false,
    tag: 'STREETWEAR',
    desc: 'Modelagem boxy mais larga e levemente encurtada, tendência urbana.'
  },
  {
    id: 'street-boxy-areia',
    name: 'Boxy Tee Vibe Areia',
    category: 'streetwear',
    icon: '👕',
    color: 'sand',
    colorLabel: 'AREIA',
    price: 139.90,
    oldPrice: null,
    promo: false,
    tag: 'STREETWEAR',
    desc: 'Peça streetwear em tom areia com gola alta em ribana.'
  },
  {
    id: 'street-hoodie-verde',
    name: 'Street Hoodie Verde',
    category: 'streetwear',
    icon: '🧥',
    color: 'green',
    colorLabel: 'VERDE MILITAR',
    price: 219.90,
    oldPrice: null,
    promo: false,
    tag: 'STREETWEAR',
    desc: 'Hoodie streetwear com presença marcante e tecido pesado.'
  },
  {
    id: 'street-hoodie-marinho',
    name: 'Street Hoodie Marinho',
    category: 'streetwear',
    icon: '🧥',
    color: 'navy',
    colorLabel: 'AZUL MARINHO',
    price: 219.90,
    oldPrice: null,
    promo: false,
    tag: 'STREETWEAR',
    desc: 'Hoodie azul marinho com visual urbano e acabamento premium.'
  }
];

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

function createRackCard(product, index) {
  if (!selectedSizes[product.id]) selectedSizes[product.id] = 'G';
  const activeSize = selectedSizes[product.id];

  return `
    <div class="rack-card ${index === 0 ? 'focused' : ''}" onclick="focusRackCard(this)">
      <div class="rack-hanger"></div>
      ${product.promo ? `<span class="badge">${product.tag}</span>` : ''}

      <div class="card-clickable" onclick="event.stopPropagation(); openProductDetail('${product.id}')">
        <div class="img ${product.color}">${product.icon}</div>
        <div class="card-title">${product.name}</div>
        <div class="card-sub">${product.colorLabel} • Ver detalhes</div>
      </div>

      <div>
        <div class="price-box">
          ${product.oldPrice ? `<span class="old">${formatBRL(product.oldPrice)}</span>` : ''}
          <span class="price">${formatBRL(product.price)}</span>
        </div>

        <div class="card-sizes" onclick="event.stopPropagation()">
          ${['P', 'M', 'G', 'GG'].map(size => `
            <button type="button"
              class="${activeSize === size ? 'active' : ''}"
              onclick="selectCardSize('${product.id}', '${size}', this)">
              ${size}
            </button>
          `).join('')}
        </div>

        <button class="btn btn-black" onclick="event.stopPropagation(); addToCart('${product.id}')">
          Adicionar
        </button>
      </div>
    </div>
  `;
}

function focusRackCard(cardEl) {
  const track = cardEl.parentElement;
  track.querySelectorAll('.rack-card').forEach(c => c.classList.remove('focused'));
  cardEl.classList.add('focused');
  cardEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function slideRack(trackId, direction) {
  const track = document.getElementById(trackId);
  if (!track) return;
  track.scrollBy({ left: direction * 270, behavior: 'smooth' });
}

function renderAllRacks() {
  const container = document.getElementById('categoriesContainer');

  container.innerHTML = CATEGORIES.map(cat => {
    const items = PRODUCTS.filter(cat.filter);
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

        <div class="rack-wrapper">
          <div class="rack-rail"></div>
          <div id="${trackId}" class="rack-track">
            ${items.map((prod, idx) => createRackCard(prod, idx)).join('')}
          </div>
        </div>
      </section>
    `;
  }).join('');

  // Renderiza também a aba Promoções usando o mesmo estilo de arara
  const promoItems = PRODUCTS.filter(p => p.promo);
  document.getElementById('promoRackContainer').innerHTML = `
    <section class="category-section">
      <div class="section-header">
        <div>
          <h2>Ofertas da Semana</h2>
          <p>Deslizamento interativo pelas peças promocionais</p>
        </div>
        <div class="rack-controls">
          <button type="button" class="rack-arrow" aria-label="Anterior" onclick="slideRack('track-promo-page', -1)">‹</button>
          <button type="button" class="rack-arrow" aria-label="Próximo" onclick="slideRack('track-promo-page', 1)">›</button>
        </div>
      </div>
      <div class="rack-wrapper">
        <div class="rack-rail"></div>
        <div id="track-promo-page" class="rack-track">
          ${promoItems.map((prod, idx) => createRackCard(prod, idx)).join('')}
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

  const imgBox = document.getElementById('detailImg');
  imgBox.className = `img-big ${product.color}`;
  document.getElementById('detailIcon').textContent = product.icon;
  document.getElementById('detailColorTag').textContent = product.colorLabel;
  document.getElementById('detailBadge').textContent = product.tag;
  document.getElementById('detailName').textContent = product.name;
  document.getElementById('detailDesc').textContent = product.desc;
  document.getElementById('detailPrice').textContent = formatBRL(product.price);

  const oldEl = document.getElementById('detailOldPrice');
  if (product.oldPrice) {
    oldEl.style.display = 'inline-block';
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
      icon: product.icon,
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
        <div class="cart-thumb ${item.color}">${item.icon || '👕'}</div>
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