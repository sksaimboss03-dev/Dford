document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.dford-php-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  document.querySelectorAll('[data-add-cart]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const productId = btn.getAttribute('data-add-cart');
      const res = await fetch('api/cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'add', productId, quantity: 1 }),
      });
      const data = await res.json();
      const badge = document.getElementById('header-cart-count');
      if (badge && data.totals) badge.textContent = data.totals.itemCount;
    });
  });

  document.querySelectorAll('[data-qty-update]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await fetch('api/cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update',
          itemKey: btn.getAttribute('data-qty-update'),
          quantity: Number(btn.getAttribute('data-qty')),
        }),
      });
      window.location.reload();
    });
  });

  document.querySelectorAll('[data-remove-item]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await fetch('api/cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'remove',
          itemKey: btn.getAttribute('data-remove-item'),
        }),
      });
      window.location.reload();
    });
  });

  const clearBtn = document.querySelector('[data-clear-cart]');
  if (clearBtn) {
    clearBtn.addEventListener('click', async () => {
      await fetch('api/cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'clear' }),
      });
      window.location.reload();
    });
  }

  document.querySelectorAll('[data-coupon-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = form.querySelector('input[name="code"]');
      const code = input ? input.value.trim() : '';
      if (!code) return;
      const res = await fetch('api/cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'apply_coupon', code }),
      });
      if (res.ok) {
        window.location.reload();
      }
    });
  });

  document.querySelectorAll('[data-remove-coupon]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await fetch('api/cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'remove_coupon' }),
      });
      window.location.reload();
    });
  });

  const expressModal = document.getElementById('php-express-modal');
  const expressTitle = document.getElementById('express-product-title');
  const expressId = document.getElementById('express-product-id');
  const expressClose = document.getElementById('express-modal-close');
  const expressForm = document.getElementById('php-express-form');
  const expressFeedback = document.getElementById('express-order-feedback');

  document.querySelectorAll('[data-order-now]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!expressModal || !expressTitle || !expressId) return;
      expressId.value = btn.getAttribute('data-order-now') || '';
      expressTitle.textContent = `${btn.getAttribute('data-order-name') || ''} · $${btn.getAttribute('data-order-price') || ''}`;
      if (expressFeedback) expressFeedback.classList.add('hidden');
      expressModal.classList.remove('hidden');
    });
  });

  if (expressClose && expressModal) {
    expressClose.addEventListener('click', () => expressModal.classList.add('hidden'));
  }

  if (expressForm) {
    expressForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(expressForm);
      const res = await fetch('api/order.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'direct',
          directItem: { productId: fd.get('productId'), quantity: 1 },
          customer: {
            fullName: fd.get('fullName'),
            email: fd.get('email'),
            phone: fd.get('phone'),
            address: fd.get('address'),
            city: fd.get('city'),
            postalCode: fd.get('postalCode'),
            paymentMethod: 'card',
          },
        }),
      });
      const data = await res.json();
      if (expressFeedback) {
        expressFeedback.classList.remove('hidden');
        if (!res.ok) {
          expressFeedback.className = 'text-xs font-medium text-red-700';
          expressFeedback.textContent = data.error || 'Unable to place order.';
        } else {
          expressFeedback.className = 'text-xs font-medium text-[#145A32]';
          expressFeedback.textContent = `Order ${data.order.orderId} confirmed! Est. ${data.order.estimatedDelivery}.`;
          expressForm.reset();
        }
      }
    });
  }

  const cartCheckoutForm = document.getElementById('php-cart-checkout-form');
  const cartFeedback = document.getElementById('cart-order-feedback');
  if (cartCheckoutForm) {
    cartCheckoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(cartCheckoutForm);
      const res = await fetch('api/order.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'cart',
          customer: {
            fullName: fd.get('fullName'),
            email: fd.get('email'),
            phone: fd.get('phone'),
            address: fd.get('address'),
            city: fd.get('city'),
            postalCode: fd.get('postalCode'),
            paymentMethod: 'card',
          },
        }),
      });
      const data = await res.json();
      if (cartFeedback) {
        cartFeedback.classList.remove('hidden');
        if (!res.ok) {
          cartFeedback.className = 'text-xs font-medium text-red-700';
          cartFeedback.textContent = data.error || 'Unable to place order.';
        } else {
          cartFeedback.className = 'text-xs font-medium text-[#145A32]';
          cartFeedback.textContent = `Order ${data.order.orderId} confirmed! Reloading bag...`;
          window.setTimeout(() => window.location.reload(), 1400);
        }
      }
    });
  }
});
