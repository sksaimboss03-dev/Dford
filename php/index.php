<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/session_cart.php';
dford_init_session();

$products = dford_catalog();
$cart = array_values($_SESSION['dford_cart']);
$couponCode = $_SESSION['dford_coupon'];
$totals = dford_cart_totals($cart, $couponCode);
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DFORD — Comfort &amp; Recovery Store</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
  <link rel="stylesheet" href="assets/css/style.css" />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body class="bg-white text-[#14231C]">
  <div class="bg-[#0B3D2E] text-white text-xs text-center py-2 px-4">
    <span id="promo-banner-text">Comfort &amp; Recovery Event — Extra 20% Off with Code D4RD &amp; Complimentary Delivery Over $100</span>
  </div>

  <header class="sticky top-0 z-30 border-b border-[#E7ECE8] bg-white/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
      <a href="index.php" class="flex items-center gap-2.5">
        <img src="../public/assets/dford-logo.png" alt="DFORD Logo" class="h-8 w-8 object-contain" />
        <span class="font-display text-2xl font-bold tracking-[0.14em] text-[#0B3D2E]">DFORD</span>
      </a>
      <div class="flex items-center gap-4">
        <a href="cart.php" class="inline-flex items-center gap-2 rounded-full border border-[#0B3D2E] px-4 py-1.5 text-xs font-semibold text-[#0B3D2E]">
          <span>My Bag</span>
          <span id="header-cart-count" class="rounded-full bg-[#0B3D2E] px-2 py-0.5 text-white"><?= (int) $totals['itemCount'] ?></span>
        </a>
      </div>
    </div>
  </header>

  <main class="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-10">
    <section class="relative overflow-hidden rounded-2xl bg-[#F1EFE9] flex items-stretch min-h-[220px] sm:min-h-[340px]">
      <div class="relative z-10 flex w-[57%] sm:w-[48%] shrink-0 flex-col justify-center py-5 pl-4 pr-1 sm:p-8 md:p-14">
        <p class="text-[8.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#145A32]">Everyday Comfort &amp; Recovery</p>
        <h1 class="font-display mt-1.5 sm:mt-2.5 text-[24px] sm:text-5xl leading-[1.03] text-[#14231C]">Deep relief.<br/>Daily calm.<br/><em class="text-[#145A32]">Naturally.</em></h1>
        <p class="mt-2 sm:mt-3 text-[10.5px] sm:text-sm leading-snug text-[#4C5C54]">Whisper-quiet percussion massage guns, heated shiatsu wraps, and ergonomic rest essentials thoughtfully selected for deep comfort at home.</p>
        <div class="mt-3 sm:mt-5">
          <a href="#catalog" class="inline-block rounded bg-[#0B3D2E] px-3 py-1.5 sm:px-5 sm:py-2.5 text-[10px] sm:text-xs font-semibold text-white">Explore the Collection</a>
        </div>
      </div>
      <div class="relative -ml-4 flex-1 overflow-hidden">
        <img src="../src/assets/images/hero_comfort_recovery_1797510376550.jpg" alt="DFORD Comfort & Recovery Collection" class="h-full w-full object-cover object-[42%_center] sm:object-center" />
        <div aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#F1EFE9] via-[#F1EFE9]/60 to-transparent"></div>
      </div>
    </section>

    <section class="mt-6 sm:mt-8 rounded-xl border border-[#DCE8DF] bg-[#F2F7F3] p-4 sm:p-5 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-xs sm:text-sm font-semibold text-[#14231C]">Save up to 20% with Coupon Code <span class="text-[#0B3D2E]">D4RD</span></p>
        <p class="text-[11px] sm:text-xs text-[#5C6B63]">Enter your coupon code below to apply 20% off to your bag and express orders.</p>
      </div>
      <?php if ($couponCode): ?>
        <div class="flex items-center gap-3 rounded-lg border border-[#BFD6C5] bg-white px-4 py-2 text-xs font-semibold text-[#145A32]">
          <span>Code <?= htmlspecialchars($couponCode) ?> Active (20% Off)</span>
          <button type="button" data-remove-coupon class="text-[#5C6B63] underline hover:text-red-700">Remove</button>
        </div>
      <?php else: ?>
        <form data-coupon-form class="flex gap-2">
          <input type="text" name="code" placeholder="Enter coupon (D4RD)" class="flex-1 rounded-md border border-[#CFE0D4] bg-white px-3 py-2 text-xs font-semibold uppercase" />
          <button type="submit" class="rounded-md bg-[#0B3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#145A32]">Apply</button>
        </form>
      <?php endif; ?>
    </section>

    <section id="catalog" class="mt-8 sm:mt-12">
      <div class="flex items-center justify-between border-b border-[#EAECE6] pb-3 sm:pb-4">
        <h2 class="font-display text-2xl sm:text-3xl font-medium">Comfort &amp; Recovery Collection</h2>
        <a href="cart.php" class="text-xs font-semibold text-[#145A32] underline">Open Full Bag &rarr;</a>
      </div>

      <div class="mt-4 sm:mt-7 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        <?php foreach ($products as $product): ?>
          <article class="dford-php-card flex flex-col rounded-lg sm:rounded-xl border border-[#E5E8E3] bg-white p-2 sm:p-4 shadow-sm">
            <div class="h-[112px] sm:h-auto sm:aspect-[4/3] overflow-hidden rounded-md sm:rounded-lg bg-[#F5F3ED]">
              <img src="<?= htmlspecialchars($product['image']) ?>" alt="<?= htmlspecialchars($product['name']) ?>" class="h-full w-full object-cover" />
            </div>
            <p class="mt-2 sm:mt-3 text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#5C6B63]"><?= htmlspecialchars($product['category_label']) ?></p>
            <h3 class="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold leading-snug text-[#14231C] line-clamp-2"><?= htmlspecialchars($product['name']) ?></h3>
            <p class="mt-1.5 sm:mt-2 text-sm sm:text-base font-semibold text-[#0B3D2E]">
              $<?= number_format($product['price'], 2) ?>
              <span class="ml-1 text-[10px] sm:text-xs font-normal text-[#8A9790] line-through">$<?= number_format($product['original_price'], 2) ?></span>
            </p>
            <p class="mt-1.5 sm:mt-2 rounded bg-[#F2F7F3] px-2 py-1 text-[9px] sm:text-[11px] font-medium text-[#145A32] truncate">
              20% off · Code <strong>D4RD</strong>
            </p>
            <div class="mt-2 sm:mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
              <button type="button" data-add-cart="<?= htmlspecialchars($product['id']) ?>" class="rounded-md border border-[#0B3D2E] py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#0B3D2E] hover:bg-[#F2F7F3]">
                Add to Cart
              </button>
              <button
                type="button"
                data-order-now="<?= htmlspecialchars($product['id']) ?>"
                data-order-name="<?= htmlspecialchars($product['name']) ?>"
                data-order-price="<?= number_format($product['price'], 2) ?>"
                class="rounded-md bg-[#0B3D2E] py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-white hover:bg-[#145A32]"
              >
                Order Now &rarr;
              </button>
            </div>
          </article>
        <?php endforeach; ?>
      </div>
    </section>
  </main>

  <footer class="mt-10 bg-[#0B3D2E] text-[#E6EFE9]">
    <div class="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div>
        <p class="font-display text-xl font-bold tracking-[0.14em] text-white">DFORD</p>
        <p class="mt-1 max-w-sm text-xs text-[#C2D6C8]">DFORD Dropshipping Store · Comfort &amp; Recovery Essentials Supplied by AliExpress.</p>
      </div>
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9AC4A8]">Follow Us</p>
        <div class="mt-2.5 flex items-center gap-2.5">
          <a href="https://x.com/DFORD_77" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on X" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2B7A4B] bg-gradient-to-br from-[#197441] to-[#114D2C] text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8BC39E] hover:from-[#1E8449] hover:to-[#145A32]">
            <svg viewBox="0 0 24 24" class="h-[17px] w-[17px] fill-current" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://pin.it/6iQ4ckhuX" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on Pinterest" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2B7A4B] bg-gradient-to-br from-[#197441] to-[#114D2C] text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8BC39E] hover:from-[#1E8449] hover:to-[#145A32]">
            <svg viewBox="0 0 24 24" class="h-[18px] w-[18px] fill-current" aria-hidden="true"><path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.238 2.636 7.856 6.357 9.317-.087-.791-.167-2.006.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.853 0 1.264.641 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z"/></svg>
          </a>
          <a href="https://www.tiktok.com/@dford971?_r=1&_t=ZS-9CJtgTz0S5o" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on TikTok" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2B7A4B] bg-gradient-to-br from-[#197441] to-[#114D2C] text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8BC39E] hover:from-[#1E8449] hover:to-[#145A32]">
            <svg viewBox="0 0 24 24" class="h-[17px] w-[17px] fill-current" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg>
          </a>
          <a href="https://www.instagram.com/dford77_v64?cnvx=MTE2b3ZxbWp4eXdqaA==" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on Instagram" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2B7A4B] bg-gradient-to-br from-[#197441] to-[#114D2C] text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8BC39E] hover:from-[#1E8449] hover:to-[#145A32]">
            <svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Express Order Modal -->
  <div id="php-express-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-[#0B1E17]/55 p-4">
    <div class="w-full max-w-md rounded-2xl border border-[#DCE5DD] bg-white p-6 shadow-2xl">
      <div class="flex items-center justify-between border-b border-[#E7ECE8] pb-3">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#145A32]">Express Order Now</p>
          <h3 id="express-product-title" class="font-display text-2xl font-semibold text-[#14231C]"></h3>
        </div>
        <button type="button" id="express-modal-close" class="rounded-full border border-[#DCE3DD] px-2.5 py-1 text-xs font-semibold">✕</button>
      </div>
      <form id="php-express-form" class="mt-4 space-y-3">
        <input type="hidden" name="productId" id="express-product-id" />
        <input type="text" name="fullName" required placeholder="Full Name" class="w-full rounded-md border border-[#D7E0D9] px-3 py-2 text-xs" />
        <input type="email" name="email" required placeholder="Email Address" class="w-full rounded-md border border-[#D7E0D9] px-3 py-2 text-xs" />
        <input type="tel" name="phone" required placeholder="Phone Number" class="w-full rounded-md border border-[#D7E0D9] px-3 py-2 text-xs" />
        <input type="text" name="address" required placeholder="Street Address" class="w-full rounded-md border border-[#D7E0D9] px-3 py-2 text-xs" />
        <div class="grid grid-cols-2 gap-2">
          <input type="text" name="city" required placeholder="City" class="w-full rounded-md border border-[#D7E0D9] px-3 py-2 text-xs" />
          <input type="text" name="postalCode" required placeholder="Postal Code" class="w-full rounded-md border border-[#D7E0D9] px-3 py-2 text-xs" />
        </div>
        <p id="express-order-feedback" class="hidden text-xs font-medium"></p>
        <button type="submit" class="w-full rounded-md bg-[#0B3D2E] py-2.5 text-xs font-semibold text-white hover:bg-[#145A32]">
          Confirm Express Order
        </button>
      </form>
    </div>
  </div>

  <script src="assets/js/app.js" defer></script>
</body>
</html>
