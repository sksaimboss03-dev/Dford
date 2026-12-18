<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/session_cart.php';
dford_init_session();

header('Content-Type: application/json; charset=utf-8');

$raw = file_get_contents('php://input');
$payload = json_decode($raw ?: '[]', true) ?: $_POST;
$action = (string) ($payload['action'] ?? $_GET['action'] ?? 'list');

if ($action === 'add') {
    $productId = (string) ($payload['productId'] ?? '');
    $quantity = max(1, min(25, (int) ($payload['quantity'] ?? 1)));
    $product = dford_find_product($productId);

    if (!$product) {
        http_response_code(404);
        echo json_encode(['error' => 'Product not found']);
        exit;
    }

    $variant = (string) ($payload['variant'] ?? $product['variants'][0]);
    if (!in_array($variant, $product['variants'], true)) {
        $variant = $product['variants'][0];
    }

    $itemKey = $product['id'] . '::' . $variant;
    if (isset($_SESSION['dford_cart'][$itemKey])) {
        $_SESSION['dford_cart'][$itemKey]['quantity'] = min(25, $_SESSION['dford_cart'][$itemKey]['quantity'] + $quantity);
    } else {
        $_SESSION['dford_cart'][$itemKey] = [
            'itemKey' => $itemKey,
            'productId' => $product['id'],
            'name' => $product['name'],
            'category_label' => $product['category_label'],
            'price' => $product['price'],
            'original_price' => $product['original_price'],
            'quantity' => $quantity,
            'variant' => $variant,
            'image' => $product['image'],
        ];
    }
} elseif ($action === 'update') {
    $itemKey = (string) ($payload['itemKey'] ?? '');
    $quantity = (int) ($payload['quantity'] ?? 0);
    if (isset($_SESSION['dford_cart'][$itemKey])) {
        if ($quantity <= 0) {
            unset($_SESSION['dford_cart'][$itemKey]);
        } else {
            $_SESSION['dford_cart'][$itemKey]['quantity'] = min(25, $quantity);
        }
    }
} elseif ($action === 'remove') {
    $itemKey = (string) ($payload['itemKey'] ?? '');
    unset($_SESSION['dford_cart'][$itemKey]);
} elseif ($action === 'clear') {
    $_SESSION['dford_cart'] = [];
} elseif ($action === 'apply_coupon') {
    $code = strtoupper(trim((string) ($payload['code'] ?? '')));
    if ($code !== DFORD_COUPON_CODE) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid coupon code. Try code D4RD for 20% off.']);
        exit;
    }
    $_SESSION['dford_coupon'] = DFORD_COUPON_CODE;
} elseif ($action === 'remove_coupon') {
    $_SESSION['dford_coupon'] = null;
}

$cartList = array_values($_SESSION['dford_cart']);
echo json_encode([
    'couponCode' => $_SESSION['dford_coupon'],
    'cart' => $cartList,
    'totals' => dford_cart_totals($cartList, $_SESSION['dford_coupon']),
]);
