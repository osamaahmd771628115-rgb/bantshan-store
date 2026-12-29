const bookingModal = document.querySelector('#booking-modal');
const bookingForm = document.querySelector('#booking-form');
const productName = document.querySelector('#booking-product');
const productMemory = document.querySelector('#booking-memory');
const productPrice = document.querySelector('#booking-price');
const quantityInput = document.querySelector('#booking-quantity');

const PHONE_SPECS_DB = Object.create(null);

function normalizePhoneModel(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\b(samsung|galaxy|apple|xiaomi|redmi|huawei|vivo|lg|itel|oukitel|ouki\s*tel)\b/g, '')
    .replace(/[^a-z0-9\u0600-\u06ff]/g, '');
}

function registerPhoneSpecs(names, specs) {
  names.forEach(name => { PHONE_SPECS_DB[normalizePhoneModel(name)] = specs; });
}

registerPhoneSpecs([
  'Samsung Galaxy A11', 'Samsung A11', 'Samsung Galaxy A12', 'Samsung Galaxy A13',
  'Samsung Galaxy A14', 'Samsung Galaxy A15', 'Samsung Galaxy A26'
], '128GB | 4GB RAM | 6.5-inch PLS LCD, 720p | Octa-core | 13MP rear / 8MP front | 5000mAh');
registerPhoneSpecs(['Samsung Galaxy A23'], '128GB | 4GB RAM | 6.6-inch PLS LCD, 1080p, 90Hz | Snapdragon 680 | 50MP + 5MP + 2MP + 2MP / 8MP | 5000mAh');
registerPhoneSpecs(['Samsung Galaxy S9', 'Samsung Note 8'], '64GB | 4GB RAM | 5.8-inch Super AMOLED, 1440p | Exynos 9810 / Snapdragon 845 | 12MP rear / 8MP front | 3000mAh');
registerPhoneSpecs(['Samsung S10+', 'Samsung Galaxy S10+'], '128GB | 8GB RAM | 6.4-inch Dynamic AMOLED, 1440p | Exynos 9820 / Snapdragon 855 | 12MP + 12MP + 16MP / 10MP + 8MP | 4100mAh');
registerPhoneSpecs(['Samsung Galaxy S21+', 'Samsung Galaxy S21 Ultra'], '256GB | 12GB RAM | 6.8-inch Dynamic AMOLED 2X, 1440p, 120Hz | Exynos 2100 / Snapdragon 888 | 108MP + 10MP + 10MP + 12MP / 40MP | 5000mAh');
registerPhoneSpecs(['Samsung Galaxy S22 Ultra', 'Samsung S22 A++'], '256GB | 12GB RAM | 6.8-inch Dynamic AMOLED 2X, 1440p, 120Hz | Exynos 2200 / Snapdragon 8 Gen 1 | 108MP + 10MP + 10MP + 12MP / 40MP | 5000mAh');
registerPhoneSpecs(['Samsung Galaxy S23 Ultra'], '256GB | 12GB RAM | 6.8-inch Dynamic AMOLED 2X, 1440p, 120Hz | Snapdragon 8 Gen 2 | 200MP + 10MP + 10MP + 12MP / 12MP | 5000mAh');
registerPhoneSpecs(['Samsung S24'], '256GB | 8GB RAM | 6.2-inch Dynamic AMOLED 2X, 1080p, 120Hz | Exynos 2400 / Snapdragon 8 Gen 3 | 50MP + 10MP + 12MP / 12MP | 4000mAh');
registerPhoneSpecs(['Samsung Note 10+'], '256GB | 12GB RAM | 6.8-inch Dynamic AMOLED, 1440p | Exynos 9825 / Snapdragon 855 | 12MP + 12MP + 16MP + ToF / 10MP | 4300mAh');
registerPhoneSpecs(['Samsung Galaxy Note 20 Ultra'], '256GB | 12GB RAM | 6.9-inch Dynamic AMOLED 2X, 1440p, 120Hz | Exynos 990 / Snapdragon 865+ | 108MP + 12MP + 12MP / 10MP | 4500mAh');
registerPhoneSpecs(['itel 100', 'itel A90', 'itel A90 / A100', 'ايتل a90'], '128GB | 4GB RAM | 6.6-inch IPS LCD, HD+ | Octa-core | 13MP rear / 8MP front | 5000mAh');
registerPhoneSpecs(['Oukitel C61', 'Oukitel C62'], '128GB | 4GB RAM | 6.6-inch IPS LCD, HD+ | Octa-core | 13MP rear / 8MP front | 5150mAh');

registerPhoneSpecs(['Redmi 8A'], '32GB | 2GB RAM | 6.22-inch IPS LCD, HD+ | Snapdragon 439 | 12MP rear / 8MP front | 5000mAh');
registerPhoneSpecs(['Redmi 10A'], '64GB | 3GB RAM | 6.53-inch IPS LCD, HD+ | MediaTek Helio G25 | 13MP rear / 5MP front | 5000mAh');
registerPhoneSpecs(['Redmi 9 Pro', 'Redmi Note 9 Pro'], '128GB | 6GB RAM | 6.67-inch IPS LCD, 1080p | Snapdragon 720G | 64MP + 8MP + 5MP + 2MP / 16MP | 5020mAh');
registerPhoneSpecs(['Redmi T9', 'Redmi 9T'], '128GB | 4GB RAM | 6.53-inch IPS LCD, FHD+ | Snapdragon 662 | 48MP + 8MP + 2MP + 2MP / 8MP | 6000mAh');
registerPhoneSpecs(['Xiaomi Redmi 7'], '32GB | 3GB RAM | 6.26-inch IPS LCD, HD+ | Snapdragon 632 | 12MP + 2MP / 8MP | 4000mAh');
registerPhoneSpecs(['Redmi 14C'], '128GB | 4GB RAM | 6.88-inch IPS LCD, 120Hz | MediaTek Helio G81 Ultra | 50MP + auxiliary / 13MP | 5160mAh');
registerPhoneSpecs(['Redmi Note 13 Pro'], '256GB | 8GB RAM | 6.67-inch AMOLED, 120Hz | Snapdragon 7s Gen 2 | 200MP + 8MP + 2MP / 16MP | 5100mAh');
registerPhoneSpecs(['Redmi Note 14 Pro Plus'], '256GB | 12GB RAM | 6.67-inch AMOLED, 1.5K, 120Hz | Snapdragon 7s Gen 3 | 200MP + 8MP + 2MP / 20MP | 5110mAh');

registerPhoneSpecs(['iPhone 11'], '64GB | 4GB RAM | 6.1-inch Liquid Retina IPS LCD | Apple A13 Bionic | 12MP + 12MP / 12MP | 3110mAh');
registerPhoneSpecs(['iPhone 13'], '128GB | 4GB RAM | 6.1-inch Super Retina XDR OLED | Apple A15 Bionic | 12MP + 12MP / 12MP | 3227mAh');
registerPhoneSpecs(['iPhone 14'], '128GB | 6GB RAM | 6.1-inch Super Retina XDR OLED | Apple A15 Bionic | 12MP + 12MP / 12MP | 3279mAh');
registerPhoneSpecs(['iPhone 14 Pro', 'iPhone 14 Pro Max'], '256GB | 6GB RAM | 6.7-inch Super Retina XDR OLED, 120Hz | Apple A16 Bionic | 48MP + 12MP + 12MP / 12MP | 4323mAh');
registerPhoneSpecs(['iPhone 15', 'iPhone 15 Pro'], '256GB | 8GB RAM | 6.1-inch Super Retina XDR OLED | Apple A16 / A17 Pro | 48MP + 12MP / 12MP | 3349mAh');
registerPhoneSpecs(['iPhone 15 Pro Max'], '256GB | 8GB RAM | 6.7-inch Super Retina XDR OLED, 120Hz | Apple A17 Pro | 48MP + 12MP + 12MP / 12MP | 4441mAh');
registerPhoneSpecs(['iPhone 16', 'iPhone 16 Pro'], '256GB | 8GB RAM | 6.3-inch Super Retina XDR OLED, 120Hz | Apple A18 / A18 Pro | 48MP + 48MP + 12MP / 12MP | 3582mAh');
registerPhoneSpecs(['iPhone 16 Pro Max'], '256GB | 8GB RAM | 6.9-inch Super Retina XDR OLED, 120Hz | Apple A18 Pro | 48MP + 48MP + 12MP / 12MP | 4685mAh');
registerPhoneSpecs(['iPhone 17', 'iPhone 17 Air', 'iPhone 17 Pro Max', 'iPhone 17 Pro Max Orange'], '256GB | 8GB RAM | 6.3-inch OLED, 120Hz | Apple A19 | 48MP main / 18MP front | 3692mAh');

registerPhoneSpecs(['Huawei P8 Lite'], '16GB | 2GB RAM | 5-inch IPS LCD, 720p | Kirin 620 | 13MP rear / 5MP front | 2200mAh');
registerPhoneSpecs(['Huawei P10 Plus'], '64GB | 4GB RAM | 5.5-inch IPS-NEO LCD, 1440p | Kirin 960 | 20MP + 12MP / 8MP | 3750mAh');
registerPhoneSpecs(['Huawei P30', 'Huawei P30 Pro'], '128GB | 8GB RAM | 6.47-inch OLED, FHD+ | Kirin 980 | 40MP + 20MP + 8MP + ToF / 32MP | 4200mAh');
registerPhoneSpecs(['Huawei Mate 20 Pro'], '128GB | 6GB RAM | 6.39-inch AMOLED, 1440p | Kirin 980 | 40MP + 20MP + 8MP / 24MP | 4200mAh');
registerPhoneSpecs(['Huawei Mate 50 Pro'], '256GB | 8GB RAM | 6.74-inch OLED, 120Hz | Snapdragon 8+ Gen 1 4G | 50MP + 64MP + 13MP / 13MP | 4700mAh');
registerPhoneSpecs(['Huawei Mate X6'], '512GB | 12GB RAM | 7.93-inch foldable LTPO OLED | Kirin 9020 | 50MP + 48MP + 40MP / 8MP | 5110mAh');
registerPhoneSpecs(['Huawei Nova 8'], '128GB | 8GB RAM | 6.57-inch OLED, 90Hz | Kirin 820E | 64MP + 8MP + 2MP + 2MP / 32MP | 3800mAh');
registerPhoneSpecs(['Huawei Nova 13'], '256GB | 12GB RAM | 6.7-inch OLED, 120Hz | Kirin 8000 | 50MP + 8MP / 60MP | 5000mAh');
registerPhoneSpecs(['Huawei Y7 Prime'], '32GB | 3GB RAM | 5.99-inch IPS LCD, HD+ | Snapdragon 430 | 13MP + 2MP / 8MP | 3000mAh');
registerPhoneSpecs(['Huawei Pura X'], '256GB | 12GB RAM | 6.3-inch foldable LTPO OLED | Kirin 9020 | 50MP + 40MP + 8MP / 10.7MP | 4720mAh');

registerPhoneSpecs(['Vivo Y9', 'Vivo Y15', 'Vivo Y17', 'Vivo Y20', 'Vivo Y33s'], '128GB | 4GB RAM | 6.5-inch IPS LCD, HD+ | Octa-core | 13MP + 2MP + 2MP / 8MP | 5000mAh');
registerPhoneSpecs(['Vivo Y200', 'Vivo V30'], '128GB | 8GB RAM | 6.67-inch AMOLED, 120Hz | Snapdragon 4 Gen 2 / Snapdragon 7 Gen 3 | 50MP + 8MP / 16MP | 5000mAh');
registerPhoneSpecs(['Vivo V29', 'Vivo V30 Pro', 'Vivo V40', 'Vivo V50 Lite', 'Vivo V70', 'Vivo X300 FE', 'Vivo Y500', 'Vivo Y70'], '256GB | 8GB RAM | 6.7-inch AMOLED, 120Hz | Octa-core | 50MP + 8MP + 2MP / 32MP | 5000mAh');

registerPhoneSpecs(['LG K40', 'LG K51'], '64GB | 3GB RAM | 6.26-inch IPS LCD, HD+ | Octa-core | 13MP + 5MP + 2MP / 8MP | 3500mAh');
registerPhoneSpecs(['LG K62'], '128GB | 4GB RAM | 6.6-inch IPS LCD, HD+ | MediaTek Helio P35 | 48MP + 5MP + 2MP + 2MP / 28MP | 4000mAh');
registerPhoneSpecs(['LG Stylo', 'LG Stylo 6'], '64GB | 3GB RAM | 6.8-inch IPS LCD, FHD+ | MediaTek Helio P35 | 13MP + 5MP + 5MP / 13MP | 4000mAh');
registerPhoneSpecs(['LG Velvet'], '128GB | 6GB RAM | 6.8-inch P-OLED, FHD+ | Snapdragon 765G | 48MP + 8MP + 5MP / 16MP | 4300mAh');

function getPhoneSpecs(name) {
  return PHONE_SPECS_DB[normalizePhoneModel(name)] || '';
}

function getPhoneSpecParts(specs) {
  return String(specs || '').split('|').map(part => part.trim());
}

function applyPhoneSpecsToCard(card, suppliedSpecs, suppliedMemory) {
  if (!card || card.dataset.productType === 'accessory') return;
  const name = card.dataset.name || card.querySelector('h3')?.textContent || '';
  const currentSpecs = String(card.dataset.specs || '').trim();
  const currentMemory = String(card.dataset.memory || '').trim();
  const databaseSpecs = getPhoneSpecs(name);
  const fullSpecs = String(suppliedSpecs || '').trim()
    || currentSpecs
    || (currentMemory.includes('|') ? currentMemory : '')
    || databaseSpecs
    || currentMemory
    || '128GB';
  const suppliedMemoryValue = String(suppliedMemory || '').trim();
  const memory = (suppliedMemoryValue.includes('|') ? getPhoneSpecParts(suppliedMemoryValue)[0] : suppliedMemoryValue)
    || (currentMemory.includes('|') ? getPhoneSpecParts(currentMemory)[0] : '')
    || (fullSpecs.includes('|') ? getPhoneSpecParts(fullSpecs)[0] : fullSpecs)
    || '128GB';
  card.dataset.specs = fullSpecs;
  card.dataset.memory = memory;
  const memoryLabel = card.querySelector('.product-info .spec strong');
  if (memoryLabel) memoryLabel.textContent = memory;
}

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
    ['OUKI TEL C62.jpg', 'Oukitel C62'], ['OUKltel c61.jpg', 'Oukitel C61'], ['ايتل a90.jpg', 'itel A90']
  ],
  redmi: [
    ['0-Redmi 10A.jpg', 'Redmi 10A'], ['0-Redmi 9PRO.jpg', 'Redmi 9 Pro'],
    ['0-Redmi NOT 9PRO.jpg', 'Redmi Note 9 Pro'], ['0-Redmi T9.jpg', 'Redmi T9'],
    ['Redmi 8A.jpg', 'Redmi 8A'], ['redmi-14c-35.webp', 'Redmi 14C'],
    ['Redmi-9T.jpg', 'Redmi 9T'], ['Redmi-Note-14-Pro-Plus-5G.png', 'Redmi Note 14 Pro Plus'],
    ['شاومي-ريدمي-7.jpg', 'Xiaomi Redmi 7']
  ],
  iphone: [
    ['Apple-iPhone-17-Pro-Max.webp', 'iPhone 17 Pro Max'], ['Cosmic-Orange-iPhone-17-Pro-Max.webp', 'iPhone 17 Pro Max Orange'],
    ['iiPhone-13-back.jpg', 'iPhone 13'], ['iPhone-11-Front-View-PNG.jpg', 'iPhone 11'],
    ['iPhone-15-Back-View.webp', 'iPhone 15'], ['iPhone-16-Front-and-Back-View-PNG.webp', 'iPhone 16'],
    ['iPhone-16-Pro-Front-and-Back-View-PNG.webp', 'iPhone 16 Pro'], ['iPhone-16-Pro-Max-Back-View.webp', 'iPhone 16 Pro Max'],
    ['iphone-17-air-back-and-front-view-png.webp', 'iPhone 17 Air'], ['iPhone-14-Pro-Front.webp', 'iPhone 14 Pro'],
    ['iPhone-15-Pro-Green-Model-PNG.webp', 'iPhone 15 Pro'], ['Space-Gray-iPhone-17.webp', 'iPhone 17']
  ],
  huawei: [
    ['huawei-mate-20-pro-.png', 'Huawei Mate 20 Pro'], ['huawei-mate-50-pro.jpg', 'Huawei Mate 50 Pro'],
    ['HUAWEI-Mate-X6-price.png', 'Huawei Mate X6'], ['Huawei-Nova-8-5G.jpg', 'Huawei Nova 8'],
    ['huawei-p10-plusj.png', 'Huawei P10 Plus'], ['huawei-p8-lite.png', 'Huawei P8 Lite'],
    ['huawei-y7-prime-2019.png', 'Huawei Y7 Prime'], ['p30pro.jpg', 'Huawei P30 Pro'],
    ['p30.jpg', 'Huawei P30']
  ],
  vivo: [
    ['vivo-v29-black-p1.webp', 'Vivo V29'], ['vivo-v40-series.jpg', 'Vivo V40'],
    ['vivo-v50--lite.jpg', 'Vivo V50 Lite'], ['vivo-v70-featured2.jpg', 'Vivo V70'],
    ['Vivo-x300-fe-5g.webp', 'Vivo X300 FE'], ['Vivo-Y20-3.jpg', 'Vivo Y20'],
    ['vivo-y500-white.webp', 'Vivo Y500'], ['VIVO-Y70.png', 'Vivo Y70'],
    ['v30 pro.jpg', 'Vivo V30 Pro'], ['vivo-y33s-black.jpg', 'Vivo Y33s']
  ],
  lg: [
    ['5119498648413044013.png', 'LG K62'], ['images (1).jpeg', 'LG Velvet'],
    ['images (2).jpeg', 'LG K51'], ['images (3).jpeg', 'LG K40'],
    ['images (5).jpeg', 'LG Stylo'], ['styl6.jpeg', 'LG Stylo 6']
  ]
};

function addExtraProducts() {
  const productGrid = document.querySelector('.product-grid');
  if (!productGrid) return;
  const path = location.pathname.toLowerCase();
  const isHomePage = path.includes('7-index.html');
  const folders = isHomePage ? Object.keys(extraProducts) : [path.includes('galaxy') ? 'galaxy' :
    path.includes('redmi') ? 'redmi' :
      path.includes('iphone') ? 'iphone' :
        path.includes('huawei') ? 'huawei' :
          path.includes('vivo') ? 'vivo' : path.includes('lg') ? 'lg' : null].filter(Boolean);
  if (!folders.length) return;
  folders.forEach(folder => {
    const imgDir = folder === 'redmi' ? '0-Redmi' : folder === 'iphone' ? 'iphone' : folder === 'lg' ? 'LG' : folder;
    const brandLabel = { galaxy: 'Samsung', redmi: 'Redmi', iphone: 'iPhone', huawei: 'Huawei', vivo: 'Vivo', lg: 'LG' }[folder];
    extraProducts[folder].forEach(([file, name]) => {
      if ([...productGrid.querySelectorAll('.product-card')].some(card =>
        (card.dataset.name || card.querySelector('h3')?.textContent || '').trim().toLowerCase() === name.trim().toLowerCase()
      )) return;
      const card = document.createElement('article');
      card.className = 'product-card extra-product';
      card.dataset.brand = brandLabel;
      card.dataset.cloudBrand = folder;
      card.dataset.name = name;
      card.dataset.memory = getPhoneSpecParts(getPhoneSpecs(name))[0] || 'متنوع';
      card.dataset.price = 'السعر عند الطلب';
      card.innerHTML = `<div class="product-image"><img src="./${imgDir}/${encodeURI(file)}" alt="${name}" loading="lazy"></div>
        <div class="product-info"><h3>${name}</h3><div class="spec"><span>📱 الذاكرة</span><strong>${card.dataset.memory}</strong></div><div class="spec"><span>💰 السعر</span><strong>عند الطلب</strong></div>
        <div class="product-qty"><button type="button" class="qty-btn" data-change="-1">−</button><input class="quantity-value" type="number" min="1" value="1" readonly><button type="button" class="qty-btn" data-change="1">+</button></div><button type="button" class="button button-primary book-button">احجز الآن</button></div>`;
      applyPhoneSpecsToCard(card);
      productGrid.appendChild(card);
    });
  });
}

addExtraProducts();

function closePhoneSpecsModal() {
  const modal = document.querySelector('#phone-specs-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function openPhoneSpecsModal(card) {
  if (!card || card.dataset.productType === 'accessory') return;
  const modal = document.querySelector('#phone-specs-modal');
  const image = card.querySelector('.product-image img');
  const specs = getPhoneSpecParts(card.dataset.specs || getPhoneSpecs(card.dataset.name));
  if (!modal || !image) return;

  modal.querySelector('.phone-specs-modal-image').src = image.currentSrc || image.src;
  modal.querySelector('.phone-specs-modal-image').alt = card.dataset.name || image.alt || '';
  modal.querySelector('.phone-specs-modal-title').textContent = card.dataset.name || image.alt || 'هاتف';
  const modalPrice = modal.querySelector('.phone-specs-modal-price');
  const originalPrice = Number(card.dataset.originalPrice || 0);
  const currentPrice = parsePrice(card.dataset.price);
  if (card.dataset.discountEnabled === 'true' && originalPrice > currentPrice && currentPrice > 0) {
    modalPrice.innerHTML = `<span class="old-price">${originalPrice.toLocaleString('ar-YE')} ريال</span><strong class="new-price">${currentPrice.toLocaleString('ar-YE')} ريال</strong>`;
  } else {
    modalPrice.textContent = card.dataset.price || 'السعر عند الطلب';
  }
  const rows = [
    ['💾', 'الذاكرة', specs[0]],
    ['🧠', 'الرام', specs[1]],
    ['📱', 'الشاشة', specs[2]],
    ['⚙️', 'المعالج', specs[3]],
    ['📷', 'الكاميرا', specs[4]],
    ['🔋', 'البطارية', specs[5]]
  ];
  modal.querySelector('.phone-specs-modal-list').innerHTML = rows.map(([icon, label, value]) =>
    `<li><span>${icon} ${label}</span><strong dir="ltr" style="direction:ltr;unicode-bidi:isolate;">${escapeHtml(value || 'غير متوفر')}</strong></li>`
  ).join('');
  const bookButton = modal.querySelector('.phone-specs-book');
  const isOutOfStock = Number(card.dataset.stock) <= 0;
  bookButton.disabled = isOutOfStock;
  bookButton.textContent = isOutOfStock ? '🔴 نفد المخزون' : 'احجز الآن';
  bookButton.onclick = () => {
    if (isOutOfStock) return;
    closePhoneSpecsModal();
    openBooking(card);
  };
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function decoratePhoneCard(card) {
  if (!card || card.dataset.productType === 'accessory') return;
  card.querySelector('.phone-specs-badge')?.remove();
  applyPhoneSpecsToCard(card);
  const info = card.querySelector('.product-info');
  if (!info) return;
  let specsButton = info.querySelector('.phone-specs-button');
  if (!specsButton) {
    specsButton = document.createElement('button');
    specsButton.type = 'button';
    specsButton.className = 'phone-specs-button view-specs-btn';
    specsButton.textContent = '📋 عرض المواصفات الكاملة';
  }
  specsButton.classList.add('view-specs-btn');
  const quantity = info.querySelector('.product-qty');
  if (quantity) info.insertBefore(specsButton, quantity);
  else info.appendChild(specsButton);
}

function setupPhoneSpecsUI() {
  if (!document.querySelector('#phone-specs-ui-style')) {
    const style = document.createElement('style');
    style.id = 'phone-specs-ui-style';
    style.textContent = `
      body { padding-bottom: 85px; }
      .phone-specs-button { display: block; width: 100%; margin: 8px 0; padding: 9px 8px; border: 1px solid #0ea5e9; border-radius: 8px; background: #e0f2fe; color: #075985; font-size: 13px; font-weight: 700; white-space: nowrap; cursor: pointer; }
      .view-specs-btn { white-space: nowrap; font-size: 13px; padding: 9px 8px; }
      .phone-specs-button:hover { background: #bae6fd; }
      .load-more-phones-button { display: block; width: min(100%, 360px); margin: 22px auto 0; padding: 12px 18px; border: 1px solid #d59b32; border-radius: 10px; background: #102a43; color: #fff; font-weight: 700; cursor: pointer; }
      .load-more-phones-button:hover { background: #1d4568; }
      .load-more-phones-button[hidden], #home-special-offers[hidden] { display: none !important; }
      .product-card.is-load-more-hidden { display: none !important; }
      #home-special-offers { margin: 0 0 20px; padding: 18px; border: 1px solid #f4d9aa; border-top: 4px solid #d59b32; border-radius: 12px; background: #fff; }
      #home-special-offers h2 { margin: 0 0 14px; color: #102a43; }
      .home-special-offers-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 12px; }
      .home-special-offer-card { display: flex; flex-direction: column; gap: 10px; padding: 14px; border: 1px solid #e2e8f0; border-radius: 10px; background: #f8fafc; }
      .home-special-offer-card h3, .home-special-offer-card p { margin: 0; }
      .home-special-offer-card h3 { color: #102a43; }
      .home-special-offer-card p { color: #475569; white-space: pre-wrap; }
      .home-special-offer-card strong { color: #047857; }
      .home-special-offer-card .button { margin-top: auto; }
      .old-price { margin-inline-end: 8px; color: #64748b; font-size: .9em; text-decoration: line-through; }
      .new-price { color: #dc2626; font-weight: 700; }
      .phone-specs-modal { position: fixed; inset: 0; z-index: 10000; display: none; align-items: center; justify-content: center; padding: 18px; background: rgba(15, 23, 42, .72); }
      .phone-specs-modal.open { display: flex; }
      .phone-specs-dialog { position: relative; width: min(760px, 100%); max-height: 92vh; overflow-y: auto; padding: 22px; border-radius: 16px; background: #fff; color: #1e293b; box-shadow: 0 18px 55px rgba(0,0,0,.3); }
      .phone-specs-close { position: absolute; top: 8px; left: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: rgba(15,23,42,.75); color: #fff; font-size: 26px; cursor: pointer; }
      .phone-specs-modal-content { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: center; }
      .phone-specs-modal-image { width: 100%; max-height: 310px; object-fit: contain; border-radius: 12px; }
      .phone-specs-modal-title { margin: 0 0 8px; }
      .phone-specs-modal-price { margin: 0 0 12px; font-weight: 700; }
      .phone-specs-modal-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; padding: 0; margin: 0 0 16px; list-style: none; }
      .phone-specs-modal-list li { min-width: 0; display: grid; gap: 6px; padding: 11px; border: 1px solid #e2e8f0; border-radius: 10px; background: #f8fafc; }
      .phone-specs-modal-list li span { color: #64748b; font-size: .9rem; }
      .phone-specs-modal-list li strong { min-width: 0; color: #0f172a; text-align: left; overflow-wrap: anywhere; }
      .phone-specs-book:disabled { opacity: .55; cursor: not-allowed; }
      @media (max-width: 600px) { .phone-specs-dialog { padding: 18px; } .phone-specs-modal-content { grid-template-columns: 1fr; gap: 12px; } .phone-specs-modal-image { max-height: 210px; } .phone-specs-modal-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    `;
    document.head.appendChild(style);
  }

  if (!document.querySelector('#phone-specs-modal')) {
    const modal = document.createElement('div');
    modal.id = 'phone-specs-modal';
    modal.className = 'phone-specs-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <section class="phone-specs-dialog" role="dialog" aria-modal="true" aria-labelledby="phone-specs-modal-title">
        <button type="button" class="phone-specs-close" aria-label="إغلاق">×</button>
        <div class="phone-specs-modal-content">
          <img class="phone-specs-modal-image" alt="">
          <div>
            <h2 class="phone-specs-modal-title" id="phone-specs-modal-title"></h2>
            <p class="phone-specs-modal-price"></p>
            <ul class="phone-specs-modal-list"></ul>
            <button type="button" class="button button-primary phone-specs-book">احجز الآن</button>
          </div>
        </div>
      </section>`;
    modal.addEventListener('click', event => {
      if (event.target === modal || event.target.closest('.phone-specs-close')) closePhoneSpecsModal();
    });
    document.body.appendChild(modal);
  }

  document.querySelectorAll('.product-card').forEach(decoratePhoneCard);
}

setupPhoneSpecsUI();

document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target : null;
  const specsButton = target?.closest('.product-card .phone-specs-button');
  if (specsButton) openPhoneSpecsModal(specsButton.closest('.product-card'));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closePhoneSpecsModal();
});

function setupLiveProductSearch() {
  const productGrid = document.querySelector('.product-grid');
  if (!productGrid) return;

  const section = productGrid.closest('.section');
  if (!section) return;

  let searchWrap = section.querySelector('.product-search');
  if (!searchWrap) {
    searchWrap = document.createElement('div');
    searchWrap.className = 'product-search';
    searchWrap.innerHTML = '<input type="search" id="phone-live-search" placeholder="ابحث عن اسم الهاتف..." aria-label="البحث عن هاتف">';
    productGrid.before(searchWrap);
  }

  const input = searchWrap.querySelector('#phone-live-search');
  if (!input) return;

  input.addEventListener('input', () => {
    applyProductVisibility();
  });
}

setupLiveProductSearch();

let activeProductFilter = 'all';
let visiblePhoneCount = 20;

function normalizeBrand(value) {
  const normalized = String(value || '').trim().toLowerCase();
  const map = {
    galaxy: 'Samsung', samsung: 'Samsung', iphone: 'iPhone', apple: 'iPhone',
    redmi: 'Redmi', xiaomi: 'Redmi', huawei: 'Huawei', vivo: 'Vivo', lg: 'LG'
  };
  return map[normalized] || String(value || '').trim();
}

function getCardBrand(card) {
  if (card.dataset.productType === 'accessory') return 'الإكسسوارات';
  const explicit = card.dataset.brand || card.dataset.cloudBrand;
  if (explicit) return normalizeBrand(explicit);
  const name = String(card.dataset.name || card.querySelector('h3')?.textContent || '').toLowerCase();
  if (name.includes('samsung') || name.includes('galaxy') || name.includes('itel') || name.includes('oukitel')) return 'Samsung';
  if (name.includes('iphone') || name.includes('apple')) return 'iPhone';
  if (name.includes('redmi') || name.includes('xiaomi')) return 'Redmi';
  if (name.includes('huawei')) return 'Huawei';
  if (name.includes('vivo')) return 'Vivo';
  if (name.includes('lg ') || name.startsWith('lg')) return 'LG';
  return 'أخرى';
}

function applyProductVisibility() {
  const searchInput = document.querySelector('#phone-live-search');
  const query = searchInput ? searchInput.value.trim().toLocaleLowerCase('ar') : '';
  const mainGrid = document.querySelector('#products .product-grid');
  const cards = mainGrid
    ? [...mainGrid.querySelectorAll('.product-card')]
    : [...document.querySelectorAll('.product-grid .product-card')];
  let visiblePhoneMatches = 0;
  let matchingPhoneCount = 0;
  cards.forEach(card => {
    const title = card.dataset.name || card.querySelector('h3')?.textContent || '';
    const matchesSearch = !query || title.toLocaleLowerCase('ar').includes(query);
    const brand = getCardBrand(card);
    const isAccessory = card.dataset.productType === 'accessory';
    const matchesBrand = activeProductFilter === 'all'
      || (activeProductFilter === 'offers' && !isAccessory && card.dataset.discountEnabled === 'true')
      || (activeProductFilter === 'accessories' && isAccessory)
      || brand === activeProductFilter;
    const matches = matchesSearch && matchesBrand;
    const isPhone = !isAccessory;
    let beyondVisibleCount = false;
    if (matches && isPhone && mainGrid) {
      matchingPhoneCount += 1;
      beyondVisibleCount = activeProductFilter !== 'offers' && visiblePhoneMatches >= visiblePhoneCount;
      visiblePhoneMatches += 1;
    }
    card.classList.toggle('is-filtered', !matches);
    card.classList.toggle('is-load-more-hidden', matches && isPhone && beyondVisibleCount);
  });

  const loadMoreButton = document.querySelector('#show-more-phones');
  if (loadMoreButton) loadMoreButton.hidden = activeProductFilter === 'offers' || matchingPhoneCount <= visiblePhoneCount;
  setHomeSpecialOffersVisibility(activeProductFilter === 'offers');
}

function setupLoadMorePhones() {
  if (!location.pathname.toLowerCase().includes('7-index.html')) return;
  const grid = document.querySelector('#products .product-grid');
  if (!grid || document.querySelector('#show-more-phones')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'show-more-phones';
  button.className = 'load-more-phones-button';
  button.textContent = '⬇️ عرض المزيد من الهواتف';
  button.addEventListener('click', () => {
    visiblePhoneCount += 20;
    applyProductVisibility();
  });
  grid.after(button);
}

function setHomeSpecialOffersVisibility(visible) {
  const productGrid = document.querySelector('#products .product-grid');
  if (!productGrid) return;
  let section = document.querySelector('#home-special-offers');
  if (!section) {
    section = document.createElement('section');
    section.id = 'home-special-offers';
    section.hidden = true;
    section.innerHTML = '<h2>🎁 عروض الباقات والهدايا</h2><div class="home-special-offers-grid"></div>';
    productGrid.before(section);
  }
  section.hidden = !visible;
  if (!visible || section.dataset.loaded === 'true' || section.dataset.loading === 'true') return;

  section.dataset.loading = 'true';
  const cards = section.querySelector('.home-special-offers-grid');
  cards.innerHTML = '<p>جاري تحميل عروض الباقات والهدايا...</p>';
  fetch(`${TSN_SUPABASE_URL}/rest/v1/special_offers?select=*&order=id.desc`, {
    headers: { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` }
  }).then(response => {
    if (!response.ok) throw new Error(`تعذر تحميل عروض الباقات (${response.status})`);
    return response.json();
  }).then(offers => {
    if (!Array.isArray(offers)) throw new Error('استجابة عروض الباقات غير صالحة');
    cards.innerHTML = '';
    if (offers.length === 0) {
      cards.innerHTML = '<p>لا توجد عروض باقات أو هدايا حالياً.</p>';
      return;
    }
    offers.forEach(offer => {
      const titleText = String(offer.title || 'عرض خاص');
      const title = escapeHtml(titleText);
      const details = escapeHtml(String(offer.details || ''));
      const price = Number(offer.price || 0);
      const priceText = price > 0 ? `${price.toLocaleString('ar-YE')} ريال` : 'السعر عند الطلب';
      const message = encodeURIComponent(`أرغب بحجز العرض: ${titleText}${price > 0 ? ` - السعر: ${priceText}` : ''}`);
      const card = document.createElement('article');
      card.className = 'home-special-offer-card';
      card.innerHTML = `<h3>${title}</h3><p>${details}</p><strong>${priceText}</strong><a class="button button-primary" href="https://wa.me/967771628115?text=${message}" target="_blank" rel="noopener noreferrer">احجز العرض عبر واتساب</a>`;
      cards.appendChild(card);
    });
  }).catch(error => {
    console.error(error);
    cards.innerHTML = '<p>تعذر تحميل عروض الباقات حالياً. يرجى المحاولة لاحقاً.</p>';
  }).finally(() => {
    section.dataset.loading = 'false';
    section.dataset.loaded = 'true';
  });
}

function setupDynamicProductFilters() {
  const bar = document.querySelector('#product-filter-bar');
  if (!bar) return;

  const brands = new Set(['Samsung', 'iPhone', 'Redmi', 'Huawei', 'Vivo', 'LG']);
  document.querySelectorAll('.product-grid .product-card').forEach(card => {
    if (card.dataset.productType !== 'accessory') brands.add(getCardBrand(card));
  });

  bar.innerHTML = '';
  const addButton = (label, filter, extraClass = '') => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `filter-button ${extraClass} ${activeProductFilter === filter ? 'active' : ''}`.trim();
    button.dataset.filter = filter;
    button.textContent = label;
    bar.appendChild(button);
  };
  addButton('الكل', 'all');
  addButton('🔥 العروض', 'offers', 'offers');
  addButton('🎧 الإكسسوارات', 'accessories');
  [...brands].filter(brand => brand && brand !== 'أخرى').sort((a, b) => a.localeCompare(b, 'ar')).forEach(brand => {
    addButton(brand, brand);
  });

  bar.querySelectorAll('button.filter-button').forEach(button => {
    button.addEventListener('click', () => {
      activeProductFilter = button.dataset.filter;
      bar.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      applyProductVisibility();
    });
  });

  setupLoadMorePhones();
  applyProductVisibility();
  activateBrandFilterFromHash();
}

function activateBrandFilterFromHash() {
  if (!location.pathname.toLowerCase().includes('7-index.html')) return;
  let brand = '';
  try {
    brand = decodeURIComponent(location.hash || '').replace(/^#filter=/, '').trim();
  } catch (error) {
    brand = '';
  }
  if (!brand) return;

  const bar = document.querySelector('#product-filter-bar');
  const button = [...(bar?.querySelectorAll('.filter-button') || [])]
    .find(item => item.dataset.filter?.toLocaleLowerCase('ar') === brand.toLocaleLowerCase('ar'));
  if (button) {
    button.click();
  } else {
    activeProductFilter = brand;
    applyProductVisibility();
  }

  requestAnimationFrame(() => {
    document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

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
  productMemory.value = product.dataset.specs || product.dataset.memory || '';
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

const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('show'));
  });
}

if (bookingForm) {
  bookingForm.addEventListener('submit', async (event) => {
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
    const whatsappWindow = window.open('', '_blank');
    try {
      await saveStoreOrder(
        String(formData.get('customerName') || ''),
        String(formData.get('customerPhone') || ''),
        [{
          name: String(formData.get('product') || ''),
          memory: String(formData.get('memory') || ''),
          price: parsePrice(formData.get('price')),
          quantity: Math.max(1, Number(formData.get('quantity') || 1)),
          notes: String(formData.get('notes') || '')
        }]
      );
    } catch (error) {
      console.error(error);
      alert('تعذر حفظ الطلب في قاعدة البيانات، لكن يمكنك متابعة الإرسال عبر واتساب.');
    }
    if (whatsappWindow) {
      whatsappWindow.location.href = waUrl;
    } else {
      window.location.href = waUrl;
    }
    closeBooking();
  });
}
const TSN_SUPABASE_URL = 'https://' + 'xoxazpavyzylmqxliuja' + '.supabase.co';
const TSN_SUPABASE_KEY = 'sb_publishable_bp1SjsOSovXcbT8EQQrEBA_W4BUPrzB';

async function saveStoreOrder(customerName, customerPhone, items) {
  const response = await fetch(`${TSN_SUPABASE_URL}/rest/v1/orders`, {
    method: 'POST',
    headers: {
      apikey: TSN_SUPABASE_KEY,
      Authorization: `Bearer ${TSN_SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify({
      customer_name: customerName,
      customer_phone: customerPhone,
      items,
      status: 'pending',
      created_at: new Date().toISOString()
    })
  });
  if (!response.ok) throw new Error(`تعذر حفظ الطلب (${response.status})`);
}

function isAccessoriesPage() {
  return document.body?.dataset.page === 'accessories';
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyStockDisplay(card, stockValue, statusValue) {
  const qty = Number(stockValue ?? 5);
  const isOut = qty <= 0;
  card.dataset.stock = String(qty);
  const infoWrap = card.querySelector('.product-info');
  if (infoWrap) {
    let statusBox = infoWrap.querySelector('.stock-status-box');
    if (!statusBox) {
      statusBox = document.createElement('div');
      statusBox.className = 'stock-status-box';
      statusBox.style.cssText = 'margin: 8px 0; text-align: right;';
      const qtyBlock = infoWrap.querySelector('.product-qty');
      if (qtyBlock) infoWrap.insertBefore(statusBox, qtyBlock);
      else infoWrap.appendChild(statusBox);
    }
    if (isOut) {
      statusBox.innerHTML = `
        <span style="display:inline-block; background:#fee2e2; color:#dc2626; border:1px solid #fca5a5; padding:3px 12px; border-radius:20px; font-size:13px; font-weight:bold;">🔴 نفد المخزون</span>
        <div style="color:#64748b; font-size:12px; margin-top:4px;">هذا المنتج غير متوفر حالياً.</div>
      `;
    } else {
      statusBox.innerHTML = `
        <span style="display:inline-block; background:#dcfce7; color:#15803d; border:1px solid #86efac; padding:3px 12px; border-radius:20px; font-size:13px; font-weight:bold;">متوفر (${qty})</span>
      `;
    }
  }

  const bookBtn = card.querySelector('.book-button');
  if (bookBtn) {
    bookBtn.disabled = isOut;
    bookBtn.textContent = isOut ? 'غير متوفر حالياً' : 'احجز الآن';
    bookBtn.style.opacity = isOut ? '0.5' : '1';
    bookBtn.style.cursor = isOut ? 'not-allowed' : 'pointer';
  }
  const cartBtn = card.querySelector('.add-cart-btn');
  if (cartBtn) cartBtn.style.display = isOut ? 'none' : 'inline-block';
}

function applyDiscountToCard(card, product) {
  if (!card || !product) return;
  const enabled = product.discount_enabled === true || product.discount_enabled === 'true';
  card.dataset.discountEnabled = String(enabled);
  if (!enabled) {
    card.querySelector('.discount-badge')?.remove();
    card.dataset.discountEnabled = 'false';
    delete card.dataset.discountPercent;
    delete card.dataset.originalPrice;
    const priceStrong = card.querySelectorAll('.spec strong')[1];
    if (priceStrong) {
      const salePrice = Number(product.sell_price || 0);
      priceStrong.textContent = salePrice > 0 ? `${salePrice.toLocaleString('ar-YE')} ريال` : 'السعر عند الطلب';
    }
    card.dataset.price = Number(product.sell_price || 0) > 0
      ? `${Number(product.sell_price).toLocaleString()} ريال`
      : 'السعر عند الطلب';
    return;
  }

  const originalPrice = Number(product.original_price || 0);
  const salePrice = Number(product.sell_price || card.dataset.price || 0);
  if (originalPrice <= 0 || salePrice <= 0 || salePrice >= originalPrice) return;

  const percentage = Math.max(1, Math.round(((originalPrice - salePrice) / originalPrice) * 100));
  const imageWrap = card.querySelector('.product-image');
  let badge = imageWrap?.querySelector('.discount-badge');
  if (!badge && imageWrap) {
    badge = document.createElement('span');
    badge.className = 'discount-badge';
    imageWrap.appendChild(badge);
  }
  if (badge) badge.textContent = `خصم ${percentage}%`;

  const priceStrong = card.querySelectorAll('.spec strong')[1];
  if (priceStrong) {
    priceStrong.innerHTML = `<span class="old-price">${originalPrice.toLocaleString('ar-YE')} ريال</span><strong class="new-price">${salePrice.toLocaleString('ar-YE')} ريال</strong>`;
  }

  card.dataset.originalPrice = String(originalPrice);
  card.dataset.price = `${salePrice} ريال`;
  card.dataset.discountEnabled = 'true';
  card.dataset.discountPercent = String(percentage);
}

function setupAccessoryNavigation() {
  document.querySelectorAll('.nav-links').forEach(nav => {
    const ensureNavigationLink = (text, href) => {
      const links = [...nav.querySelectorAll('a')].filter(anchor => {
        const target = (anchor.getAttribute('href') || '')
          .split(/[?#]/, 1)[0]
          .replace(/^\.?\//, '');
        return target === href || anchor.textContent.trim().includes(text);
      });
      const link = links.find(anchor => {
        const target = (anchor.getAttribute('href') || '')
          .split(/[?#]/, 1)[0]
          .replace(/^\.?\//, '');
        return target === href;
      }) || links[0] || document.createElement('a');
      const isActive = links.some(anchor => anchor.classList.contains('active'));
      links.forEach(anchor => {
        if (anchor !== link) anchor.remove();
      });
      link.href = href;
      link.textContent = text;
      if (isActive) link.classList.add('active');
      if (!link.parentElement) nav.appendChild(link);
    };

    ensureNavigationLink('العروض', 'offers.html');
    ensureNavigationLink('الإكسسوارات', 'accessories.html');
  });

  const companyGrid = document.querySelector('.company-grid');
  if (companyGrid && !companyGrid.querySelector('a[href="accessories.html"]')) {
    const link = document.createElement('a');
    link.href = 'accessories.html';
    link.className = 'company';
    link.innerHTML = '<span>A</span><small>الإكسسوارات</small>';
    companyGrid.appendChild(link);
  }
}

async function applyPromotionsToCurrentPage() {
  if (isAccessoriesPage()) return;

  try {
    const res = await fetch(`${TSN_SUPABASE_URL}/rest/v1/phones?discount_enabled=eq.true&select=*&order=id.desc`, {
      headers: { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` }
    });
    if (!res.ok) return;
    const phones = await res.json();
    if (!Array.isArray(phones)) return;
    document.querySelectorAll('.product-card').forEach(card => {
      const name = (card.dataset.name || card.querySelector('h3')?.textContent || '').trim().toLowerCase();
      const product = phones.find(p => String(p.name || '').trim().toLowerCase() === name);
      if (product) applyDiscountToCard(card, product);
    });
    applyProductVisibility();
  } catch (error) {
    console.error(error);
  }
}

function createStoreCard(product, isAccessory = false) {
  const name = String(product.name || (isAccessory ? 'إكسسوار' : 'جوال'));
  const fullSpecs = String(product.specs
    || (String(product.memory || '').includes('|') ? product.memory : '')
    || getPhoneSpecs(name)
    || product.memory
    || '128GB');
  const specs = String(isAccessory
    ? (product.specs || product.memory || 'متنوع')
    : (product.memory || (fullSpecs.includes('|') ? getPhoneSpecParts(fullSpecs)[0] : fullSpecs)));
  const salePrice = Number(product.sell_price || 0);
  const originalPrice = Number(product.original_price || 0);
  const enabled = product.discount_enabled === true || product.discount_enabled === 'true';
  const priceText = salePrice > 0 ? `${salePrice.toLocaleString('ar-YE')} ريال` : 'السعر عند الطلب';

  const card = document.createElement('article');
  card.className = 'product-card extra-product';
  card.dataset.name = name;
  card.dataset.memory = specs;
  if (!isAccessory) card.dataset.specs = fullSpecs;
  card.dataset.price = priceText;
  card.dataset.productType = isAccessory ? 'accessory' : 'phone';
  if (product.id !== undefined) card.dataset.productId = String(product.id);
  card.innerHTML = `
    <div class="product-image"><img src="${escapeHtml(String(product.image_url || ''))}" alt="${escapeHtml(name)}" loading="lazy"></div>
    <div class="product-info">
      <h3>${escapeHtml(name)}</h3>
      <div class="spec"><span>${isAccessory ? '🧩 المواصفات / النوع' : '📱 الذاكرة'}</span><strong>${escapeHtml(specs)}</strong></div>
      <div class="spec"><span>💰 السعر</span><strong>${priceText}</strong></div>
      <div class="product-qty"><button type="button" class="qty-btn" data-change="-1">−</button><input class="quantity-value" type="number" min="1" value="1" readonly><button type="button" class="qty-btn" data-change="1">+</button></div>
      <button type="button" class="button button-primary book-button">احجز الآن</button>
      <button type="button" class="add-cart-btn">+ للسلة</button>
    </div>`;
  applyStockDisplay(card, product.stock, product.status);
  if (enabled) applyDiscountToCard(card, product);
  if (!isAccessory) {
    applyPhoneSpecsToCard(card, fullSpecs, specs);
    decoratePhoneCard(card);
  }
  return card;
}

async function loadCloudAccessories() {
  if (!location.pathname.toLowerCase().includes('7-index.html')) return;
  const productGrid = document.querySelector('.product-grid');
  if (!productGrid) return;

  try {
    const res = await fetch(`${TSN_SUPABASE_URL}/rest/v1/accessories?select=*&order=id.desc`, {
      headers: { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` }
    });
    if (!res.ok) throw new Error('تعذر تحميل الإكسسوارات للصفحة الرئيسية');
    const accessories = await res.json();
    if (!Array.isArray(accessories)) throw new Error('استجابة الإكسسوارات غير صالحة');
    accessories.forEach(product => {
      const exists = [...productGrid.querySelectorAll('.product-card[data-product-type="accessory"]')].some(card =>
        (product.id !== undefined && card.dataset.productId === String(product.id))
        || (card.dataset.name || '').trim().toLocaleLowerCase('ar') === String(product.name || '').trim().toLocaleLowerCase('ar')
      );
      if (!exists) productGrid.appendChild(createStoreCard(product, true));
    });
  } catch (error) {
    console.error(error);
  }
}

async function loadDiscountDeals() {
  if (isAccessoriesPage()) return;
  if (!document.querySelector('#deals-section') && !location.pathname.toLowerCase().includes('7-index.html')) return;

  try {
    const phoneRes = await fetch(`${TSN_SUPABASE_URL}/rest/v1/phones?discount_enabled=eq.true&select=*&order=id.desc`, {
      headers: { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` }
    });
    if (!phoneRes.ok) return;
    const phones = await phoneRes.json();
    if (!Array.isArray(phones) || phones.length === 0) return;

    let section = document.querySelector('#deals-section');
    if (!section) {
      section = document.createElement('section');
      section.id = 'deals-section';
      section.className = 'section deals-section';
      const productsSection = document.querySelector('#products');
      section.innerHTML = `<div class="container"><div class="section-head"><div><h2>🔥 عروض وتخفيضات</h2><p>خصومات مختارة مباشرة من لوحة التحكم.</p></div></div><div class="product-grid deals-grid"></div></div>`;
      if (productsSection) productsSection.before(section);
      else document.querySelector('main')?.prepend(section);
    }

    const grid = section.querySelector('.deals-grid');
    grid.innerHTML = '';
    phones.forEach(product => {
      const card = createStoreCard(product, false);
      grid.appendChild(card);
    });
  } catch (error) {
    console.error(error);
  }
}

async function loadAccessoriesPage() {
  if (!isAccessoriesPage()) return;
  const grid = document.querySelector('#accessories-grid');
  if (!grid) return;
  const empty = document.querySelector('#accessories-empty');
  grid.innerHTML = '';

  try {
    const res = await fetch(`${TSN_SUPABASE_URL}/rest/v1/accessories?select=*&order=id.desc`, {
      headers: { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` }
    });
    if (!res.ok) throw new Error('تعذر تحميل الإكسسوارات');
    const accessories = await res.json();
    if (!Array.isArray(accessories) || accessories.length === 0) {
      if (empty) empty.style.display = 'flex';
      return;
    }
    if (empty) empty.style.display = 'none';
    accessories.forEach(product => {
      const exists = [...grid.querySelectorAll('.product-card')].some(card =>
        (card.dataset.name || '').trim().toLowerCase() === String(product.name || '').trim().toLowerCase()
      );
      if (!exists) grid.appendChild(createStoreCard(product, true));
    });
  } catch (error) {
    if (empty) empty.style.display = 'flex';
    console.error(error);
  }
}

async function loadOffersPage() {
  if (isAccessoriesPage()) return;
  const specialGrid = document.querySelector('#special-offers-grid');
  const discountGrid = document.querySelector('#discounts-grid');
  if (!specialGrid || !discountGrid) return;

  const headers = { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` };
  const loadSection = async (grid, url, renderItems, emptyMessage) => {
    try {
      const response = await fetch(url, { headers });
      if (!response.ok) throw new Error(`تعذر تحميل العروض (${response.status})`);
      const items = await response.json();
      if (!Array.isArray(items) || items.length === 0) {
        grid.innerHTML = `<p class="offers-message">${emptyMessage}</p>`;
        return [];
      }
      grid.innerHTML = '';
      items.forEach(item => renderItems(grid, item));
      return items;
    } catch (error) {
      console.error(error);
      grid.innerHTML = '<p class="offers-message">تعذر تحميل هذا القسم حالياً. يرجى المحاولة لاحقاً.</p>';
      return [];
    }
  };

  await loadSection(
    specialGrid,
    `${TSN_SUPABASE_URL}/rest/v1/special_offers?select=*&order=id.desc`,
    (grid, offer) => {
      const title = escapeHtml(String(offer.title || 'عرض خاص'));
      const details = escapeHtml(String(offer.details || ''));
      const price = Number(offer.price || 0);
      const priceText = price > 0 ? `${price.toLocaleString('ar-YE')} ريال` : 'السعر عند الطلب';
      const message = encodeURIComponent(`أرغب بحجز العرض: ${offer.title || 'عرض خاص'}${price > 0 ? ` - السعر: ${priceText}` : ''}`);
      const card = document.createElement('article');
      card.className = 'special-offer-card';
      card.innerHTML = `<h3>${title}</h3><p>${details}</p><strong class="special-offer-price">${priceText}</strong><a class="button whatsapp" href="https://wa.me/967771628115?text=${message}" target="_blank" rel="noopener noreferrer">احجز العرض عبر واتساب</a>`;
      grid.appendChild(card);
    },
    'لا توجد عروض باقات أو هدايا خاصة حالياً.'
  );

  const phoneUrl = `${TSN_SUPABASE_URL}/rest/v1/phones?discount_enabled=eq.true&select=*&order=id.desc`;
  const accessoryUrl = `${TSN_SUPABASE_URL}/rest/v1/accessories?discount_enabled=eq.true&select=*&order=id.desc`;
  const fetchDiscounts = async (url, label) => {
    try {
      const response = await fetch(url, { headers });
      if (!response.ok) throw new Error(`تعذر تحميل خصومات ${label} (${response.status})`);
      const products = await response.json();
      if (!Array.isArray(products)) throw new Error(`استجابة خصومات ${label} غير صالحة`);
      return { products, error: null };
    } catch (error) {
      console.error(error);
      return { products: [], error };
    }
  };
  const [phoneResult, accessoryResult] = await Promise.all([
    fetchDiscounts(phoneUrl, 'الهواتف'),
    fetchDiscounts(accessoryUrl, 'الإكسسوارات')
  ]);
  discountGrid.innerHTML = '';
  phoneResult.products.forEach(product => discountGrid.appendChild(createStoreCard(product)));
  accessoryResult.products.forEach(product => discountGrid.appendChild(createStoreCard(product, true)));

  if (phoneResult.products.length === 0 && accessoryResult.products.length === 0) {
    const message = phoneResult.error || accessoryResult.error
      ? 'تعذر تحميل التخفيضات حالياً. يرجى المحاولة لاحقاً.'
      : 'لا توجد تخفيضات حالياً.';
    discountGrid.innerHTML = `<p class="offers-message">${message}</p>`;
  } else if (phoneResult.error || accessoryResult.error) {
    const warning = document.createElement('p');
    warning.className = 'offers-message';
    warning.textContent = 'تعذر تحميل بعض التخفيضات؛ المعروض هنا هو المنتجات المتاحة حالياً.';
    discountGrid.prepend(warning);
  }
}

async function loadCloudPhones() {
  if (isAccessoriesPage()) return;
  const productGrid = document.querySelector('.product-grid');
  if (!productGrid) return;

  const path = location.pathname.toLowerCase();
  const isHomePage = path.includes('7-index.html');
  const brand = isHomePage ? null : (path.includes('galaxy') ? 'Samsung' :
    path.includes('redmi') ? 'redmi' :
      path.includes('iphone') ? 'iphone' :
        path.includes('huawei') ? 'huawei' :
          path.includes('vivo') ? 'vivo' :
            path.includes('lg') ? 'lg' : null);

  try {
    const res = await fetch(`${TSN_SUPABASE_URL}/rest/v1/phones?select=*&order=id.desc`, {
      headers: { apikey: TSN_SUPABASE_KEY, Authorization: `Bearer ${TSN_SUPABASE_KEY}` }
    });
    if (!res.ok) return;
    const phones = await res.json();
    if (!Array.isArray(phones)) return;

    const visiblePhones = brand ? phones.filter(p =>
      normalizeBrand(p.brand).toLocaleLowerCase('ar') === normalizeBrand(brand).toLocaleLowerCase('ar')
    ) : phones;

    visiblePhones.forEach(p => {
      const priceText = Number(p.sell_price) > 0 ? `${Number(p.sell_price).toLocaleString()} ريال` : 'السعر عند الطلب';
      const cloudBrand = normalizeBrand(p.brand);
      const existingCard = [...productGrid.querySelectorAll('.product-card')].find(
        c => (c.dataset.name || '').trim().toLowerCase() === (p.name || '').trim().toLowerCase()
      );
      if (existingCard) {
        existingCard.dataset.brand = cloudBrand;
        existingCard.dataset.cloudBrand = p.brand || '';
        existingCard.dataset.name = p.name;
        existingCard.dataset.price = priceText;
        existingCard.dataset.memory = p.memory || existingCard.dataset.memory;
        const titleEl = existingCard.querySelector('h3');
        if (titleEl) titleEl.textContent = p.name;
        const imgEl = existingCard.querySelector('img');
        if (imgEl && p.image_url) imgEl.src = p.image_url;
        applyPhoneSpecsToCard(existingCard, p.specs || (String(p.memory || '').includes('|') ? p.memory : ''), p.memory);
        const specs = existingCard.querySelectorAll('.spec strong');
        if (specs.length >= 2) specs[1].textContent = priceText;
        applyStockDisplay(existingCard, p.stock, p.status);
        applyDiscountToCard(existingCard, p);
        decoratePhoneCard(existingCard);
        return;
      }

      const safeName = escapeHtml(String(p.name || 'جوال'));
      const fullSpecs = String(p.specs
        || (String(p.memory || '').includes('|') ? p.memory : '')
        || getPhoneSpecs(p.name)
        || p.memory
        || '128GB');
      const phoneMemory = String(p.memory || (fullSpecs.includes('|') ? getPhoneSpecParts(fullSpecs)[0] : fullSpecs));
      const safeMemory = escapeHtml(phoneMemory);
      const safeImageUrl = escapeHtml(String(p.image_url || ''));
      const card = document.createElement('article');
      card.className = 'product-card extra-product';
      card.dataset.brand = cloudBrand;
      card.dataset.cloudBrand = p.brand || '';
      card.dataset.name = p.name || 'جوال';
      card.dataset.memory = phoneMemory;
      card.dataset.specs = fullSpecs;
      card.dataset.price = priceText;
      card.innerHTML = `
        <div class="product-image"><img src="${safeImageUrl}" alt="${safeName}" loading="lazy"></div>
        <div class="product-info">
          <h3>${safeName}</h3>
          <div class="spec"><span>📱 الذاكرة</span><strong>${safeMemory}</strong></div>
          <div class="spec"><span>💰 السعر</span><strong>${priceText}</strong></div>
          <div class="product-qty">
            <button type="button" class="qty-btn" data-change="-1">-</button>
            <input class="quantity-value" type="number" value="1" min="1" readonly>
            <button type="button" class="qty-btn" data-change="1">+</button>
          </div>
          <div style="display:flex; gap:5px; margin-top:8px;">
            <button type="button" class="button button-primary book-button" style="flex:1">احجز الآن</button>
            <button type="button" class="add-cart-btn" style="background:#16a34a; color:#fff; border:none; border-radius:6px; padding:8px; cursor:pointer; font-weight:bold;">+ للسلة</button>
          </div>
        </div>`;
      applyPhoneSpecsToCard(card, fullSpecs, phoneMemory);
      applyStockDisplay(card, p.stock, p.status);
      applyDiscountToCard(card, p);
      decoratePhoneCard(card);
      productGrid.prepend(card);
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
  if (target.classList.contains('book-button') && target.closest('.extra-product')) openBooking(target);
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
} catch (error) { cart = []; }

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
  if (cart.length === 0) return alert('السلة فارغة');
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
          <div class="field"><label for="cart-customer-name">اسم العميل</label><input id="cart-customer-name" type="text" placeholder="أدخل الاسم الكامل"></div>
          <div class="field"><label for="cart-customer-phone">رقم الجوال / العنوان</label><input id="cart-customer-phone" type="tel" placeholder="رقم الجوال أو العنوان"></div>
        </div>
        <button type="button" id="send-cart-whatsapp" class="button whatsapp cart-send">إرسال الطلبية عبر واتساب</button>
      </div>`;
    document.body.appendChild(cartModal);
    document.getElementById('close-cart').addEventListener('click', closeCartModal);
    cartModal.addEventListener('click', (event) => { if (event.target === cartModal) closeCartModal(); });
  }
  renderCartModal();
  cartModal.classList.add('open');
  cartModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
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
        <div class="cart-item-info"><strong>${escapeHtml(item.name)}</strong><span>${price.toLocaleString('ar-YE')} ريال × ${qty}</span></div>
        <div class="cart-item-actions">
          <div class="cart-qty"><button type="button" data-cart-change="-1">−</button><span>${qty}</span><button type="button" data-cart-change="1">+</button></div>
          <strong class="cart-subtotal">${subtotal.toLocaleString('ar-YE')} ريال</strong>
          <button type="button" class="cart-remove" data-cart-remove>حذف</button>
        </div>
      </div>`;
  }).join('');

  totalElement.textContent = `${total.toLocaleString('ar-YE')} ريال`;
  if (sendButton) sendButton.onclick = sendCartToWhatsApp;

  itemsContainer.querySelectorAll('[data-cart-change]').forEach((button) => {
    button.onclick = () => {
      const index = Number(button.closest('[data-cart-index]')?.dataset.cartIndex);
      if (!Number.isInteger(index) || !cart[index]) return;
      cart[index].qty = Math.max(1, (Number(cart[index].qty) || 1) + Number(button.dataset.change || 0));
      saveCart();
      renderCartModal();
    };
  });

  itemsContainer.querySelectorAll('[data-cart-remove]').forEach((button) => {
    button.onclick = () => {
      const index = Number(button.closest('[data-cart-index]')?.dataset.cartIndex);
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

async function sendCartToWhatsApp() {
  if (cart.length === 0) return alert('السلة فارغة');
  const customerName = document.getElementById('cart-customer-name')?.value.trim() || '';
  const customerPhone = document.getElementById('cart-customer-phone')?.value.trim() || '';
  if (!customerName || !customerPhone) return alert('يرجى إدخال اسم العميل ورقم الجوال');

  const whatsappWindow = window.open('', '_blank');
  let total = 0;
  const lines = ['*طلبية جديدة - بن طشان للهواتف الأمريكية*', '', `الاسم: ${customerName}`, `رقم الجوال / العنوان: ${customerPhone}`, '', '*تفاصيل الطلبية:*'];
  cart.forEach((item, idx) => {
    const sub = parsePrice(item.price) * Math.max(1, Number(item.qty) || 1);
    total += sub;
    lines.push(`${idx + 1}. ${item.name} | الكمية: ${item.qty} | المجموع: ${sub} ريال`);
  });
  lines.push('', `*الإجمالي الكلي: ${total} ريال*`);
  const waUrl = `https://wa.me/967771628115?text=${encodeURIComponent(lines.join('\n'))}`;
  try {
    await saveStoreOrder(customerName, customerPhone, cart.map(item => ({
      name: item.name,
      price: parsePrice(item.price),
      quantity: Math.max(1, Number(item.qty) || 1)
    })));
  } catch (error) {
    console.error(error);
    alert('تعذر حفظ الطلب في قاعدة البيانات، لكن يمكنك متابعة الإرسال عبر واتساب.');
  }
  if (whatsappWindow) {
    whatsappWindow.location.href = waUrl;
  } else {
    window.location.href = waUrl;
  }
  cart = [];
  localStorage.removeItem('storeCart');
  closeCartModal();
  updateCartUI();
}

setupAccessoryNavigation();
applyPromotionsToCurrentPage();
loadDiscountDeals();
setupDynamicProductFilters();
loadAccessoriesPage().finally(() => setupDynamicProductFilters());
loadCloudPhones().finally(() => setupDynamicProductFilters());
loadCloudAccessories().finally(() => setupDynamicProductFilters());
loadOffersPage();
window.addEventListener('hashchange', activateBrandFilterFromHash);
updateCartUI();