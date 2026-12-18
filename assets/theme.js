(function () {
  var cfg = window.DFORD_SETTINGS || { couponCode: 'D4RD', couponPercent: 20 };

  function showToast(msg) {
    var toast = document.getElementById('df-toast');
    var text = document.getElementById('df-toast-text');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.hidden = false;
    clearTimeout(window.__dfToastTimer);
    window.__dfToastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  // Rotating announcement bar
  var promoEl = document.getElementById('df-promo-text');
  var promos = window.DFORD_PROMOS || [];
  if (promoEl && promos.length > 1) {
    var promoIdx = 0;
    setInterval(function () {
      promoIdx = (promoIdx + 1) % promos.length;
      promoEl.textContent = promos[promoIdx];
    }, 4500);
  }

  // Countdown timer
  var hEl = document.getElementById('df-cd-hours');
  var mEl = document.getElementById('df-cd-mins');
  var sEl = document.getElementById('df-cd-secs');
  if (hEl && mEl && sEl) {
    var totalSeconds = 4 * 3600 + 38 * 60 + 22;
    setInterval(function () {
      totalSeconds = totalSeconds > 0 ? totalSeconds - 1 : 4 * 3600 + 38 * 60 + 22;
      var h = Math.floor(totalSeconds / 3600);
      var m = Math.floor((totalSeconds % 3600) / 60);
      var s = totalSeconds % 60;
      hEl.textContent = String(h).padStart(2, '0');
      mEl.textContent = String(m).padStart(2, '0');
      sEl.textContent = String(s).padStart(2, '0');
    }, 1000);
  }

  // Drawers
  var sideDrawer = document.getElementById('df-side-drawer');
  var cartDrawer = document.getElementById('df-cart-drawer');

  document.querySelectorAll('[data-open-drawer]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (sideDrawer) sideDrawer.hidden = false;
    });
  });
  document.querySelectorAll('[data-close-drawer]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (sideDrawer) sideDrawer.hidden = true;
    });
  });
  document.querySelectorAll('[data-open-cart]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (cartDrawer) cartDrawer.hidden = false;
    });
  });
  document.querySelectorAll('[data-close-cart]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (cartDrawer) cartDrawer.hidden = true;
    });
  });

  // Curated collection tabs & category filter
  document.querySelectorAll('[data-tab-filter]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('[data-tab-filter]').forEach(function (t) {
        t.classList.remove('is-active');
      });
      tab.classList.add('is-active');
      var filter = tab.getAttribute('data-tab-filter');
      document.querySelectorAll('#df-curated-grid .df-card').forEach(function (card) {
        var tags = (card.getAttribute('data-collection-tags') || 'all').split(' ');
        card.style.display = filter === 'all' || tags.indexOf(filter) !== -1 ? 'flex' : 'none';
      });
    });
  });

  // Inline PDF viewer toggle on policy pages
  document.querySelectorAll('[data-toggle-pdf]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = document.getElementById('df-inline-pdf');
      if (!box) return;
      box.hidden = !box.hidden;
      btn.textContent = box.hidden ? 'Preview PDF Inside Page' : 'Hide Document Preview';
    });
  });

  // Shopify AJAX Add to Cart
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
          if (badge && typeof cart.item_count === 'number') {
            badge.textContent = String(cart.item_count);
          }
          if (cartDrawer) cartDrawer.hidden = false;
        })
        .catch(function () {
          showToast('Unable to update cart');
        });
    });
  });

  // Demo card fallback add feedback when no Shopify products exist yet
  document.querySelectorAll('[data-demo-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var title = btn.getAttribute('data-demo-add') || 'Product';
      showToast(title + ' — assign a Shopify collection in Theme Editor to enable live checkout');
    });
  });

  // Coupon activation (D4RD)
  function handleCoupon(codeValue, noteEl) {
    var code = String(codeValue || '').trim().toUpperCase();
    var target = String(cfg.couponCode || 'D4RD').toUpperCase();
    if (code === target) {
      try { sessionStorage.setItem('dford_coupon', target); } catch (e) {}
      var checkoutLink = document.getElementById('df-checkout-link');
      if (checkoutLink) checkoutLink.setAttribute('href', '/checkout?discount=' + encodeURIComponent(target));
      if (noteEl) noteEl.textContent = 'Coupon ' + target + ' (' + cfg.couponPercent + '% off) will apply at checkout.';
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
})();
