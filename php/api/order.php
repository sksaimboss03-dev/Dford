<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/session_cart.php';
dford_init_session();

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$payload = json_decode(file_get_contents('php://input') ?: '[]', true) ?: $_POST;
$mode = ($payload['mode'] ?? 'cart') === 'direct' ? 'direct' : 'cart';
$customer = $payload['customer'] ?? [];

$fullName = trim((string) ($customer['fullName'] ?? ''));
$email = trim((string) ($customer['email'] ?? ''));
$phone = trim((string) ($customer['phone'] ?? ''));
$address = trim((string) ($customer['address'] ?? ''));
$city = trim((string) ($customer['city'] ?? ''));
$postalCode = trim((string) ($customer['postalCode'] ?? ''));
$paymentMethod = in_array($customer['paymentMethod'] ?? 'card', ['card', 'cod', 'wallet'], true)
    ? (string) $customer['paymentMethod']
    : 'card';

if (
    $fullName === '' ||
    $email === '' ||
    !str_contains($email, '@') ||
    $phone === '' ||
    $address === '' ||
    $city === '' ||
    $postalCode === ''
) {
    http_response_code(400);
    echo json_encode(['error' => 'Please complete all required delivery details with a valid email.']);
    exit;
}

$items = [];
if ($mode === 'direct') {
    $direct = $payload['directItem'] ?? [];
    $product = dford_find_product((string) ($direct['productId'] ?? ''));
    if (!$product) {
        http_response_code(404);
        echo json_encode(['error' => 'Product not found.']);
        exit;
    }
    $qty = max(1, min(25, (int) ($direct['quantity'] ?? 1)));
    $variant = (string) ($direct['variant'] ?? $product['variants'][0]);
    if (!in_array($variant, $product['variants'], true)) {
        $variant = $product['variants'][0];
    }
    $items[] = [
        'itemKey' => $product['id'] . '::' . $variant,
        'productId' => $product['id'],
        'name' => $product['name'],
        'category_label' => $product['category_label'],
        'price' => $product['price'],
        'original_price' => $product['original_price'],
        'quantity' => $qty,
        'variant' => $variant,
        'image' => $product['image'],
    ];
} else {
    $items = array_values($_SESSION['dford_cart']);
    if (count($items) === 0) {
        http_response_code(400);
        echo json_encode(['error' => 'Your shopping bag is empty.']);
        exit;
    }
}

$requestedCoupon = isset($payload['couponCode'])
    ? strtoupper(trim((string) $payload['couponCode']))
    : ($_SESSION['dford_coupon'] ?? '');
$effectiveCoupon = $requestedCoupon === DFORD_COUPON_CODE ? DFORD_COUPON_CODE : null;

$order = [
    'orderId' => 'DF-' . random_int(1000, 9999),
    'createdAt' => gmdate('c'),
    'status' => 'Confirmed — Preparing Supplier Shipment',
    'estimatedDelivery' => '15–35 business days (AliExpress Supplier Dispatch)',
    'paymentMethod' => $paymentMethod,
    'customer' => compact('fullName', 'email', 'phone', 'address', 'city', 'postalCode'),
    'items' => $items,
    'totals' => dford_cart_totals($items, $effectiveCoupon),
];

array_unshift($_SESSION['dford_orders'], $order);
if ($mode === 'cart') {
    $_SESSION['dford_cart'] = [];
}

$cartList = array_values($_SESSION['dford_cart']);
echo json_encode([
    'order' => $order,
    'orders' => $_SESSION['dford_orders'],
    'cart' => $cartList,
    'totals' => dford_cart_totals($cartList, $_SESSION['dford_coupon']),
]);
