const bookingModal = document.querySelector('#booking-modal');
const bookingForm = document.querySelector('#booking-form');
const productName = document.querySelector('#booking-product');
const productMemory = document.querySelector('#booking-memory');
const productPrice = document.querySelector('#booking-price');
const quantityInput = document.querySelector('#booking-quantity');

const extraProducts = {
  galaxy: [
    ['galaxy a11.jpg', 'Samsung A11'], ['galaxy A12.jpg', 'Samsung Galaxy A12'],
    ['galaxy A13.jpg', 'Samsung Galaxy A13'], ['galaxy A26.jpg', 'Samsung Galaxy A26'],
    ['galaxy not 10+.jpg', 'Samsung Note 10+'], ['galaxy NOT 20U.jpg', 'Samsung Galaxy Note 20 Ultra'],
    ['galaxy s10+.jpg', 'Samsung S10+'], ['galaxy S22U.jpg', 'Samsung Galaxy S22 Ultra'],
    ['galaxy s234.jpg', 'Samsung S24'], ['galaxy S9.jpg', 'Samsung Galaxy S9'],
    ['galaxyNOT8.jpg', 'Samsung Note 8'], ['S21+.jpg', 'Samsung Galaxy S21+'],
    ['galaxyS22 A++.jpg', 'Samsung S22 A++'], ['S21U.jpg', 'Samsung Galaxy S21 Ultra'],
    ['itel 100.jpg', 'itel 100'], ['ITEL A90+A100.jpg', 'itel A90 / A100'],
    ['OUKI TEL C62.jpg', 'Oukitel C62'], ['OUKltel c61.jpg', 'Oukitel C61'], ['ايتل a90.jpg', 'itel A90'],
    ['.jpg', 'Samsung '], ['Screenshot_٢٠٢٦٠٨٢٤_٢١٣٩٣٣_WhatsApp.jpg', 'Samsung Galaxy'],
    ['Screenshot_٢٠٢٦٠٨٢٤_٢١٤٢٥١_WhatsApp.jpg', 'Samsung '], ['Screenshot_٢٠٢٦٠٨٢٤_٢١٤٢٥٨_WhatsApp.jpg', 'Samsung '],
    ['Screenshot_٢٠٢٦٠٨٢٤_٢١٤٣٠٨_WhatsApp.jpg', 'Samsung ']
  ],

  redmi: [
    ['0-Redmi 10A.jpg', 'Redmi 10A'], ['0-Redmi 9PRO.jpg', 'Redmi 9 Pro'],
    ['0-Redmi NOT 9PRO.jpg', 'Redmi Note 9 Pro'], ['0-Redmi T9.jpg', 'Redmi T9'],
    ['Redmi 8A.jpg', 'Redmi 8A'], ['redmi-14c-35.webp', 'Redmi 14C'],
    ['Redmi-9T.jpg', 'Redmi 9T'], ['Redmi-Note-14-Pro-Plus-5G.png', 'Redmi Note 14 Pro Plus'],
    ['شاومي-ريدمي-7.jpg', 'Xiaomi Redmi 7'], ['0-Redmi .webp', 'Redmi'],
    ['rBVaWF6_fPqAZsflAAH6VBuGeJY195.jpg', 'Redmi'], ['Redmi.jpg', 'Redmi']
  ],
  iphone: [
    ['Apple-iPhone-17-Pro-Max.webp', 'iPhone 17 Pro Max'], ['Cosmic-Orange-iPhone-17-Pro-Max.webp', 'iPhone 17 Pro Max Orange'],
    ['iiPhone-13-back.jpg', 'iPhone 13'], ['iPhone-11-Front-View-PNG.jpg', 'iPhone 11'],
    ['iPhone-13-full.jpg', 'iPhone 13'], ['iPhone-15-Back-View.webp', 'iPhone 15'],
    ['iPhone-16-Front-and-Back-View-PNG.webp', 'iPhone 16'], ['iPhone-16-Pro-Front-and-Back-View-PNG.webp', 'iPhone 16 Pro'],
    ['iPhone-16-Pro-Max-Back-View.webp', 'iPhone 16 Pro Max'], ['iphone-17-air-back-and-front-view-png.webp', 'iPhone 17 Air'],
    ['iPhone-13-.jpg', 'iPhone 13'], ['iPhone-13.jpg', 'iPhone 13'], ['iPhone-14-Pro-Front.webp', 'iPhone 14 Pro'],
    ['iPhone-14-Pro-PNG.webp', 'iPhone 14 Pro'], ['iPhone-15-in-Hand-Back-View.webp', 'iPhone 15'],
    ['iPhone-15-in-Hand-Front-View.webp', 'iPhone 15'], ['iPhone-15-Pro-Green-Model-PNG.webp', 'iPhone 15 Pro'],
    ['iPhone-15-Pro-Side-View.webp', 'iPhone 15 Pro'], ['iPhone-16-Back-View-PNG.webp', 'iPhone 16'],
    ['iPhone-16-Holding-in-Hand-PNG.webp', 'iPhone 16'], ['Space-Gray-iPhone-17.webp', 'iPhone 17'],
    ['White-iPhone-11-Front-and-Back-View-PNG.jpg', 'iPhone 11'], ['Yellow-iPhone-11-Front.jpg', 'iPhone 11']
  ],
  huawei: [
    ['huawei-mate-20-pro-.png', 'Huawei Mate 20 Pro'], ['huawei-mate-50-pro.jpg', 'Huawei Mate 50 Pro'],
    ['HUAWEI-Mate-X6-price.png', 'Huawei Mate X6'], ['Huawei-Nova-8-5G.jpg', 'Huawei Nova 8'],
    ['huawei-p10-plusj.png', 'Huawei P10 Plus'], ['huawei-p8-lite.png', 'Huawei P8 Lite'],
    ['huawei-y7-prime-2019.png', 'Huawei Y7 Prime'], ['p30pro.jpg', 'Huawei P30 Pro'],
    ['huawei-p8-lit.png', 'Huawei P8 Lite'], ['huawei-p8-smartphone.png', 'Huawei P8'],
    ['p30.jpg', 'Huawei P30'], ['p8.png', 'Huawei P8'], ['5aba869a0c351.jpg', 'Huawei'],
    ['Screenshot_٢٠٢٦٠٨٢٤_٢١٣٨٥٠_WhatsApp.jpg', 'Huawei'], ['vpvpvp-1693909750.jpg', 'Huawei'], ['.png', 'Huawei']
  ],
  vivo: [
    ['vivo-v29-black-p1.webp', 'Vivo V29'], ['vivo-v40-series.jpg', 'Vivo V40'],
    ['vivo-V40.jpg', 'Vivo V40'], ['vivo-v50--lite.jpg', 'Vivo V50 Lite'],
    ['vivo-v70-featured2.jpg', 'Vivo V70'], ['Vivo-x300-fe-5g.webp', 'Vivo X300 FE'],
    ['Vivo-Y20-3.jpg', 'Vivo Y20'], ['vivo-y500-white.webp', 'Vivo Y500'],
    ['VIVO-Y70.png', 'Vivo Y70'], ['v30 pro.jpg', 'Vivo V30 Pro'], ['vivo-v29-black-p3.webp', 'Vivo V29'],
    ['vivo-y33s-black.jpg', 'Vivo Y33s'], ['vivo-y53-vivo-v5-vivo-y55s-.jpg', 'Vivo Y53'],
    ['new-project-59-7.webp', 'Vivo'], ['pear.com_-2.jpg', 'Vivo'], ['5119498648413044013.png', 'Vivo'], ['.png', 'Vivo']
  ],
  lg: [
    ['5119498648413044013.png', 'LG K62'], ['images (1).jpeg', 'LG Velvet'],
    ['images (2).jpeg', 'LG K51'], ['images (3).jpeg', 'LG K40'],
    ['images (5).jpeg', 'LG Stylo'], ['styl6.jpeg', 'LG Stylo 6'],
    ['display-6-58-inch-ram-8gb-fingerprint-fast-charging-18w-led-flash-vivo-y33s-black--571.jpg', 'LG'],
    ['images (6).jpeg', 'LG'], ['images (7).jpeg', 'LG'], ['images (8).jpeg', 'LG'], ['images (9).jpeg', 'LG'], ['images (10).jpeg', 'LG']
  ]
};

function addExtraProducts() {
  const productGrid = document.querySelector('.product-grid');
  if (!productGrid) return;
  const folder = location.pathname.includes('galaxy') ? 'galaxy' :
    location.pathname.includes('Redmi') ? 'redmi' :
      location.pathname.includes('iphone') ? 'iphone' :
        location.pathname.includes('huawei') ? 'huawei' :
          location.pathname.includes('vivo') ? 'vivo' : location.pathname.includes('LG') ? 'lg' : null;
  if (!folder) return;
  extraProducts[folder].forEach(([file, name]) => {
    if ([...productGrid.querySelectorAll('img')].some((image) => image.src.endsWith(encodeURI(file)))) return;
    const card = document.createElement('article');
    card.className = 'product-card extra-product';
    card.dataset.name = name;
    card.dataset.memory = 'متنوع';
    card.dataset.price = 'السعر عند الطلب';
    card.innerHTML = `<div class="product-image"><img src="./${folder === 'redmi' ? '0-Redmi' : folder}/${encodeURI(file)}" alt="${name}" loading="lazy"></div>
      <div class="product-info"><h3>${name}</h3><div class="spec"><span>📱 الذاكرة</span><strong>متنوع</strong></div><div class="spec"><span>💰 السعر</span><strong>عند الطلب</strong></div>
      <div class="product-qty"><button type="button" class="qty-btn" data-change="-1">−</button><input class="quantity-value" type="number" min="1" value="1" readonly><button type="button" class="qty-btn" data-change="1">+</button></div><button type="button" class="button button-primary book-button">احجز الآن</button></div>`;
    productGrid.appendChild(card);
  });
}

addExtraProducts();

function closeBooking() {
  if (bookingModal) {
    bookingModal.classList.remove('open');
    bookingModal.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('modal-open');
}

function openBooking(button) {
  const card = button.closest('.product-card');
  const product = card || button;
  if (!bookingModal || !productName || !productMemory || !productPrice || !quantityInput) return;

  const qtyField = product.querySelector ? product.querySelector('.quantity-value') : null;
  const selectedQty = qtyField ? Number(qtyField.value || 1) : 1;

  productName.value = product.dataset.name || '';
  productMemory.value = product.dataset.memory || '';
  productPrice.value = product.dataset.price || '';
  quantityInput.value = String(Math.max(1, selectedQty));
  bookingModal.classList.add('open');
  bookingModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const customerName = document.querySelector('#customer-name');
  if (customerName) customerName.focus();
}

document.querySelectorAll('.book-button').forEach((button) => {
  button.addEventListener('click', () => openBooking(button));
});

const closeButton = document.querySelector('#close-booking');
if (closeButton) closeButton.addEventListener('click', closeBooking);
if (bookingModal) {
  bookingModal.addEventListener('click', (event) => {
    if (event.target === bookingModal) closeBooking();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && bookingModal && bookingModal.classList.contains('open')) closeBooking();
});

document.querySelectorAll('.qty-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const qtyWrap = button.closest('.product-qty');
    const qtyValue = qtyWrap ? qtyWrap.querySelector('.quantity-value') : null;
    if (!qtyValue) return;
    const change = Number(button.dataset.change || 0);
    const nextValue = Math.max(1, Number(qtyValue.value || 1) + change);
    qtyValue.value = String(nextValue);
  });
});

document.querySelectorAll('.quantity button').forEach((button) => {
  button.addEventListener('click', () => {
    const input = button.closest('.quantity')?.querySelector('input');
    if (!input) return;
    const change = Number(button.dataset.change || 0);
    input.value = String(Math.max(1, Number(input.value || 1) + change));
  });
});

const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('show'));
  });
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(bookingForm);
    const message = [
      'طلب حجز جديد - بن طشان للهواتف الأمريكية',
      `اسم الزبون: ${formData.get('customerName') || ''}`,
      `رقم الزبون: ${formData.get('customerPhone') || ''}`,
      `اسم الجوال: ${formData.get('product') || ''}`,
      `الذاكرة: ${formData.get('memory') || ''}`,
      `السعر: ${formData.get('price') || ''}`,
      `الكمية: ${formData.get('quantity') || '1'}`,
      `الملاحظات: ${formData.get('notes') || 'لا توجد'}`
    ].join('\n');

    const waUrl = `https://wa.me/967771628115?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    closeBooking();
  });
}
// === ربط قاعدة البيانات السحابية والسلة - بن طشان للهواتف ===
const TSN_SUPABASE_URL = 'https://' + 'xoxazpavyzylmqxliuja' + '.supabase.co';
const TSN_SUPABASE_KEY = 'sb_publishable_bp1SjsOSovXcbT8EQQrEBA_W4BUPrzB';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function loadCloudPhones() {
  const productGrid = document.querySelector('.product-grid');
  if (!productGrid) return;

  const path = location.pathname.toLowerCase();
  const brand = path.includes('galaxy') ? 'galaxy' :
    path.includes('redmi') ? 'redmi' :
      path.includes('iphone') ? 'iphone' :
        path.includes('huawei') ? 'huawei' :
          path.includes('vivo') ? 'vivo' :
            path.includes('lg') ? 'lg' : null;
  if (!brand) return;

  try {
    const res = await fetch(`${TSN_SUPABASE_URL}/rest/v1/phones?brand=ilike.${encodeURIComponent(brand)}&select=*`, {
      headers: { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` }
    });
    if (!res.ok) throw new Error(`Supabase returned ${res.status}`);
    const phones = await res.json();
    if (!Array.isArray(phones)) throw new Error('Supabase returned an invalid phones list');
    phones.forEach(p => {
      const safeName = escapeHtml(String(p.name || 'جوال'));
      const safeMemory = escapeHtml(String(p.memory || '128GB'));
      const safePrice = escapeHtml(String(p.sell_price || 0));
      const safeImageUrl = escapeHtml(String(p.image_url || '')).replace(/"/g, '&quot;');
      const card = document.createElement('article');
      card.className = 'product-card extra-product';
      card.dataset.name = p.name || 'جوال';
      card.dataset.memory = p.memory || '128GB';
      card.dataset.price = p.sell_price || 0;
      card.innerHTML = `
        <div class="product-image"><img src="${safeImageUrl}" alt="${safeName}" loading="lazy"></div>
        <div class="product-info">
          <h3>${safeName}</h3>
          <div class="spec"><span>الذاكرة</span><strong>${safeMemory}</strong></div>
          <div class="spec"><span>السعر</span><strong>${safePrice} ريال</strong></div>
          <div class="product-qty">
            <button type="button" class="qty-btn" data-change="-1">-</button>
            <input class="quantity-value" type="number" value="1" min="1" readonly>
            <button type="button" class="qty-btn" data-change="1">+</button>
          </div>
          <div style="display:flex; gap:5px; margin-top:8px;">
            <button type="button" class="book-button" style="flex:1">احجز الآن</button>
            <button type="button" class="add-cart-btn" style="background:#16a34a; color:#fff; border:none; border-radius:6px; padding:8px; cursor:pointer;">+ للسلة</button>
          </div>
        </div>`;
      productGrid.appendChild(card);
    });
  } catch (e) { console.error(e); }
}

document.querySelectorAll('.product-card .book-button').forEach(btn => {
  if (!btn.parentElement.querySelector('.add-cart-btn')) {
    const cartBtn = document.createElement('button');
    cartBtn.type = 'button';
    cartBtn.className = 'add-cart-btn';
    cartBtn.innerText = '+ للسلة';
    cartBtn.style.cssText = 'background:#16a34a; color:#fff; border:none; border-radius:6px; padding:8px 12px; margin-right:5px; cursor:pointer; font-weight:bold;';
    btn.parentElement.appendChild(cartBtn);
  }
});

document.addEventListener('click', (e) => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;
  if (target.classList.contains('book-button') && target.closest('.extra-product')) {
    openBooking(target);
  }
  if (target.classList.contains('qty-btn') && target.closest('.extra-product')) {
    const wrap = target.closest('.product-qty');
    const input = wrap ? wrap.querySelector('.quantity-value') : null;
    if (input) input.value = String(Math.max(1, Number(input.value || 1) + Number(target.dataset.change || 0)));
  }
  if (target.classList.contains('add-cart-btn')) {
    const card = target.closest('.product-card');
    if (!card) return;
    const qty = Number(card.querySelector('.quantity-value')?.value || 1);
    addToCart(card.dataset.name || 'جوال', parsePrice(card.dataset.price), qty);
  }
});

function parsePrice(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  const normalized = String(value || '').replace(/[^\d.-]/g, '');
  const price = Number(normalized);
  return Number.isFinite(price) ? price : 0;
}

let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem('storeCart') || '[]');
  cart = Array.isArray(savedCart) ? savedCart : [];
} catch (error) {
  console.error('تعذر قراءة سلة المشتريات المحفوظة:', error);
  cart = [];
}
function addToCart(name, price, qty) {
  const safeQty = Math.max(1, Number(qty) || 1);
  const safePrice = parsePrice(price);
  const existing = cart.find(i => i.name === name);
  if (existing) existing.qty += safeQty;
  else cart.push({ name, price: safePrice, qty: safeQty });
  saveCart();
  alert(`تمت إضافة ${name} إلى السلة!`);
}

function updateCartUI() {
  let cartBtn = document.getElementById('floating-cart');
  if (!cartBtn) {
    cartBtn = document.createElement('button');
    cartBtn.id = 'floating-cart';
    cartBtn.style.cssText = 'position:fixed; bottom:20px; left:20px; background:#25D366; color:#fff; border:none; padding:14px 20px; border-radius:50px; font-weight:bold; font-size:15px; box-shadow:0 4px 12px rgba(0,0,0,0.3); cursor:pointer; z-index:9999;';
    cartBtn.onclick = openCartModal;
    document.body.appendChild(cartBtn);
  }
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  cartBtn.innerText = `🛒 السلة (${count})`;
  cartBtn.style.display = count > 0 ? 'block' : 'none';
}

function openCartModal() {
  if (cart.length === 0) {
    alert('السلة فارغة');
    return;
  }

  let cartModal = document.getElementById('cart-modal');
  if (!cartModal) {
    cartModal = document.createElement('div');
    cartModal.id = 'cart-modal';
    cartModal.className = 'modal cart-modal';
    cartModal.setAttribute('aria-hidden', 'true');
    cartModal.innerHTML = `
      <div class="booking cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <button type="button" id="close-cart" class="close" aria-label="إغلاق">×</button>
        <h2 id="cart-title">سلة المشتريات</h2>
        <div id="cart-items" class="cart-items"></div>
        <div class="cart-total"><span>المجموع الكلي</span><strong id="cart-total">0 ريال</strong></div>
        <div class="form-grid cart-fields">
          <div class="field">
            <label for="cart-customer-name">اسم العميل</label>
            <input id="cart-customer-name" type="text" placeholder="أدخل الاسم الكامل" autocomplete="name">
          </div>
          <div class="field">
            <label for="cart-customer-phone">رقم الجوال / العنوان</label>
            <input id="cart-customer-phone" type="tel" placeholder="رقم الجوال أو العنوان" autocomplete="tel">
          </div>
        </div>
        <button type="button" id="send-cart-whatsapp" class="button whatsapp cart-send">إرسال الطلبية عبر واتساب</button>
      </div>`;
    document.body.appendChild(cartModal);

    document.getElementById('close-cart').addEventListener('click', closeCartModal);
    cartModal.addEventListener('click', (event) => {
      if (event.target === cartModal) closeCartModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && cartModal.classList.contains('open')) closeCartModal();
    });
  }

  renderCartModal();
  cartModal.classList.add('open');
  cartModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const nameInput = document.getElementById('cart-customer-name');
  if (nameInput) nameInput.focus();
}

function closeCartModal() {
  const cartModal = document.getElementById('cart-modal');
  if (cartModal) {
    cartModal.classList.remove('open');
    cartModal.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('modal-open');
}

function renderCartModal() {
  const itemsContainer = document.getElementById('cart-items');
  const totalElement = document.getElementById('cart-total');
  const sendButton = document.getElementById('send-cart-whatsapp');
  if (!itemsContainer || !totalElement) return;

  let total = 0;
  itemsContainer.innerHTML = cart.map((item, index) => {
    const price = parsePrice(item.price);
    const qty = Math.max(1, Number(item.qty) || 1);
    const subtotal = price * qty;
    total += subtotal;
    return `
      <div class="cart-item" data-cart-index="${index}">
        <div class="cart-item-info">
          <strong>${escapeHtml(item.name)}</strong>
          <span>${price.toLocaleString('ar-YE')} ريال × ${qty}</span>
        </div>
        <div class="cart-item-actions">
          <div class="cart-qty">
            <button type="button" data-cart-change="-1" aria-label="تقليل الكمية">−</button>
            <span>${qty}</span>
            <button type="button" data-cart-change="1" aria-label="زيادة الكمية">+</button>
          </div>
          <strong class="cart-subtotal">${subtotal.toLocaleString('ar-YE')} ريال</strong>
          <button type="button" class="cart-remove" data-cart-remove aria-label="حذف الجوال">حذف</button>
        </div>
      </div>`;
  }).join('');

  totalElement.textContent = `${total.toLocaleString('ar-YE')} ريال`;
  if (sendButton) {
    sendButton.onclick = sendCartToWhatsApp;
  }

  itemsContainer.querySelectorAll('[data-cart-change]').forEach((button) => {
    button.onclick = () => {
      const itemElement = button.closest('[data-cart-index]');
      const index = Number(itemElement?.dataset.cartIndex);
      if (!Number.isInteger(index) || !cart[index]) return;
      cart[index].qty = Math.max(1, (Number(cart[index].qty) || 1) + Number(button.dataset.cartChange || 0));
      saveCart();
      renderCartModal();
    };
  });

  itemsContainer.querySelectorAll('[data-cart-remove]').forEach((button) => {
    button.onclick = () => {
      const itemElement = button.closest('[data-cart-index]');
      const index = Number(itemElement?.dataset.cartIndex);
      if (!Number.isInteger(index)) return;
      cart.splice(index, 1);
      saveCart();
      if (cart.length === 0) closeCartModal();
      else renderCartModal();
      updateCartUI();
    };
  });
}

function saveCart() {
  localStorage.setItem('storeCart', JSON.stringify(cart));
  updateCartUI();
}

function sendCartToWhatsApp() {
  if (cart.length === 0) {
    alert('السلة فارغة');
    return;
  }

  const nameInput = document.getElementById('cart-customer-name');
  const phoneInput = document.getElementById('cart-customer-phone');
  const customerName = nameInput ? nameInput.value.trim() : '';
  const customerPhone = phoneInput ? phoneInput.value.trim() : '';

  if (!customerName) {
    alert('يرجى إدخال اسم العميل');
    nameInput?.focus();
    return;
  }
  if (!customerPhone) {
    alert('يرجى إدخال رقم الجوال أو العنوان');
    phoneInput?.focus();
    return;
  }

  let total = 0;
  const lines = [
    '*طلبية جديدة - بن طشان للهواتف الأمريكية*',
    '',
    `الاسم: ${customerName}`,
    `رقم الجوال / العنوان: ${customerPhone}`,
    '',
    '*تفاصيل الطلبية:*'
  ];
  cart.forEach((item, idx) => {
    const sub = parsePrice(item.price) * Math.max(1, Number(item.qty) || 1);
    total += sub;
    lines.push(`${idx + 1}. ${item.name}`);
    lines.push(`   الكمية: ${item.qty} | السعر: ${parsePrice(item.price)} ريال | المجموع: ${sub} ريال`);
  });
  lines.push('', `*الإجمالي الكلي: ${total} ريال*`);
  const waUrl = `https://wa.me/967771628115?text=${encodeURIComponent(lines.join('\n'))}`;
  const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
  if (!opened) window.location.href = waUrl;
  cart = [];
  localStorage.removeItem('storeCart');
  closeCartModal();
  updateCartUI();
}

loadCloudPhones();
updateCartUI();