(function () {
  var PRODUCTS = [
    {
      id: 'df-gun-01',
      name: 'Deep Tissue Percussion Massage Gun',
      category: 'massage-guns',
      categoryLabel: 'MASSAGE GUNS',
      price: 79.0,
      originalPrice: 129.0,
      rating: 4.9,
      reviewsCount: 284,
      badge: 'LIMITED RUN',
      isFlashDeal: true,
      collections: ['featured', 'best-sellers'],
      image: './assets/media/product-massage-gun.jpg',
      variants: ['Deep Forest · 6 Heads', 'Moss Slate · 6 Heads', 'Obsidian Bark · 6 Heads'],
      description: 'Whisper-quiet brushless torque motor delivers deep myofascial release across 6 calibrated speeds with 4 ergonomic interchangeable heads for shoulders, legs, and lower back.',
      materials: 'Anodized matte aluminum shell, silicone grip, high-density EVA attachments',
      deliveryNote: 'Ships from vetted AliExpress partner warehouse in fitted travel case'
    },
    {
      id: 'df-neck-02',
      name: 'Shiatsu Heated Neck & Shoulder Massager',
      category: 'neck-back',
      categoryLabel: 'NECK & BACK',
      price: 64.0,
      originalPrice: 98.0,
      rating: 4.9,
      reviewsCount: 312,
      badge: 'LIMITED RUN',
      isFlashDeal: true,
      collections: ['featured', 'best-sellers'],
      image: './assets/media/product-neck-massager.jpg',
      variants: ['Olive Linen', 'Sage Slate'],
      description: 'Cordless 4D kneading nodes mimic a therapist’s thumb pressure along the cervical spine and trapezius with gentle 42°C soothing warmth and hands-free straps.',
      materials: 'Breathable woven olive linen, soft vegan leather handles, 3D massage rollers',
      deliveryNote: 'Includes USB-C fast charging cable and washable collar cover'
    },
    {
      id: 'df-eye-03',
      name: 'Warm Compress Eye & Temple Massager',
      category: 'eye-head',
      categoryLabel: 'EYE & SCALP',
      price: 58.0,
      originalPrice: 89.0,
      rating: 4.8,
      reviewsCount: 196,
      badge: 'LIMITED RUN',
      isFlashDeal: true,
      collections: ['featured', 'new-arrivals'],
      image: './assets/media/product-eye-massager.jpg',
      variants: ['Moss Sage · 180° Fold', 'Warm Stone · 180° Fold'],
      description: 'Gentle pneumatic temple compression paired with steady warm compress eases screen strain, sinus tension, and evening restlessness in a calming 15-minute cycle.',
      materials: 'Matte moss polycarbonate, protein-leather eye cushion, champagne alloy hinge',
      deliveryNote: 'Foldable travel pouch included; USB-C rechargeable battery'
    },
    {
      id: 'df-foot-04',
      name: 'Heated Air-Compression Foot & Calf Massager',
      category: 'foot-leg',
      categoryLabel: 'FOOT & LEG',
      price: 94.0,
      originalPrice: 145.0,
      rating: 4.9,
      reviewsCount: 174,
      badge: 'LIMITED RUN',
      isFlashDeal: true,
      collections: ['featured', 'best-sellers'],
      image: './assets/media/product-foot-massager.jpg',
      variants: ['Oatmeal Linen / Forest Dial', 'Soft Sage / Charcoal'],
      description: 'Full-wrap rhythmic air compression and deep plantar rolling nodes melt away daily standing fatigue with adjustable heat and removable washable inner sleeves.',
      materials: 'Oatmeal acoustic weave fabric, anodized forest-green dial, organic cotton lining',
      deliveryNote: 'Dual-voltage plug adapter included; protected 15–35 day courier transit'
    },
    {
      id: 'df-pillow-05',
      name: 'Orthopedic Cervical Contour Pillow & Wrap',
      category: 'sleep-pillows',
      categoryLabel: 'SLEEP & SUPPORT',
      price: 69.0,
      originalPrice: 104.0,
      rating: 4.9,
      reviewsCount: 228,
      badge: 'NEW ARRIVAL',
      isFlashDeal: false,
      collections: ['featured', 'new-arrivals'],
      image: './assets/media/product-ergonomic-pillow.jpg',
      variants: ['Bamboo Oat + Forest Wrap', 'Pillow Only · Standard'],
      description: 'Dual-height slow-rebound memory foam cradles healthy cervical posture for back and side sleepers, paired with a breathable merino comfort wrap for calm rest.',
      materials: 'CertiPUR-grade slow-rebound memory foam, organic bamboo-knit zip cover',
      deliveryNote: 'Vacuum-sealed eco sleeve expands to full loft within hours'
    },
    {
      id: 'df-scalp-06',
      name: 'Cordless 4-Head Scalp & Temple Massager',
      category: 'eye-head',
      categoryLabel: 'EYE & SCALP',
      price: 42.0,
      originalPrice: 62.0,
      rating: 4.8,
      reviewsCount: 163,
      badge: 'BEST SELLER',
      isFlashDeal: false,
      collections: ['featured', 'best-sellers', 'new-arrivals'],
      image: null,
      illustration: 'scalp',
      variants: ['Deep Forest · IPX7 Waterproof', 'Alabaster · IPX7 Waterproof'],
      description: 'Seventy-six soft medical-grade silicone nodes gently knead the scalp wet or dry to release tension headaches, boost circulation, and prepare the body for sleep.',
      materials: 'IPX7 waterproof matte shell, food-grade silicone kneading tips, magnetic dock',
      deliveryNote: 'Includes countertop charging cradle and 4 replacement silicone heads'
    },
    {
      id: 'df-lumbar-07',
      name: 'Heated Graphene Lumbar & Back Relief Belt',
      category: 'neck-back',
      categoryLabel: 'NECK & BACK',
      price: 54.0,
      originalPrice: 79.0,
      rating: 4.8,
      reviewsCount: 141,
      badge: 'NEW ARRIVAL',
      isFlashDeal: false,
      collections: ['best-sellers', 'new-arrivals'],
      image: null,
      illustration: 'lumbar',
      variants: ['Sage Knit · M/L', 'Sage Knit · XL'],
      description: 'Slim under-clothing lumbar wrap warms to soothing 45°C–55°C graphene heat in five seconds alongside three quiet pulse vibration modes for desk or travel comfort.',
      materials: 'Breathable stretch neoprene, far-infrared graphene heating film, USB power bank slot',
      deliveryNote: 'Includes extension strap and braided power cable'
    }
  ];

  var STORAGE_KEY = 'dford_html_state_v1';
  var COUPON_CODE = 'D4RD';
  var FREE_THRESHOLD = 100;

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          cart: Array.isArray(parsed.cart) ? parsed.cart : [],
          couponCode: parsed.couponCode || null,
          wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
          orders: Array.isArray(parsed.orders) ? parsed.orders : [],
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          newsletterEmail: parsed.newsletterEmail || null
        };
      }
    } catch (e) {}
    return { cart: [], couponCode: null, wishlist: [], orders: [], reviews: [], newsletterEmail: null };
  }

  var state = loadState();
  var activeCategory = 'all';
  var activeTab = 'featured';

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function svgVisual(kind) {
    if (kind === 'scalp') {
      return '<svg viewBox="0 0 240 180" width="100%" height="100%" style="background:#F5F3ED"><circle cx="120" cy="86" r="46" fill="#0B3D2E"/><circle cx="102" cy="116" r="10" fill="#8BC39E"/><circle cx="138" cy="116" r="10" fill="#8BC39E"/><rect x="92" y="138" width="56" height="10" rx="5" fill="#145A32"/></svg>';
    }
    return '<svg viewBox="0 0 240 180" width="100%" height="100%" style="background:#F5F3ED"><rect x="34" y="64" width="172" height="52" rx="22" fill="#0B3D2E"/><rect x="86" y="72" width="68" height="36" rx="14" fill="#239B56"/><circle cx="120" cy="90" r="9" fill="#F1EFE9"/></svg>';
  }

  function mediaMarkup(p) {
    return p.image
      ? '<img src="' + p.image + '" alt="' + p.name.replace(/"/g, '') + '">'
      : svgVisual(p.illustration);
  }

  function computeTotals(items, coupon) {
    var count = 0;
    var sub = 0;
    var orig = 0;
    items.forEach(function (i) {
      count += i.quantity;
      sub += i.price * i.quantity;
      orig += i.originalPrice * i.quantity;
    });
    var discount = coupon === COUPON_CODE ? Math.round(sub * 0.2 * 100) / 100 : 0;
    var after = Math.max(0, sub - discount);
    var ship = sub === 0 || after >= FREE_THRESHOLD ? 0 : 12;
    return {
      itemCount: count,
      subtotal: sub,
      savings: Math.max(0, orig - sub),
      couponDiscount: discount,
      shipping: ship,
      total: after + ship
    };
  }

  function showToast(msg) {
    var t = document.getElementById('df-toast');
    var txt = document.getElementById('df-toast-text');
    if (!t || !txt) return;
    txt.textContent = msg;
    t.hidden = false;
    clearTimeout(window.__dfToast);
    window.__dfToast = setTimeout(function () { t.hidden = true; }, 3000);
  }

  function renderCardHTML(p) {
    var liked = state.wishlist.indexOf(p.id) !== -1;
    return (
      '<article class="df-card">' +
      '  <div class="df-card-media" data-inspect="' + p.id + '">' +
      '    <span class="df-card-badge">' + p.badge + '</span>' +
      '    <button type="button" class="df-wish-btn ' + (liked ? 'is-liked' : '') + '" data-wish="' + p.id + '" aria-label="Wishlist">&#9829;</button>' +
           mediaMarkup(p) +
      '  </div>' +
      '  <p class="df-card-cat">' + p.categoryLabel + '</p>' +
      '  <h3 class="df-card-title" data-inspect="' + p.id + '">' + p.name + '</h3>' +
      '  <div class="df-card-rating"><span class="df-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span><span class="df-rating-text">' + p.rating.toFixed(1) + ' (' + p.reviewsCount + ')</span></div>' +
      '  <div class="df-card-price-row"><span class="df-card-price">$' + p.price.toFixed(2) + '</span><span class="df-card-compare">$' + p.originalPrice.toFixed(2) + '</span></div>' +
      '  <div class="df-card-coupon">Up to 20% off &middot; Code <strong>' + COUPON_CODE + '</strong></div>' +
      '  <div class="df-card-actions">' +
      '    <button type="button" class="df-btn-outline" data-add="' + p.id + '">Add to Cart</button>' +
      '    <button type="button" class="df-btn-solid" data-order="' + p.id + '">Order Now &#8599;</button>' +
      '  </div>' +
      '</article>'
    );
  }

  function renderGrids() {
    var flashEl = document.getElementById('df-flash-grid');
    if (flashEl) {
      flashEl.innerHTML = PRODUCTS.filter(function (p) { return p.isFlashDeal; }).map(renderCardHTML).join('');
    }
    var curEl = document.getElementById('df-curated-grid');
    if (curEl) {
      var list = PRODUCTS.filter(function (p) {
        var catOk = activeCategory === 'all' || p.category === activeCategory;
        var tabOk = p.collections.indexOf(activeTab) !== -1;
        return catOk && tabOk;
      });
      curEl.innerHTML = list.map(renderCardHTML).join('');
    }
  }

  function renderHeaderBadges() {
    var totals = computeTotals(state.cart, state.couponCode);
    var cEl = document.getElementById('df-header-cart-count');
    var dCountEl = document.getElementById('df-cart-drawer-count');
    var wEl = document.getElementById('df-header-wish-count');
    if (cEl) cEl.textContent = String(totals.itemCount);
    if (dCountEl) dCountEl.textContent = String(totals.itemCount);
    if (wEl) {
      wEl.textContent = String(state.wishlist.length);
      wEl.hidden = state.wishlist.length === 0;
    }
  }

  function renderCouponBar() {
    var activeBox = document.getElementById('df-coupon-active-pill');
    var formBox = document.getElementById('df-inline-coupon-form');
    if (activeBox && formBox) {
      activeBox.hidden = state.couponCode !== COUPON_CODE;
      formBox.hidden = state.couponCode === COUPON_CODE;
    }
  }

  function renderCartDrawer() {
    var listEl = document.getElementById('df-cart-drawer-items');
    var footEl = document.getElementById('df-cart-drawer-footer');
    var subEl = document.getElementById('df-cart-drawer-subtotal');
    var totEl = document.getElementById('df-cart-drawer-total');
    if (!listEl) return;
    var totals = computeTotals(state.cart, state.couponCode);

    if (state.cart.length === 0) {
      listEl.innerHTML = '<div style="text-align:center;padding:42px 12px;"><p style="font-family:Cormorant Garamond,serif;font-size:24px;margin:0;">Your bag is empty</p><p style="font-size:12px;color:#5C6B63;margin:6px 0 16px;">Add comfort essentials to unlock complimentary shipping over $100.</p></div>';
      if (footEl) footEl.hidden = true;
    } else {
      listEl.innerHTML = state.cart.map(function (item) {
        return (
          '<div class="df-cart-row">' +
          (item.image ? '<img src="' + item.image + '" alt="' + item.name + '">' : '') +
          '<div style="flex:1">' +
          '  <p style="margin:0;font-size:13px;font-weight:600">' + item.name + '</p>' +
          '  <p style="margin:2px 0 0;font-size:11px;color:#5C6B63">' + item.variant + '</p>' +
          '  <p style="margin:4px 0 0;font-size:13px;font-weight:700;color:#0B3D2E">$' + (item.price * item.quantity).toFixed(2) + '</p>' +
          '  <div class="df-qty-controls">' +
          '    <button type="button" data-qty-key="' + item.itemKey + '" data-qty-val="' + (item.quantity - 1) + '">-</button>' +
          '    <span style="font-size:12px;font-weight:600">' + item.quantity + '</span>' +
          '    <button type="button" data-qty-key="' + item.itemKey + '" data-qty-val="' + (item.quantity + 1) + '">+</button>' +
          '    <button type="button" class="df-remove-link" data-qty-key="' + item.itemKey + '" data-qty-val="0">Remove</button>' +
          '  </div>' +
          '</div></div>'
        );
      }).join('');
      if (footEl) footEl.hidden = false;
      if (subEl) subEl.textContent = '$' + totals.subtotal.toFixed(2);
      if (totEl) totEl.textContent = '$' + totals.total.toFixed(2);
    }
  }

  function renderCartPage() {
    var host = document.getElementById('df-full-cart-root');
    if (!host) return;
    var totals = computeTotals(state.cart, state.couponCode);
    if (state.cart.length === 0) {
      host.innerHTML = '<div style="margin-top:24px;border:1px solid #E5E8E3;background:#FAFBF9;border-radius:12px;padding:48px 20px;text-align:center;"><p style="font-family:Cormorant Garamond,serif;font-size:26px;margin:0;">Your bag is currently empty.</p><p style="font-size:12px;color:#5C6B63;margin:6px 0 18px;">Explore percussion massage guns, heated neck wraps, and ergonomic rest essentials.</p><a href="./index.html" class="df-btn-solid" style="display:inline-flex;padding:10px 22px;">Continue Shopping</a></div>';
      return;
    }
    var rows = state.cart.map(function (item) {
      return (
        '<div class="df-cart-page-row">' +
        '  <div style="display:flex;align-items:center;gap:12px">' +
        (item.image ? '<img src="' + item.image + '" alt="' + item.name + '">' : '') +
        '    <div><h3 style="margin:0;font-size:14px;font-weight:600">' + item.name + '</h3><p style="margin:2px 0;font-size:11px;color:#5C6B63">' + item.variant + '</p><p style="margin:0;font-size:13px;font-weight:700;color:#0B3D2E">$' + item.price.toFixed(2) + '</p></div>' +
        '  </div>' +
        '  <div class="df-qty-controls" style="justify-content:flex-end">' +
        '    <button type="button" data-qty-key="' + item.itemKey + '" data-qty-val="' + (item.quantity - 1) + '">-</button>' +
        '    <span>' + item.quantity + '</span>' +
        '    <button type="button" data-qty-key="' + item.itemKey + '" data-qty-val="' + (item.quantity + 1) + '">+</button>' +
        '    <button type="button" class="df-remove-link" data-qty-key="' + item.itemKey + '" data-qty-val="0">Remove</button>' +
        '  </div>' +
        '</div>'
      );
    }).join('');
    host.innerHTML =
      '<div class="df-cart-page-grid">' +
      '  <div>' + rows + '</div>' +
      '  <aside class="df-cart-summary">' +
      '    <h2 style="margin:0;font-family:Cormorant Garamond,serif;font-size:24px;">Order Summary</h2>' +
      '    <div style="margin-top:14px;border-top:1px solid #E2E8E3;padding-top:14px;font-size:13px;line-height:2">' +
      '      <div style="display:flex;justify-content:space-between"><span>Subtotal</span><span>$' + totals.subtotal.toFixed(2) + '</span></div>' +
      (totals.couponDiscount > 0 ? '<div style="display:flex;justify-content:space-between;color:#145A32"><span>Coupon (D4RD · 20% off)</span><span>-$' + totals.couponDiscount.toFixed(2) + '</span></div>' : '') +
      '      <div style="display:flex;justify-content:space-between"><span>Delivery</span><span>' + (totals.shipping === 0 ? 'Complimentary' : '$' + totals.shipping.toFixed(2)) + '</span></div>' +
      '      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:16px;color:#0B3D2E;border-top:1px solid #E2E8E3;margin-top:8px;padding-top:8px"><span>Total</span><span>$' + totals.total.toFixed(2) + '</span></div>' +
      '    </div>' +
      '    <button type="button" class="df-btn-solid" id="df-page-checkout-btn" style="width:100%;margin-top:16px;min-height:42px;">Proceed to Checkout &rarr;</button>' +
      '  </aside>' +
      '</div>';
    var chk = document.getElementById('df-page-checkout-btn');
    if (chk) chk.addEventListener('click', function () { openCheckout(null); });
  }

  function addToCart(productId, variant, qty) {
    var p = PRODUCTS.find(function (x) { return x.id === productId; });
    if (!p) return;
    var chosenVariant = variant || p.variants[0];
    var key = p.id + '::' + chosenVariant;
    var existing = state.cart.find(function (c) { return c.itemKey === key; });
    if (existing) {
      existing.quantity += qty || 1;
    } else {
      state.cart.push({
        itemKey: key,
        productId: p.id,
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice,
        quantity: qty || 1,
        variant: chosenVariant,
        image: p.image
      });
    }
    saveState();
    renderHeaderBadges();
    renderCartDrawer();
    renderCartPage();
    showToast(p.name + ' added to bag');
  }

  function openCheckout(directProductId) {
    var modal = document.getElementById('df-checkout-modal');
    var summaryEl = document.getElementById('df-checkout-summary');
    if (!modal || !summaryEl) return;
    modal.dataset.directProduct = directProductId || '';
    var items = directProductId
      ? [PRODUCTS.find(function (p) { return p.id === directProductId; })].filter(Boolean).map(function (p) {
          return { name: p.name, price: p.price, originalPrice: p.originalPrice, quantity: 1 };
        })
      : state.cart;
    var totals = computeTotals(items, state.couponCode);
    summaryEl.innerHTML = '<strong>Order Total: $' + totals.total.toFixed(2) + '</strong>' + (state.couponCode ? ' (Code D4RD 20% Off Applied)' : '');
    modal.hidden = false;
  }

  function openProductDetail(productId) {
    var p = PRODUCTS.find(function (x) { return x.id === productId; });
    var modal = document.getElementById('df-pdp-modal');
    var body = document.getElementById('df-pdp-body');
    if (!p || !modal || !body) return;

    var prodReviews = state.reviews.filter(function (r) { return r.productId === p.id; });
    var reviewHtml = prodReviews.length
      ? prodReviews.map(function (r) {
          var imgs = (r.photos || []).map(function (src) {
            return '<img src="' + src + '" style="width:52px;height:52px;border-radius:6px;object-fit:cover;border:1px solid #DCE5DD">';
          }).join('');
          return '<div style="border:1px solid #E5E8E3;border-radius:8px;padding:10px;margin-top:8px"><div style="font-size:11px;font-weight:600;color:#145A32">' + '★'.repeat(r.rating) + ' · ' + r.authorName + ' (Verified Buyer)</div><p style="margin:4px 0;font-size:12px;font-weight:600">' + r.title + '</p><p style="margin:0;font-size:11px;color:#5C6B63">' + r.comment + '</p>' + (imgs ? '<div style="display:flex;gap:6px;margin-top:6px">' + imgs + '</div>' : '') + '</div>';
        }).join('')
      : '<p style="font-size:12px;color:#5C6B63;margin:6px 0 0">Verified comfort score: ' + p.rating + '/5 from ' + p.reviewsCount + ' global buyers.</p>';

    body.innerHTML =
      '<div class="df-pdp-split">' +
      '  <div class="df-pdp-stage">' + mediaMarkup(p) + '</div>' +
      '  <div>' +
      '    <p class="df-eyebrow">' + p.categoryLabel + '</p>' +
      '    <h3 class="df-h3" style="margin-top:4px">' + p.name + '</h3>' +
      '    <p style="margin:8px 0;font-size:20px;font-weight:700;color:#0B3D2E">$' + p.price.toFixed(2) + ' <span style="font-size:13px;font-weight:400;color:#8A9790;text-decoration:line-through">$' + p.originalPrice.toFixed(2) + '</span></p>' +
      '    <p style="font-size:13px;line-height:1.55;color:#4C5C54">' + p.description + '</p>' +
      '    <div style="margin:12px 0"><label style="font-size:11px;font-weight:600;display:block;margin-bottom:4px">Select Option</label><select id="df-pdp-variant" class="df-field">' + p.variants.map(function (v) { return '<option>' + v + '</option>'; }).join('') + '</select></div>' +
      '    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
      '      <button type="button" class="df-btn-outline" id="df-pdp-add">Add to Cart</button>' +
      '      <button type="button" class="df-btn-solid" id="df-pdp-order">Order Now &#8599;</button>' +
      '    </div>' +
      '    <div style="margin-top:16px;padding-top:12px;border-top:1px solid #EAECE6">' +
      '      <div style="display:flex;justify-content:space-between;align-items:center"><strong style="font-size:12px">Verified Buyer Reviews</strong><button type="button" class="df-text-link" id="df-open-review-btn">Write a Review</button></div>' +
             reviewHtml +
      '    </div>' +
      '  </div>' +
      '</div>';

    modal.hidden = false;
    document.getElementById('df-pdp-add').addEventListener('click', function () {
      var v = document.getElementById('df-pdp-variant').value;
      addToCart(p.id, v, 1);
    });
    document.getElementById('df-pdp-order').addEventListener('click', function () {
      modal.hidden = true;
      openCheckout(p.id);
    });
    document.getElementById('df-open-review-btn').addEventListener('click', function () {
      modal.hidden = true;
      var rm = document.getElementById('df-review-modal');
      if (rm) { rm.dataset.productId = p.id; rm.hidden = false; }
    });
  }

  // Event Delegation
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!(t instanceof Element)) return;

    var addBtn = t.closest('[data-add]');
    if (addBtn) { addToCart(addBtn.getAttribute('data-add'), null, 1); return; }

    var ordBtn = t.closest('[data-order]');
    if (ordBtn) { openCheckout(ordBtn.getAttribute('data-order')); return; }

    var inspBtn = t.closest('[data-inspect]');
    if (inspBtn && !t.closest('[data-wish]')) { openProductDetail(inspBtn.getAttribute('data-inspect')); return; }

    var wishBtn = t.closest('[data-wish]');
    if (wishBtn) {
      var wid = wishBtn.getAttribute('data-wish');
      var idx = state.wishlist.indexOf(wid);
      if (idx === -1) state.wishlist.push(wid); else state.wishlist.splice(idx, 1);
      saveState();
      renderGrids();
      renderHeaderBadges();
      return;
    }

    var qtyBtn = t.closest('[data-qty-key]');
    if (qtyBtn) {
      var key = qtyBtn.getAttribute('data-qty-key');
      var val = Number(qtyBtn.getAttribute('data-qty-val'));
      if (val <= 0) state.cart = state.cart.filter(function (c) { return c.itemKey !== key; });
      else {
        var row = state.cart.find(function (c) { return c.itemKey === key; });
        if (row) row.quantity = val;
      }
      saveState();
      renderHeaderBadges();
      renderCartDrawer();
      renderCartPage();
      return;
    }

    var catBtn = t.closest('[data-category]');
    if (catBtn) {
      activeCategory = catBtn.getAttribute('data-category') || 'all';
      document.querySelectorAll('[data-category]').forEach(function (el) { el.classList.remove('is-active'); });
      catBtn.classList.add('is-active');
      renderGrids();
      var sec = document.getElementById('curated-collection');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    var tabBtn = t.closest('[data-tab]');
    if (tabBtn) {
      activeTab = tabBtn.getAttribute('data-tab') || 'featured';
      document.querySelectorAll('[data-tab]').forEach(function (el) { el.classList.remove('is-active'); });
      tabBtn.classList.add('is-active');
      renderGrids();
      return;
    }

    if (t.closest('[data-open-drawer]')) { document.getElementById('df-side-drawer').hidden = false; return; }
    if (t.closest('[data-close-drawer]')) { document.getElementById('df-side-drawer').hidden = true; return; }
    if (t.closest('[data-open-cart]')) { renderCartDrawer(); document.getElementById('df-cart-drawer').hidden = false; return; }
    if (t.closest('[data-close-cart]')) { document.getElementById('df-cart-drawer').hidden = true; return; }
    if (t.closest('[data-close-modal]')) { t.closest('.df-modal-backdrop').hidden = true; return; }
    if (t.closest('[data-toggle-pdf]')) {
      var box = document.getElementById('df-inline-pdf');
      if (box) { box.hidden = !box.hidden; t.closest('[data-toggle-pdf]').textContent = box.hidden ? 'Preview PDF Inside Page' : 'Hide Document Preview'; }
    }
  });

  // Initialize
  document.addEventListener('DOMContentLoaded', function () {
    renderGrids();
    renderHeaderBadges();
    renderCouponBar();
    renderCartDrawer();
    renderCartPage();

    // Promo Banner Rotation
    var promos = [
      'Comfort & Recovery Event — Extra 20% Off with Code D4RD & Complimentary Delivery Over $100',
      'Direct AliExpress Dropshipping · Protected 15–35 Day Global Transit',
      'Apply Code D4RD at Checkout for 20% Off All Massage & Sleep Essentials'
    ];
    var pIdx = 0;
    var pEl = document.getElementById('df-promo-text');
    if (pEl) {
      setInterval(function () { pIdx = (pIdx + 1) % promos.length; pEl.textContent = promos[pIdx]; }, 4500);
    }

    // Countdown Clock
    var hEl = document.getElementById('df-cd-hours');
    var mEl = document.getElementById('df-cd-mins');
    var sEl = document.getElementById('df-cd-secs');
    if (hEl && mEl && sEl) {
      var secLeft = 4 * 3600 + 38 * 60 + 22;
      setInterval(function () {
        secLeft = secLeft > 0 ? secLeft - 1 : 4 * 3600 + 38 * 60 + 22;
        hEl.textContent = String(Math.floor(secLeft / 3600)).padStart(2, '0');
        mEl.textContent = String(Math.floor((secLeft % 3600) / 60)).padStart(2, '0');
        sEl.textContent = String(secLeft % 60).padStart(2, '0');
      }, 1000);
    }

    // Search Inputs (Desktop & Mobile)
    document.querySelectorAll('[data-live-search]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var q = inp.value.trim().toLowerCase();
        var drop = inp.closest('.df-search-box').parentElement.querySelector('.df-search-dropdown');
        if (!drop) return;
        if (!q) { drop.hidden = true; return; }
        var hits = PRODUCTS.filter(function (p) {
          return (p.name + ' ' + p.categoryLabel).toLowerCase().indexOf(q) !== -1;
        }).slice(0, 5);
        if (!hits.length) {
          drop.innerHTML = '<div style="padding:12px;font-size:12px;color:#5C6B63">No matching products found.</div>';
        } else {
          drop.innerHTML = hits.map(function (h) {
            return '<button type="button" class="df-search-hit" data-inspect="' + h.id + '">' +
              (h.image ? '<img src="' + h.image + '" alt="' + h.name + '">' : '') +
              '<div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:600">' + h.name + '</div><div style="font-size:10px;color:#5C6B63">' + h.categoryLabel + '</div></div>' +
              '<strong style="font-size:12px;color:#0B3D2E">$' + h.price.toFixed(2) + '</strong></button>';
          }).join('');
        }
        drop.hidden = false;
      });
    });

    // Coupon Apply / Remove
    var cForm = document.getElementById('df-inline-coupon-form');
    if (cForm) {
      cForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var code = (document.getElementById('df-inline-coupon-input').value || '').trim().toUpperCase();
        if (code === COUPON_CODE) {
          state.couponCode = COUPON_CODE;
          saveState();
          renderCouponBar();
          renderCartDrawer();
          renderCartPage();
          showToast('Coupon D4RD applied (20% off)');
        } else {
          showToast('Invalid code — enter D4RD for 20% off');
        }
      });
    }
    var rCoupon = document.getElementById('df-remove-coupon-btn');
    if (rCoupon) {
      rCoupon.addEventListener('click', function () {
        state.couponCode = null;
        saveState();
        renderCouponBar();
        renderCartDrawer();
        renderCartPage();
        showToast('Coupon removed');
      });
    }

    // Drawer Checkout
    var dChk = document.getElementById('df-drawer-checkout-btn');
    if (dChk) dChk.addEventListener('click', function () {
      document.getElementById('df-cart-drawer').hidden = true;
      openCheckout(null);
    });

    // Checkout Submit
    var chkForm = document.getElementById('df-checkout-form');
    if (chkForm) {
      chkForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var modal = document.getElementById('df-checkout-modal');
        var directId = modal.dataset.directProduct;
        var orderId = 'DF-' + Math.floor(1000 + Math.random() * 8999);
        var orderedItems = directId
          ? [PRODUCTS.find(function (p) { return p.id === directId; })].filter(Boolean).map(function (p) {
              return { productId: p.id, name: p.name, price: p.price, quantity: 1 };
            })
          : state.cart.slice();
        state.orders.unshift({ orderId: orderId, status: 'Confirmed — Preparing AliExpress Dispatch', items: orderedItems });
        if (!directId) state.cart = [];
        saveState();
        renderHeaderBadges();
        renderCartDrawer();
        renderCartPage();
        modal.hidden = true;
        showToast('Order ' + orderId + ' confirmed!');
      });
    }

    // Verified Photo Review Submit
    var revForm = document.getElementById('df-review-form');
    var revPhotos = [];
    var revFile = document.getElementById('df-review-files');
    if (revFile) {
      revFile.addEventListener('change', function () {
        revPhotos = [];
        Array.from(revFile.files || []).slice(0, 4).forEach(function (file) {
          var reader = new FileReader();
          reader.onload = function () { revPhotos.push(String(reader.result)); };
          reader.readAsDataURL(file);
        });
      });
    }
    if (revForm) {
      revForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var rm = document.getElementById('df-review-modal');
        var pid = rm.dataset.productId || PRODUCTS[0].id;
        state.reviews.unshift({
          productId: pid,
          authorName: document.getElementById('df-rev-name').value || 'Verified Buyer',
          rating: Number(document.getElementById('df-rev-rating').value || 5),
          title: document.getElementById('df-rev-title').value || 'Great comfort relief',
          comment: document.getElementById('df-rev-comment').value || '',
          photos: revPhotos.slice()
        });
        saveState();
        rm.hidden = true;
        revForm.reset();
        revPhotos = [];
        showToast('Verified review published!');
      });
    }

    // Newsletter Submit
    var nForm = document.getElementById('df-newsletter-form');
    if (nForm) {
      nForm.addEventListener('submit', function (e) {
        e.preventDefault();
        state.newsletterEmail = nForm.querySelector('input[type="email"]').value;
        saveState();
        showToast('Welcome to The DFORD Journal!');
        nForm.reset();
      });
    }
  });
})();
