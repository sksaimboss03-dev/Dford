(function () {
  var cfg = window.DFORD_SETTINGS || { couponCode: 'D4RD', couponPercent: 20, freeShippingThreshold: 100, assets: {} };
  var ASSET = cfg.assets || {};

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
      image: ASSET['product-massage-gun.jpg'] || '',
      variants: ['Deep Forest · 6 Heads', 'Moss Slate · 6 Heads', 'Obsidian Bark · 6 Heads'],
      description: 'Whisper-quiet brushless torque motor delivers deep myofascial release across 6 calibrated speeds with 4 ergonomic interchangeable heads for shoulders, legs, and lower back.',
      materials: 'Anodized matte aluminum shell, silicone grip, high-density EVA attachments',
      deliveryNote: 'Ships from vetted AliExpress partner warehouse in fitted travel case (15–35 business days)'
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
      image: ASSET['product-neck-massager.jpg'] || '',
      variants: ['Olive Linen', 'Sage Slate'],
      description: 'Cordless 4D kneading nodes mimic a therapist’s thumb pressure along the cervical spine and trapezius with gentle 42°C soothing warmth and hands-free straps.',
      materials: 'Breathable woven olive linen, soft vegan leather handles, 3D massage rollers',
      deliveryNote: 'Includes USB-C fast charging cable and washable collar cover (15–35 business days)'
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
      image: ASSET['product-eye-massager.jpg'] || '',
      variants: ['Moss Sage · 180° Fold', 'Warm Stone · 180° Fold'],
      description: 'Gentle pneumatic temple compression paired with steady warm compress eases screen strain, sinus tension, and evening restlessness in a calming 15-minute cycle.',
      materials: 'Matte moss polycarbonate, protein-leather eye cushion, champagne alloy hinge',
      deliveryNote: 'Foldable travel pouch included; USB-C rechargeable battery (15–35 business days)'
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
      image: ASSET['product-foot-massager.jpg'] || '',
      variants: ['Oatmeal Linen / Forest Dial', 'Soft Sage / Charcoal'],
      description: 'Full-wrap rhythmic air compression and deep plantar rolling nodes melt away daily standing fatigue with adjustable heat and removable washable inner sleeves.',
      materials: 'Oatmeal acoustic weave fabric, anodized forest-green dial, organic cotton lining',
      deliveryNote: 'Dual-voltage plug adapter included; protected 15–35 business day transit'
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
      image: ASSET['product-ergonomic-pillow.jpg'] || '',
      variants: ['Bamboo Oat + Forest Wrap', 'Pillow Only · Standard'],
      description: 'Dual-height slow-rebound memory foam cradles healthy cervical posture for back and side sleepers, paired with a breathable merino comfort wrap for calm rest.',
      materials: 'CertiPUR-grade slow-rebound memory foam, organic bamboo-knit zip cover',
      deliveryNote: 'Vacuum-sealed eco sleeve expands to full loft within hours (15–35 business days)'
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
      image: null,
      illustration: 'scalp',
      variants: ['Deep Forest · IPX7 Waterproof', 'Alabaster · IPX7 Waterproof'],
      description: 'Seventy-six soft medical-grade silicone nodes gently knead the scalp wet or dry to release tension headaches, boost circulation, and prepare the body for sleep.',
      materials: 'IPX7 waterproof matte shell, food-grade silicone kneading tips, magnetic dock',
      deliveryNote: 'Includes countertop charging cradle and 4 replacement silicone heads (15–35 business days)'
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
      image: null,
      illustration: 'lumbar',
      variants: ['Sage Knit · M/L', 'Sage Knit · XL'],
      description: 'Slim under-clothing lumbar wrap warms to soothing 45°C–55°C graphene heat in five seconds alongside three quiet pulse vibration modes for desk or travel comfort.',
      materials: 'Breathable stretch neoprene, far-infrared graphene heating film, USB power bank slot',
      deliveryNote: 'Includes extension strap and braided power cable (15–35 business days)'
    }
  ];

  var STORE_KEY = 'dford_shopify_bag_v2';
  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        return {
          bag: Array.isArray(s.bag) ? s.bag : [],
          coupon: s.coupon || null,
          orders: Array.isArray(s.orders) ? s.orders : [],
          reviews: Array.isArray(s.reviews) ? s.reviews : [],
          wishlist: Array.isArray(s.wishlist) ? s.wishlist : []
        };
      }
    } catch (e) {}
    return { bag: [], coupon: null, orders: [], reviews: [], wishlist: [] };
  }
  var state = loadState();
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function svgVisual(kind) {
    if (kind === 'scalp') {
      return '<svg viewBox="0 0 240 180" width="100%" height="100%"><rect width="240" height="180" fill="#F5F3ED"/><circle cx="120" cy="86" r="46" fill="#0B3D2E"/><circle cx="102" cy="116" r="10" fill="#8BC39E"/><circle cx="138" cy="116" r="10" fill="#8BC39E"/><rect x="92" y="138" width="56" height="10" rx="5" fill="#145A32"/></svg>';
    }
    return '<svg viewBox="0 0 240 180" width="100%" height="100%"><rect width="240" height="180" fill="#F5F3ED"/><rect x="34" y="64" width="172" height="52" rx="22" fill="#0B3D2E"/><rect x="86" y="72" width="68" height="36" rx="14" fill="#239B56"/><circle cx="120" cy="90" r="9" fill="#F1EFE9"/></svg>';
  }

  function mediaMarkup(p) {
    return p.image ? '<img src="' + p.image + '" alt="' + p.name.replace(/"/g, '') + '">' : svgVisual(p.illustration);
  }

  function findProd(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return PRODUCTS[0];
  }

  function money(n) { return '$' + Number(n || 0).toFixed(2); }

  function calcTotals(items) {
    var list = items || state.bag;
    var count = 0, subtotal = 0;
    for (var i = 0; i < list.length; i++) {
      count += list[i].qty;
      subtotal += list[i].price * list[i].qty;
    }
    var target = String(cfg.couponCode || 'D4RD').toUpperCase();
    var pct = Number(cfg.couponPercent || 20) / 100;
    var discount = state.coupon === target ? Math.round(subtotal * pct * 100) / 100 : 0;
    var after = Math.max(0, subtotal - discount);
    var ship = subtotal === 0 || after >= Number(cfg.freeShippingThreshold || 100) ? 0 : 12;
    return { count: count, subtotal: subtotal, discount: discount, shipping: ship, total: after + ship };
  }

  function showToast(msg) {
    var toast = document.getElementById('df-toast');
    var text = document.getElementById('df-toast-text');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.hidden = false;
    clearTimeout(window.__dfToastTimer);
    window.__dfToastTimer = setTimeout(function () { toast.hidden = true; }, 3200);
  }

  function closeAllModals() {
    ['df-pdp-modal', 'df-checkout-modal', 'df-account-modal'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.hidden = true;
    });
  }

  // Announcement bar rotation
  var promoEl = document.getElementById('df-promo-text');
  var promos = window.DFORD_PROMOS || [];
  if (promoEl && promos.length > 1) {
    var promoIdx = 0;
    setInterval(function () {
      promoIdx = (promoIdx + 1) % promos.length;
      promoEl.textContent = promos[promoIdx];
    }, 4500);
  }

  // Flash countdown
  var hEl = document.getElementById('df-cd-hours');
  var mEl = document.getElementById('df-cd-mins');
  var sEl = document.getElementById('df-cd-secs');
  if (hEl && mEl && sEl) {
    var totalSeconds = 4 * 3600 + 38 * 60 + 22;
    setInterval(function () {
      totalSeconds = totalSeconds > 0 ? totalSeconds - 1 : 4 * 3600 + 38 * 60 + 22;
      hEl.textContent = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
      mEl.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      sEl.textContent = String(totalSeconds % 60).padStart(2, '0');
    }, 1000);
  }

  // Drawers
  var sideDrawer = document.getElementById('df-side-drawer');
  var cartDrawer = document.getElementById('df-cart-drawer');

  function syncBagUI() {
    var t = calcTotals();
    var countBadge = document.getElementById('df-header-cart-count');
    var drawerCount = document.getElementById('df-cart-drawer-count');
    var subtotalEl = document.getElementById('df-cart-drawer-subtotal');
    var itemsEl = document.getElementById('df-cart-drawer-items');

    // Only manage DOM bag when user uses built-in DFORD catalog items (or if Shopify cart was empty)
    if (state.bag.length > 0 && itemsEl) {
      if (countBadge) countBadge.textContent = String(t.count);
      if (drawerCount) drawerCount.textContent = String(t.count);
      if (subtotalEl) subtotalEl.innerHTML = money(t.total) + (t.discount > 0 ? ' <small style="color:#145A32;">(' + state.coupon + ' -' + money(t.discount) + ')</small>' : '');
      itemsEl.innerHTML = state.bag.map(function (item) {
        var p = findProd(item.id);
        var thumb = p.image ? '<img src="' + p.image + '" alt="' + item.name + '">' : '<div class="df-cart-thumb-svg">' + svgVisual(p.illustration) + '</div>';
        return '<div class="df-cart-row">' + thumb +
          '<div class="df-cart-row-info">' +
            '<p class="df-cart-row-title">' + item.name + '</p>' +
            '<p class="df-cart-row-variant">' + item.variant + '</p>' +
            '<p class="df-cart-row-price">' + money(item.price * item.qty) + '</p>' +
            '<div class="df-qty-controls">' +
              '<button type="button" data-bag-qty="' + item.key + '" data-delta="-1">-</button>' +
              '<span>' + item.qty + '</span>' +
              '<button type="button" data-bag-qty="' + item.key + '" data-delta="1">+</button>' +
              '<button type="button" class="df-remove-link" data-bag-remove="' + item.key + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    } else if (itemsEl && state.bag.length === 0 && !cfg.hasShopifyCart) {
      if (countBadge) countBadge.textContent = '0';
      if (drawerCount) drawerCount.textContent = '0';
      if (subtotalEl) subtotalEl.textContent = '$0.00';
      itemsEl.innerHTML = '<div class="df-cart-empty"><p class="df-cart-empty-title">Your bag is empty</p><p class="df-cart-empty-sub">Add percussion massage guns, heated neck massagers, or sleep comfort essentials.</p><a href="#curated-collection" class="df-btn-solid" data-close-cart>Explore Collection</a></div>';
    }
  }

  function addBagItem(prodId, variantName, openDrawerAfter) {
    var p = findProd(prodId);
    var v = variantName || p.variants[0];
    var key = p.id + '::' + v;
    var existing = null;
    for (var i = 0; i < state.bag.length; i++) {
      if (state.bag[i].key === key) { existing = state.bag[i]; break; }
    }
    if (existing) { existing.qty += 1; }
    else { state.bag.push({ key: key, id: p.id, name: p.name, variant: v, price: p.price, qty: 1 }); }
    saveState();
    syncBagUI();
    showToast(p.name + ' added to bag');
    if (openDrawerAfter && cartDrawer) cartDrawer.hidden = false;
  }

  function openProductModal(prodId) {
    var p = findProd(prodId);
    var modal = document.getElementById('df-pdp-modal');
    var body = document.getElementById('df-pdp-modal-body');
    if (!modal || !body) return;

    var prodReviews = state.reviews.filter(function (r) { return r.productId === p.id; });
    var inWishlist = state.wishlist.indexOf(p.id) !== -1;
    var variantOpts = p.variants.map(function (v) { return '<option value="' + v + '">' + v + '</option>'; }).join('');
    var reviewHtml = prodReviews.length
      ? prodReviews.map(function (r) {
          var imgs = (r.photos || []).map(function (src) { return '<img src="' + src + '" alt="Customer review photo">'; }).join('');
          return '<div class="df-review-card"><strong>' + r.title + '</strong> &middot; ' + r.rating + '&#9733;<br><small style="color:#5C6B63;">' + r.author + ' &middot; Verified Order ' + r.orderId + '</small><p style="margin:6px 0 0;font-size:12px;">' + r.comment + '</p>' + (imgs ? '<div class="df-review-photos">' + imgs + '</div>' : '') + '</div>';
        }).join('')
      : '<p style="font-size:12px;color:#5C6B63;">Rated ' + p.rating + '/5 across ' + p.reviewsCount + ' verified customers. Submit your review after ordering.</p>';

    body.innerHTML =
      '<div class="df-pdp-grid">' +
        '<div class="df-pdp-media">' + mediaMarkup(p) + '</div>' +
        '<div>' +
          '<p class="df-eyebrow">' + p.categoryLabel + '</p>' +
          '<h2 class="df-h2" style="margin-top:4px;">' + p.name + '</h2>' +
          '<div class="df-card-price-row"><span class="df-card-price">' + money(p.price) + '</span><span class="df-card-compare">' + money(p.originalPrice) + '</span></div>' +
          '<div class="df-card-coupon">Use code <strong>' + (cfg.couponCode || 'D4RD') + '</strong> for ' + (cfg.couponPercent || 20) + '% off</div>' +
          '<p class="df-pdp-desc">' + p.description + '</p>' +
          '<p style="font-size:12px;color:#5C6B63;"><strong>Materials:</strong> ' + p.materials + '</p>' +
          '<label for="df-modal-variant" style="font-size:12px;font-weight:600;display:block;margin-top:10px;">Edition / Option</label>' +
          '<select id="df-modal-variant" class="df-select">' + variantOpts + '</select>' +
          '<div class="df-card-actions" style="grid-template-columns:1fr 1fr auto;">' +
            '<button type="button" id="df-modal-add" class="df-btn-outline">Add to Bag</button>' +
            '<button type="button" id="df-modal-buy" class="df-btn-solid">Order Now &rarr;</button>' +
            '<button type="button" id="df-modal-wish" class="df-btn-outline" title="Save to Wishlist">' + (inWishlist ? '&#9829;' : '&#9825;') + '</button>' +
          '</div>' +
          '<p class="df-pdp-ship-note">' + p.deliveryNote + '</p>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:20px;border-top:1px solid #EAECE6;padding-top:16px;">' +
        '<h3 style="margin:0 0 8px;font-size:15px;">Customer Reviews &amp; Verified Photos</h3>' +
        reviewHtml +
        '<form id="df-review-form" class="df-form-grid" style="margin-top:14px;border-top:1px dashed #DCE3DD;padding-top:12px;">' +
          '<input type="text" id="df-rev-order" class="df-field" placeholder="Order ID (e.g. DF-4821)" required>' +
          '<input type="text" id="df-rev-author" class="df-field" placeholder="Your Name" required>' +
          '<input type="text" id="df-rev-title" class="df-field" placeholder="Review headline" required>' +
          '<select id="df-rev-rating" class="df-field"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option></select>' +
          '<textarea id="df-rev-comment" class="df-field df-span-2" rows="2" placeholder="Share your experience..." required></textarea>' +
          '<label class="df-span-2" style="font-size:11px;color:#5C6B63;">Attach photos (optional): <input type="file" id="df-rev-photos" accept="image/*" multiple></label>' +
          '<button type="submit" class="df-btn-solid df-span-2">Submit Verified Review</button>' +
        '</form>' +
      '</div>';

    modal.hidden = false;

    document.getElementById('df-modal-add').addEventListener('click', function () {
      var sel = document.getElementById('df-modal-variant');
      closeAllModals();
      addBagItem(p.id, sel ? sel.value : p.variants[0], true);
    });
    document.getElementById('df-modal-buy').addEventListener('click', function () {
      var sel = document.getElementById('df-modal-variant');
      closeAllModals();
      openCheckoutModal({ id: p.id, name: p.name, variant: sel ? sel.value : p.variants[0], price: p.price, qty: 1 });
    });
    document.getElementById('df-modal-wish').addEventListener('click', function () {
      var idx = state.wishlist.indexOf(p.id);
      if (idx === -1) { state.wishlist.push(p.id); showToast('Saved to wishlist'); }
      else { state.wishlist.splice(idx, 1); showToast('Removed from wishlist'); }
      saveState();
      openProductModal(p.id);
    });
    document.getElementById('df-review-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var oid = document.getElementById('df-rev-order').value.trim().toUpperCase();
      var validOrder = state.orders.some(function (o) { return o.orderId === oid; });
      if (!validOrder) { showToast('Place an order first to submit a verified review'); return; }
      var files = Array.prototype.slice.call(document.getElementById('df-rev-photos').files || [], 0, 3);
      Promise.all(files.map(function (f) {
        return new Promise(function (res) {
          var fr = new FileReader();
          fr.onload = function () { res(fr.result); };
          fr.onerror = function () { res(''); };
          fr.readAsDataURL(f);
        });
      })).then(function (imgs) {
        state.reviews.unshift({
          productId: p.id,
          orderId: oid,
          author: document.getElementById('df-rev-author').value.trim(),
          title: document.getElementById('df-rev-title').value.trim(),
          rating: Number(document.getElementById('df-rev-rating').value || 5),
          comment: document.getElementById('df-rev-comment').value.trim(),
          photos: imgs.filter(Boolean)
        });
        saveState();
        showToast('Verified review published');
        openProductModal(p.id);
      });
    });
  }

  function openCheckoutModal(directItem) {
    var items = directItem ? [directItem] : state.bag;
    if (!items || items.length === 0) { showToast('Your bag is empty'); return; }
    var t = calcTotals(items);
    var modal = document.getElementById('df-checkout-modal');
    var body = document.getElementById('df-checkout-modal-body');
    if (!modal || !body) return;

    body.innerHTML =
      '<p class="df-eyebrow">DFORD Express Checkout</p>' +
      '<h2 class="df-h2">Complete Your Order</h2>' +
      '<div style="background:#FAFBF9;border:1px solid #E5E8E3;border-radius:10px;padding:12px;margin-top:10px;font-size:13px;">' +
        items.map(function (it) { return '<div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>' + it.qty + 'x ' + it.name + ' (' + it.variant + ')</span><strong>' + money(it.price * it.qty) + '</strong></div>'; }).join('') +
        (t.discount > 0 ? '<div style="display:flex;justify-content:space-between;color:#145A32;"><span>Coupon ' + state.coupon + '</span><strong>-' + money(t.discount) + '</strong></div>' : '') +
        '<div style="display:flex;justify-content:space-between;border-top:1px solid #DCE3DD;margin-top:6px;padding-top:6px;font-size:15px;"><span>Total (' + (t.shipping === 0 ? 'Free Shipping' : '$12 Shipping') + ')</span><strong>' + money(t.total) + '</strong></div>' +
      '</div>' +
      '<form id="df-express-checkout-form" class="df-form-grid">' +
        '<input id="co-name" class="df-field" placeholder="Full Name" required>' +
        '<input id="co-email" type="email" class="df-field" placeholder="Email Address" required>' +
        '<input id="co-phone" class="df-field" placeholder="Phone Number" required>' +
        '<select id="co-pay" class="df-field"><option value="Card">Credit / Debit Card</option><option value="COD">Cash on Delivery</option><option value="Wallet">Digital Wallet</option></select>' +
        '<input id="co-addr" class="df-field df-span-2" placeholder="Street Shipping Address" required>' +
        '<input id="co-city" class="df-field" placeholder="City" required>' +
        '<input id="co-zip" class="df-field" placeholder="Postal Code" required>' +
        '<button type="submit" class="df-btn-solid df-span-2" style="min-height:44px;">Confirm Order &mdash; ' + money(t.total) + '</button>' +
      '</form>';

    modal.hidden = false;

    document.getElementById('df-express-checkout-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var orderId = 'DF-' + Math.floor(1000 + Math.random() * 8999);
      state.orders.unshift({
        orderId: orderId,
        customer: document.getElementById('co-name').value.trim(),
        email: document.getElementById('co-email').value.trim(),
        payment: document.getElementById('co-pay').value,
        items: items.slice(),
        total: t.total,
        createdAt: new Date().toLocaleDateString()
      });
      if (!directItem) state.bag = [];
      saveState();
      syncBagUI();
      body.innerHTML =
        '<div style="text-align:center;padding:16px 8px;">' +
          '<p class="df-eyebrow">Order Confirmed</p>' +
          '<h2 class="df-h2">Thank You!</h2>' +
          '<p style="font-size:14px;">Order ID: <strong>' + orderId + '</strong></p>' +
          '<p style="font-size:12px;color:#5C6B63;">Standard AliExpress global delivery takes 15–35 business days. Use your Order ID in Account Tracker anytime or to post a verified photo review.</p>' +
          '<button type="button" class="df-btn-solid" style="margin-top:12px;" data-close-modals>Continue Shopping</button>' +
        '</div>';
    });
  }

  function openAccountModal() {
    var modal = document.getElementById('df-account-modal');
    var body = document.getElementById('df-account-modal-body');
    if (!modal || !body) return;

    var ordersHtml = state.orders.length
      ? state.orders.map(function (o) {
          return '<div class="df-review-card"><strong>' + o.orderId + '</strong> &middot; ' + money(o.total) + ' (' + o.payment + ')<br><small style="color:#5C6B63;">Confirmed ' + o.createdAt + ' &middot; 15–35 business days supplier transit</small></div>';
        }).join('')
      : '<p style="font-size:12px;color:#5C6B63;">No orders placed yet. Place an order to receive a live DF-xxxx tracking ID.</p>';

    var wishHtml = state.wishlist.length
      ? state.wishlist.map(function (id) {
          var p = findProd(id);
          return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #EAECE6;"><span>' + p.name + '</span><button type="button" class="df-btn-outline" data-open-pdp="' + p.id + '">View</button></div>';
        }).join('')
      : '<p style="font-size:12px;color:#5C6B63;">Wishlist is currently empty.</p>';

    body.innerHTML =
      '<p class="df-eyebrow">DFORD Account</p>' +
      '<h2 class="df-h2">Orders &amp; Wishlist</h2>' +
      '<form id="df-track-form" class="df-coupon-form" style="margin-top:12px;">' +
        '<input id="df-track-input" placeholder="Track Order ID (e.g. DF-4821)">' +
        '<button type="submit" class="df-btn-solid">Track</button>' +
      '</form>' +
      '<div id="df-track-result" style="font-size:12px;margin-top:8px;color:#145A32;"></div>' +
      '<h3 style="margin:18px 0 6px;font-size:14px;">Order History</h3>' + ordersHtml +
      '<h3 style="margin:18px 0 6px;font-size:14px;">Saved Wishlist</h3>' + wishHtml;

    modal.hidden = false;

    document.getElementById('df-track-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = document.getElementById('df-track-input').value.trim().toUpperCase();
      var found = null;
      for (var i = 0; i < state.orders.length; i++) {
        if (state.orders[i].orderId === q) { found = state.orders[i]; break; }
      }
      var res = document.getElementById('df-track-result');
      res.textContent = found
        ? 'Order ' + found.orderId + ' confirmed — In AliExpress supplier dispatch queue (Est. 15–35 business days).'
        : 'No matching order found for "' + q + '".';
    });
  }

  // Global Event Delegation
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    if (t.closest('[data-open-drawer]')) { if (sideDrawer) sideDrawer.hidden = false; return; }
    if (t.closest('[data-close-drawer]')) { if (sideDrawer) sideDrawer.hidden = true; return; }
    if (t.closest('[data-open-cart]')) { syncBagUI(); if (cartDrawer) cartDrawer.hidden = false; return; }
    if (t.closest('[data-close-cart]')) { if (cartDrawer) cartDrawer.hidden = true; return; }
    if (t.closest('[data-close-modals]')) { closeAllModals(); return; }
    if (t.closest('[data-open-account]')) { openAccountModal(); return; }

    var pdpBtn = t.closest('[data-open-pdp]');
    if (pdpBtn) { closeAllModals(); openProductModal(pdpBtn.getAttribute('data-open-pdp')); return; }

    var dfAdd = t.closest('[data-df-add]');
    if (dfAdd) { addBagItem(dfAdd.getAttribute('data-df-add'), null, true); return; }

    var dfBuy = t.closest('[data-df-buy]');
    if (dfBuy) {
      var p = findProd(dfBuy.getAttribute('data-df-buy'));
      openCheckoutModal({ id: p.id, name: p.name, variant: p.variants[0], price: p.price, qty: 1 });
      return;
    }

    var bagQty = t.closest('[data-bag-qty]');
    if (bagQty) {
      var k = bagQty.getAttribute('data-bag-qty');
      var d = Number(bagQty.getAttribute('data-delta'));
      state.bag = state.bag.map(function (it) { return it.key === k ? Object.assign({}, it, { qty: it.qty + d }) : it; }).filter(function (it) { return it.qty > 0; });
      saveState(); syncBagUI(); return;
    }

    var bagRem = t.closest('[data-bag-remove]');
    if (bagRem) {
      var rk = bagRem.getAttribute('data-bag-remove');
      state.bag = state.bag.filter(function (it) { return it.key !== rk; });
      saveState(); syncBagUI(); return;
    }

    var catLink = t.closest('[data-filter-category]');
    if (catLink) {
      var cat = catLink.getAttribute('data-filter-category');
      document.querySelectorAll('#df-curated-grid .df-card').forEach(function (card) {
        var c = card.getAttribute('data-category');
        card.style.display = !cat || cat === 'all' || c === cat ? 'flex' : 'none';
      });
    }
  });

  // Curated collection tabs
  document.querySelectorAll('[data-tab-filter]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('[data-tab-filter]').forEach(function (x) { x.classList.remove('is-active'); });
      tab.classList.add('is-active');
      var filter = tab.getAttribute('data-tab-filter');
      document.querySelectorAll('#df-curated-grid .df-card').forEach(function (card) {
        var tags = (card.getAttribute('data-collection-tags') || 'all').split(' ');
        card.style.display = filter === 'all' || tags.indexOf(filter) !== -1 ? 'flex' : 'none';
      });
    });
  });

  // Live header search dropdown + /search page client filtering
  var searchDropdown = document.getElementById('df-search-results');
  document.querySelectorAll('[data-live-search-input]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      if (!searchDropdown) return;
      var q = inp.value.trim().toLowerCase();
      if (!q) { searchDropdown.hidden = true; return; }
      var matches = PRODUCTS.filter(function (p) {
        return p.name.toLowerCase().indexOf(q) !== -1 || p.categoryLabel.toLowerCase().indexOf(q) !== -1;
      });
      searchDropdown.innerHTML = matches.length
        ? matches.map(function (p) {
            return '<button type="button" class="df-search-hit" data-open-pdp="' + p.id + '">' + mediaMarkup(p) +
              '<div><div class="df-search-hit-title">' + p.name + '</div><div class="df-search-hit-meta">' + p.categoryLabel + ' &middot; ' + money(p.price) + '</div></div></button>';
          }).join('')
        : '<div style="padding:12px;font-size:12px;color:#5C6B63;">No matching comfort products for "' + q + '"</div>';
      searchDropdown.hidden = false;
    });
  });

  // Native Shopify AJAX Add to Cart when real products are present
  document.querySelectorAll('[data-add-to-cart]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var variantId = btn.getAttribute('data-add-to-cart');
      var title = btn.getAttribute('data-product-title') || 'Item';
      if (!variantId) return;
      fetch((cfg.cartAddUrl || '/cart/add') + '.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: Number(variantId), quantity: 1 })
      })
        .then(function (r) { return r.json(); })
        .then(function () {
          showToast(title + ' added to bag');
          return fetch((cfg.cartUrl || '/cart') + '.js').then(function (r) { return r.json(); });
        })
        .then(function (cart) {
          var badge = document.getElementById('df-header-cart-count');
          if (badge && typeof cart.item_count === 'number') badge.textContent = String(cart.item_count);
          if (cartDrawer) cartDrawer.hidden = false;
        })
        .catch(function () { showToast('Unable to update Shopify cart'); });
    });
  });

  // Cart drawer checkout override for built-in catalog bag
  var checkoutLink = document.getElementById('df-checkout-link');
  if (checkoutLink) {
    checkoutLink.addEventListener('click', function (e) {
      if (state.bag.length > 0 && !cfg.hasShopifyCart) {
        e.preventDefault();
        if (cartDrawer) cartDrawer.hidden = true;
        openCheckoutModal(null);
      }
    });
  }

  // Coupon handling (D4RD)
  function handleCoupon(codeValue, noteEl) {
    var code = String(codeValue || '').trim().toUpperCase();
    var target = String(cfg.couponCode || 'D4RD').toUpperCase();
    if (code === target) {
      state.coupon = target;
      saveState();
      syncBagUI();
      if (checkoutLink) checkoutLink.setAttribute('href', '/checkout?discount=' + encodeURIComponent(target));
      if (noteEl) noteEl.textContent = 'Coupon ' + target + ' (' + cfg.couponPercent + '% off) activated.';
      showToast('Coupon ' + target + ' applied (' + cfg.couponPercent + '% off)');
    } else {
      if (noteEl) noteEl.textContent = 'Invalid code. Try ' + target + '.';
      showToast('Invalid code — use ' + target);
    }
  }

  var drawerCouponForm = document.getElementById('df-drawer-coupon-form');
  if (drawerCouponForm) {
    drawerCouponForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('df-drawer-coupon-input');
      var note = document.getElementById('df-drawer-coupon-note');
      handleCoupon(input ? input.value : '', note);
    });
  }
  var inlineCouponForm = document.getElementById('df-inline-coupon-form');
  if (inlineCouponForm) {
    inlineCouponForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('df-inline-coupon-input');
      handleCoupon(input ? input.value : '', null);
    });
  }

  // Inline PDF viewer toggle
  document.querySelectorAll('[data-toggle-pdf]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = document.getElementById('df-inline-pdf');
      if (!box) return;
      box.hidden = !box.hidden;
      btn.textContent = box.hidden ? 'Preview PDF Inside Page' : 'Hide Document Preview';
    });
  });

  // Render full /cart page bag if opened before native Shopify products exist
  var dynamicCart = document.getElementById('df-cart-page-dynamic');
  if (dynamicCart && state.bag.length > 0) {
    var ct = calcTotals();
    dynamicCart.innerHTML =
      '<div class="df-cart-page-grid"><div class="df-cart-page-items">' +
      state.bag.map(function (it) {
        var p = findProd(it.id);
        return '<div class="df-cart-page-row">' + mediaMarkup(p) + '<div class="df-cart-page-meta"><h3>' + it.name + '</h3><p>' + it.variant + '</p><p class="df-card-price">' + money(it.price * it.qty) + ' (' + it.qty + 'x)</p></div></div>';
      }).join('') +
      '</div><aside class="df-cart-summary"><h2>Order Summary</h2><div class="df-cart-subtotal-row"><span>Total</span><strong>' + money(ct.total) + '</strong></div><button type="button" id="df-page-checkout-btn" class="df-btn-solid" style="width:100%;">Proceed to Checkout</button></aside></div>';
    var pageBtn = document.getElementById('df-page-checkout-btn');
    if (pageBtn) pageBtn.addEventListener('click', function () { openCheckoutModal(null); });
  }

  syncBagUI();
})();
