<?php
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

const DFORD_FREE_SHIPPING_THRESHOLD = 100.0;
const DFORD_STANDARD_SHIPPING = 12.0;
const DFORD_COUPON_CODE = 'D4RD';

function dford_catalog(): array
{
    return [
        [
            'id' => 'df-gun-01',
            'sku' => 'DF-REC-901',
            'name' => 'Deep Tissue Percussion Massage Gun',
            'category' => 'massage-guns',
            'category_label' => 'MASSAGE GUNS',
            'price' => 79.00,
            'original_price' => 129.00,
            'rating' => 4.9,
            'reviews' => 284,
            'badge' => 'LIMITED RUN',
            'flash_deal' => true,
            'image' => '../src/assets/images/product_massage_gun_1797510378612.jpg',
            'variants' => ['Deep Forest · 6 Heads', 'Moss Slate · 6 Heads', 'Obsidian Bark · 6 Heads'],
        ],
        [
            'id' => 'df-neck-02',
            'sku' => 'DF-NCK-402',
            'name' => 'Shiatsu Heated Neck & Shoulder Massager',
            'category' => 'neck-back',
            'category_label' => 'NECK & BACK',
            'price' => 64.00,
            'original_price' => 98.00,
            'rating' => 4.9,
            'reviews' => 312,
            'badge' => 'LIMITED RUN',
            'flash_deal' => true,
            'image' => '../src/assets/images/product_neck_massager_1797510373929.jpg',
            'variants' => ['Olive Linen', 'Sage Slate'],
        ],
        [
            'id' => 'df-eye-03',
            'sku' => 'DF-EYE-210',
            'name' => 'Warm Compress Eye & Temple Massager',
            'category' => 'eye-head',
            'category_label' => 'EYE & SCALP',
            'price' => 58.00,
            'original_price' => 89.00,
            'rating' => 4.8,
            'reviews' => 196,
            'badge' => 'LIMITED RUN',
            'flash_deal' => true,
            'image' => '../src/assets/images/product_eye_massager_1797510379349.jpg',
            'variants' => ['Moss Sage · 180° Fold', 'Warm Stone · 180° Fold'],
        ],
        [
            'id' => 'df-foot-04',
            'sku' => 'DF-FOT-305',
            'name' => 'Heated Air-Compression Foot & Calf Massager',
            'category' => 'foot-leg',
            'category_label' => 'FOOT & LEG',
            'price' => 94.00,
            'original_price' => 145.00,
            'rating' => 4.9,
            'reviews' => 174,
            'badge' => 'LIMITED RUN',
            'flash_deal' => true,
            'image' => '../src/assets/images/product_foot_massager_1797510380060.jpg',
            'variants' => ['Oatmeal Linen / Forest Dial', 'Soft Sage / Charcoal'],
        ],
        [
            'id' => 'df-pillow-05',
            'sku' => 'DF-SLP-118',
            'name' => 'Orthopedic Cervical Contour Pillow & Wrap',
            'category' => 'sleep-pillows',
            'category_label' => 'SLEEP & SUPPORT',
            'price' => 69.00,
            'original_price' => 104.00,
            'rating' => 4.9,
            'reviews' => 228,
            'badge' => 'NEW ARRIVAL',
            'flash_deal' => false,
            'image' => '../src/assets/images/product_ergonomic_pillow_1797510381861.jpg',
            'variants' => ['Bamboo Oat + Forest Wrap', 'Pillow Only · Standard'],
        ],
        [
            'id' => 'df-scalp-06',
            'sku' => 'DF-HDS-504',
            'name' => 'Cordless 4-Head Scalp & Temple Massager',
            'category' => 'eye-head',
            'category_label' => 'EYE & SCALP',
            'price' => 42.00,
            'original_price' => 62.00,
            'rating' => 4.8,
            'reviews' => 163,
            'badge' => 'BEST SELLER',
            'flash_deal' => false,
            'image' => '../src/assets/images/product_eye_massager_1797510379349.jpg',
            'variants' => ['Deep Forest · IPX7 Waterproof', 'Alabaster · IPX7 Waterproof'],
        ],
        [
            'id' => 'df-lumbar-07',
            'sku' => 'DF-LMB-612',
            'name' => 'Heated Graphene Lumbar & Back Relief Belt',
            'category' => 'neck-back',
            'category_label' => 'NECK & BACK',
            'price' => 54.00,
            'original_price' => 79.00,
            'rating' => 4.8,
            'reviews' => 141,
            'badge' => 'NEW ARRIVAL',
            'flash_deal' => false,
            'image' => '../src/assets/images/product_neck_massager_1797510373929.jpg',
            'variants' => ['Sage Knit · M/L', 'Sage Knit · XL'],
        ],
    ];
}

function dford_init_session(): void
{
    $_SESSION['dford_cart'] ??= [];
    $_SESSION['dford_orders'] ??= [];
    $_SESSION['dford_wishlist'] ??= [];
    $_SESSION['dford_coupon'] ??= null;
}

function dford_find_product(string $id): ?array
{
    foreach (dford_catalog() as $product) {
        if ($product['id'] === $id) {
            return $product;
        }
    }
    return null;
}

function dford_cart_totals(array $cart, ?string $couponCode = null): array
{
    $itemCount = 0;
    $subtotal = 0.0;
    $originalSubtotal = 0.0;

    foreach ($cart as $item) {
        $qty = (int) $item['quantity'];
        $itemCount += $qty;
        $subtotal += (float) $item['price'] * $qty;
        $originalSubtotal += (float) $item['original_price'] * $qty;
    }

    $subtotal = round($subtotal, 2);
    $originalSubtotal = round($originalSubtotal, 2);
    $savings = max(0.0, round($originalSubtotal - $subtotal, 2));

    $validCoupon = $couponCode === DFORD_COUPON_CODE ? DFORD_COUPON_CODE : null;
    $couponDiscount = $validCoupon ? round($subtotal * 0.2, 2) : 0.0;
    $discountedSubtotal = max(0.0, round($subtotal - $couponDiscount, 2));
    $shipping = ($subtotal === 0.0 || $discountedSubtotal >= DFORD_FREE_SHIPPING_THRESHOLD)
        ? 0.0
        : DFORD_STANDARD_SHIPPING;
    $total = round($discountedSubtotal + $shipping, 2);

    return [
        'itemCount' => $itemCount,
        'subtotal' => $subtotal,
        'originalSubtotal' => $originalSubtotal,
        'savings' => $savings,
        'couponCode' => $validCoupon,
        'couponDiscount' => $couponDiscount,
        'shipping' => $shipping,
        'freeShippingThreshold' => DFORD_FREE_SHIPPING_THRESHOLD,
        'total' => $total,
    ];
}
