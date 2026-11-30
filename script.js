// TROQUE PELO NÚMERO REAL DA LOJA (55 + DDD + NÚMERO)
const WHATSAPP_NUMBER = '5591985349527';

// Catálogo centralizado (fácil de adicionar ou editar produtos)
const PRODUCTS = [
  {
    id: 'basic-preta',
    name: 'Camisa Basic Preta',
    color: 'black',
    colorLabel: 'PRETO',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'BEST SELLER',
    desc: 'Camiseta básica preta com caimento estruturado, algodão 100% fio 30.1 penteado e gola reforçada.'
  },
  {
    id: 'basic-branca',
    name: 'Camisa Basic Branca',
    color: 'white',
    colorLabel: 'BRANCO',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'BEST SELLER',
    desc: 'Camiseta branca encorpada, zero transparência, ideal para composições casuais ou streetwear.'
  },
  {
    id: 'basic-cinza',
    name: 'Camisa Basic Cinza',
    color: 'grey',
    colorLabel: 'CINZA',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'ESSENTIAL',
    desc: 'Tom cinza versátil com toque macio e costura reforçada ombro a ombro.'
  },
  {
    id: 'basic-verde',
    name: 'Camisa Basic Verde Militar',
    color: 'green',
    colorLabel: 'VERDE MILITAR',
    price: 119.90,
    oldPrice: null,
    promo: false,
    tag: 'DESTAQUE',
    desc: 'Verde militar exclusivo da Vibe Company com acabamento premium e alta durabilidade.'
  },
  {
    id: 'basic-preta-promo',
    name: 'Camisa Basic Preta (Promo)',
    color: 'black',
    colorLabel: 'PRETO',
    price: 83.93,
    oldPrice: 119.90,
    promo: true,
    tag: '-30% OFF',
    desc: 'Mesma qualidade premium da linha Basic Preta com 30% de desconto por tempo limitado.'
  },
  {
    id: 'basic-branca-promo',
    name: 'Camisa Basic Branca (Promo)',
    color: 'white',
    colorLabel: 'BRANCO',
    price: 83.93,
    oldPrice: 119.90,
    promo: true,
    tag: '-30% OFF',
    desc: 'Mesma qualidade premium da linha Basic Branca com 30% de desconto por tempo limitado.'
  }
];

// Estado do carrinho salvo no navegador
let cart = JSON.parse(localStorage.getItem('vibe_cart')) || [];
let selectedSizes = {}; // guarda o tamanho escolhido em cada card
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

// Navegação entre páginas
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Renderiza os cards na Home e na aba Promoções
function renderCatalogs() {
  const bestSellers = PRODUCTS.filter(p => !p.promo);
  const promos = PRODUCTS.filter(p => p.promo);

  document.getElementById('bestSellersGrid').innerHTML = bestSellers.map(createProductCard).join('');
  document.getElementById('promoGrid').innerHTML = promos.map(createProductCard).join('');
}

function createProductCard(product) {
  if (!selectedSizes[product.id]) selectedSizes[product.id] = 'G';
  const activeSize = selectedSizes[product.id];

  return `
    <div class="card">
      ${product.promo ? `<span class="badge">${product.tag}</span>` : ''}
      <div class="card-clickable" onclick="openProductDetail('${product.id}')">
        <div class="img ${product.color}">👕</div>
        <div class="card-title">${product.name}</div>
        <div class="card-sub">100% Algodão • Ver detalhes</div>
      </div>

      <div>
        <div class="price-box">
          ${product.oldPrice ? `<span class="old">${formatBRL(product.oldPrice)}</span>` : ''}
          <span class="price">${formatBRL(product.price)}</span>
        </div>

        <div class="card-sizes">
          ${['P', 'M', 'G', 'GG'].map(size => `
            <button type="button"
              class="${activeSize === size ? 'active' : ''}"
              onclick="selectCardSize('${product.id}', '${size}', this)">
              ${size}
            </button>
          `).join('')}
        </div>

        <button class="btn btn-black" onclick="addToCart('${product.id}')">
          Adicionar
        </button>
      </div>
    </div>
  `;
}

function selectCardSize(productId, size, btn) {
  selectedSizes[productId] = size;
  const parent = btn.parentElement;
  parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// Abre tela detalhada do produto
function openProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  currentDetailProduct = product;
  currentDetailSize = selectedSizes[productId] || 'G';

  const imgBox = document.getElementById('detailImg');
  imgBox.className = `img-big ${product.color}`;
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

// Adiciona item ao carrinho agrupando por produto + tamanho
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
        <p style="margin-top:6px;">Escolha suas peças favoritas na vitrine para começar.</p>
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
        <div class="cart-thumb ${item.color}">👕</div>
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

// Envia o pedido completo para o WhatsApp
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

// Inicialização
renderCatalogs();
updateCartUI();