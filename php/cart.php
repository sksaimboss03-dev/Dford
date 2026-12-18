<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/session_cart.php';
dford_init_session();

$cart = array_values($_SESSION['dford_cart']);
$couponCode = $_SESSION['dford_coupon'];
$totals = dford_cart_totals($cart, $couponCode);
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DFORD — Your Shopping Bag</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="assets/css/style.css" />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body class="bg-white text-[#14231C]">
  <header class="border-b border-[#E7ECE8] px-3 py-3 sm:px-6 sm:py-4">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-2">
      <a href="index.php" class="flex items-center gap-2">
        <img src="../public/assets/dford-logo.png" alt="DFORD Logo" class="h-7 w-7 object-contain sm:h-8 sm:w-8" />
        <span class="font-display text-lg font-bold tracking-[0.14em] text-[#0B3D2E] sm:text-2xl">DFORD</span>
      </a>
      <a href="index.php" class="text-[11px] font-semibold text-[#145A32] sm:text-xs">&larr; Continue Shopping</a>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-10">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="font-display text-2xl font-medium sm:text-4xl">Your Shopping Bag</h1>
      <?php if (count($cart) > 0): ?>
        <button type="button" data-clear-cart class="text-xs font-semibold text-[#5C6B63] underline hover:text-red-700">Clear Bag</button>
      <?php endif; ?>
    </div>

    <?php if (count($cart) === 0): ?>
      <div class="mt-6 rounded-xl border border-[#E5E8E3] bg-[#FAFBF9] p-6 text-center sm:mt-8 sm:p-12">
        <p class="font-display text-xl sm:text-2xl">Your bag is currently empty.</p>
        <p class="mt-1 text-xs text-[#5C6B63]">Discover percussion massage guns, heated neck massagers, and sleep comfort essentials.</p>
        <a href="index.php" class="mt-5 inline-block rounded-md bg-[#0B3D2E] px-6 py-3 text-xs font-semibold text-white">Explore Collection</a>
      </div>
    <?php else: ?>
      <div class="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12">
        <div class="lg:col-span-7 space-y-3 sm:space-y-4">
          <?php foreach ($cart as $item): ?>
            <div class="flex flex-col gap-3 rounded-xl border border-[#E5E8E3] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
              <div class="flex items-center gap-3 sm:gap-4">
                <img src="<?= htmlspecialchars($item['image']) ?>" alt="<?= htmlspecialchars($item['name']) ?>" class="h-16 w-16 shrink-0 rounded-lg bg-[#F5F3ED] object-cover sm:h-20 sm:w-20" />
                <div class="min-w-0">
                  <h2 class="text-sm font-semibold leading-snug"><?= htmlspecialchars($item['name']) ?></h2>
                  <p class="text-xs text-[#5C6B63]"><?= htmlspecialchars($item['variant']) ?></p>
                  <p class="mt-1 text-xs font-semibold text-[#0B3D2E]">$<?= number_format((float) $item['price'], 2) ?></p>
                </div>
              </div>
              <div class="flex items-center justify-end gap-2.5 sm:gap-3">
                <button type="button" data-qty-update="<?= htmlspecialchars($item['itemKey']) ?>" data-qty="<?= (int) $item['quantity'] - 1 ?>" class="h-8 w-8 rounded border border-[#DCE3DD]">-</button>
                <span class="text-sm font-semibold"><?= (int) $item['quantity'] ?></span>
                <button type="button" data-qty-update="<?= htmlspecialchars($item['itemKey']) ?>" data-qty="<?= (int) $item['quantity'] + 1 ?>" class="h-8 w-8 rounded border border-[#DCE3DD]">+</button>
                <button type="button" data-remove-item="<?= htmlspecialchars($item['itemKey']) ?>" class="ml-2 text-xs text-red-700 underline sm:ml-3">Remove</button>
              </div>
            </div>
          <?php endforeach; ?>
        </div>

        <aside class="lg:col-span-5 h-fit space-y-5 rounded-xl border border-[#E5E8E3] bg-[#FAFBF9] p-4 sm:p-6">
          <div>
            <h2 class="font-display text-2xl font-semibold">Order Summary</h2>
            <div class="mt-4 border-t border-[#E2E8E3] pt-4">
              <?php if ($couponCode): ?>
                <div class="flex items-center justify-between rounded-md border border-[#CFE2D4] bg-[#F2F7F3] px-3 py-2 text-xs">
                  <span class="font-semibold text-[#145A32]">Code <?= htmlspecialchars($couponCode) ?> (20% off)</span>
                  <button type="button" data-remove-coupon class="font-semibold text-[#5C6B63] underline hover:text-red-700">Remove</button>
                </div>
              <?php else: ?>
                <form data-coupon-form class="flex gap-2">
                  <input type="text" name="code" placeholder="Coupon code (D4RD)" class="flex-1 rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs font-semibold uppercase" />
                  <button type="submit" class="rounded-md border border-[#0B3D2E] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B3D2E] hover:bg-[#F2F7F3]">Apply</button>
                </form>
              <?php endif; ?>
            </div>

            <div class="mt-4 space-y-2 text-sm border-b border-[#E2E8E3] pb-4">
              <div class="flex justify-between"><span>Subtotal</span><span>$<?= number_format($totals['subtotal'], 2) ?></span></div>
              <?php if ($totals['couponDiscount'] > 0): ?>
                <div class="flex justify-between text-[#145A32]">
                  <span>Coupon (<?= htmlspecialchars((string) $totals['couponCode']) ?> · 20% off)</span>
                  <span>-$<?= number_format($totals['couponDiscount'], 2) ?></span>
                </div>
              <?php endif; ?>
              <div class="flex justify-between text-[#5C6B63]"><span>Sale Savings</span><span>-$<?= number_format($totals['savings'], 2) ?></span></div>
              <div class="flex justify-between"><span>Delivery</span><span><?= $totals['shipping'] == 0.0 ? 'Complimentary' : '$' . number_format($totals['shipping'], 2) ?></span></div>
            </div>
            <div class="mt-4 flex justify-between text-lg font-semibold text-[#0B3D2E]">
              <span>Total</span>
              <span>$<?= number_format($totals['total'], 2) ?></span>
            </div>
          </div>

          <form id="php-cart-checkout-form" class="border-t border-[#E2E8E3] pt-4 space-y-2.5">
            <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C6B63]">Complete Order</p>
            <input type="text" name="fullName" required placeholder="Full Name" class="w-full rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs" />
            <input type="email" name="email" required placeholder="Email Address" class="w-full rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs" />
            <input type="tel" name="phone" required placeholder="Phone Number" class="w-full rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs" />
            <input type="text" name="address" required placeholder="Street Address" class="w-full rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs" />
            <div class="grid grid-cols-2 gap-2">
              <input type="text" name="city" required placeholder="City" class="w-full rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs" />
              <input type="text" name="postalCode" required placeholder="Postal Code" class="w-full rounded-md border border-[#D7E0D9] bg-white px-3 py-2 text-xs" />
            </div>
            <p id="cart-order-feedback" class="hidden text-xs font-medium"></p>
            <button type="submit" class="w-full rounded-md bg-[#0B3D2E] py-3 text-xs font-semibold text-white hover:bg-[#145A32]">
              Place Order · $<?= number_format($totals['total'], 2) ?>
            </button>
          </form>
        </aside>
      </div>
    <?php endif; ?>
  </main>

  <script src="assets/js/app.js" defer></script>
</body>
</html>
