import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { PRODUCTS } from './src/data/catalog.ts';
import type { CartItem, CartTotals, OrderRecord, Product, ProductReview } from './src/types.ts';

interface SessionState {
  id: string;
  cart: CartItem[];
  couponCode: string | null;
  wishlist: string[];
  orders: OrderRecord[];
  reviews: ProductReview[];
  newsletterEmail: string | null;
  updatedAt: number;
}

const FREE_SHIPPING_THRESHOLD = 100;
const STANDARD_SHIPPING_FEE = 12;
const ACTIVE_COUPON_CODE = 'D4RD';
const ACTIVE_COUPON_RATE = 0.2;
const COOKIE_NAME = 'dford_sid';
const SESSION_STORE_PATH = '/tmp/dford-sessions.json';

const sessions = new Map<string, SessionState>();

function loadSessionsFromDisk() {
  try {
    if (!fs.existsSync(SESSION_STORE_PATH)) return;
    const raw = fs.readFileSync(SESSION_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Record<string, SessionState>;
    if (!parsed || typeof parsed !== 'object') return;
    for (const [id, state] of Object.entries(parsed)) {
      if (state && typeof state === 'object' && typeof state.id === 'string') {
        sessions.set(id, {
          id: state.id,
          cart: Array.isArray(state.cart) ? state.cart : [],
          couponCode: typeof state.couponCode === 'string' ? state.couponCode : null,
          wishlist: Array.isArray(state.wishlist) ? state.wishlist : [],
          orders: Array.isArray(state.orders) ? state.orders : [],
          reviews: Array.isArray(state.reviews) ? state.reviews : [],
          newsletterEmail: typeof state.newsletterEmail === 'string' ? state.newsletterEmail : null,
          updatedAt: typeof state.updatedAt === 'number' ? state.updatedAt : Date.now(),
        });
      }
    }
  } catch {
    // Start fresh if store cannot be read
  }
}

let persistTimer: NodeJS.Timeout | null = null;
function schedulePersistSessions() {
  if (persistTimer) return;
  persistTimer = setTimeout(() => {
    persistTimer = null;
    try {
      const obj: Record<string, SessionState> = {};
      for (const [id, state] of sessions.entries()) {
        obj[id] = state;
      }
      fs.writeFileSync(SESSION_STORE_PATH, JSON.stringify(obj), 'utf8');
    } catch {
      // Ignore transient disk write failures
    }
  }, 120);
}

loadSessionsFromDisk();

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    if (key) result[key] = val;
  }
  return result;
}

function getOrCreateSession(req: express.Request, res: express.Response): SessionState {
  const cookies = parseCookies(req.headers.cookie);
  let sid = cookies[COOKIE_NAME];
  let session = sid ? sessions.get(sid) : undefined;

  if (!session) {
    sid = crypto.randomUUID();
    session = {
      id: sid,
      cart: [],
      couponCode: null,
      wishlist: [],
      orders: [],
      reviews: [],
      newsletterEmail: null,
      updatedAt: Date.now(),
    };
    sessions.set(sid, session);
    res.cookie(COOKIE_NAME, sid, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 1000 * 60 * 60 * 24 * 14,
    });
  }

  session.updatedAt = Date.now();
  return session;
}

function calculateTotals(items: CartItem[], couponCode: string | null): CartTotals {
  let itemCount = 0;
  let subtotal = 0;
  let originalSubtotal = 0;

  for (const item of items) {
    itemCount += item.quantity;
    subtotal += item.price * item.quantity;
    originalSubtotal += item.originalPrice * item.quantity;
  }

  const roundedSubtotal = Math.round(subtotal * 100) / 100;
  const roundedOriginal = Math.round(originalSubtotal * 100) / 100;
  const savings = Math.max(0, Math.round((roundedOriginal - roundedSubtotal) * 100) / 100);
  const validCoupon = couponCode === ACTIVE_COUPON_CODE ? ACTIVE_COUPON_CODE : null;
  const couponDiscount = validCoupon
    ? Math.round(roundedSubtotal * ACTIVE_COUPON_RATE * 100) / 100
    : 0;
  const discountedSubtotal = Math.max(0, Math.round((roundedSubtotal - couponDiscount) * 100) / 100);
  const shipping =
    roundedSubtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = Math.round((discountedSubtotal + shipping) * 100) / 100;

  return {
    itemCount,
    subtotal: roundedSubtotal,
    originalSubtotal: roundedOriginal,
    savings,
    couponCode: validCoupon,
    couponDiscount,
    shipping,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    total,
  };
}

function findProduct(productId: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === productId);
}

function makeItemKey(productId: string, variant: string): string {
  return `${productId}::${variant}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/bootstrap', (req, res) => {
    const session = getOrCreateSession(req, res);
    res.json({
      sessionId: session.id,
      products: PRODUCTS,
      cart: session.cart,
      totals: calculateTotals(session.cart, session.couponCode),
      couponCode: session.couponCode,
      wishlist: session.wishlist,
      orders: session.orders,
      reviews: session.reviews,
      newsletterEmail: session.newsletterEmail,
    });
  });

  app.post('/api/cart/add', (req, res) => {
    const session = getOrCreateSession(req, res);
    const productId = typeof req.body?.productId === 'string' ? req.body.productId : '';
    const rawQty = Number(req.body?.quantity ?? 1);
    const quantity = Number.isFinite(rawQty) ? Math.max(1, Math.min(25, Math.floor(rawQty))) : 1;
    const product = findProduct(productId);

    if (!product) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    const variant =
      typeof req.body?.variant === 'string' && product.variants.includes(req.body.variant)
        ? req.body.variant
        : product.variants[0];

    const itemKey = makeItemKey(product.id, variant);
    const existing = session.cart.find((c) => c.itemKey === itemKey);

    if (existing) {
      existing.quantity = Math.min(25, existing.quantity + quantity);
    } else {
      session.cart.push({
        itemKey,
        productId: product.id,
        name: product.name,
        categoryLabel: product.categoryLabel,
        price: product.price,
        originalPrice: product.originalPrice,
        quantity,
        variant,
        image: product.image,
        illustrationKey: product.illustrationKey,
      });
    }

    schedulePersistSessions();
    res.json({
      cart: session.cart,
      totals: calculateTotals(session.cart, session.couponCode),
    });
  });

  app.patch('/api/cart/update', (req, res) => {
    const session = getOrCreateSession(req, res);
    const itemKey = typeof req.body?.itemKey === 'string' ? req.body.itemKey : '';
    const quantity = Number(req.body?.quantity ?? 0);

    if (!itemKey || !Number.isFinite(quantity)) {
      res.status(400).json({ error: 'Invalid cart update payload.' });
      return;
    }

    const idx = session.cart.findIndex((c) => c.itemKey === itemKey);
    if (idx === -1) {
      res.status(404).json({ error: 'Cart item not found.' });
      return;
    }

    if (quantity <= 0) {
      session.cart.splice(idx, 1);
    } else {
      session.cart[idx].quantity = Math.min(25, Math.floor(quantity));
    }

    schedulePersistSessions();
    res.json({
      cart: session.cart,
      totals: calculateTotals(session.cart, session.couponCode),
    });
  });

  app.delete('/api/cart/remove', (req, res) => {
    const session = getOrCreateSession(req, res);
    const itemKey = typeof req.body?.itemKey === 'string' ? req.body.itemKey : '';
    session.cart = session.cart.filter((c) => c.itemKey !== itemKey);
    schedulePersistSessions();

    res.json({
      cart: session.cart,
      totals: calculateTotals(session.cart, session.couponCode),
    });
  });

  app.post('/api/cart/clear', (req, res) => {
    const session = getOrCreateSession(req, res);
    session.cart = [];
    schedulePersistSessions();
    res.json({
      cart: session.cart,
      totals: calculateTotals(session.cart, session.couponCode),
    });
  });

  app.post('/api/coupon/apply', (req, res) => {
    const session = getOrCreateSession(req, res);
    const rawCode = String(req.body?.code ?? '').trim().toUpperCase();
    if (rawCode !== ACTIVE_COUPON_CODE) {
      res.status(400).json({ error: 'Invalid coupon code. Try code D4RD for 20% off.' });
      return;
    }
    session.couponCode = ACTIVE_COUPON_CODE;
    schedulePersistSessions();
    res.json({
      couponCode: session.couponCode,
      cart: session.cart,
      totals: calculateTotals(session.cart, session.couponCode),
    });
  });

  app.post('/api/coupon/remove', (req, res) => {
    const session = getOrCreateSession(req, res);
    session.couponCode = null;
    schedulePersistSessions();
    res.json({
      couponCode: null,
      cart: session.cart,
      totals: calculateTotals(session.cart, null),
    });
  });

  app.post('/api/wishlist/toggle', (req, res) => {
    const session = getOrCreateSession(req, res);
    const productId = typeof req.body?.productId === 'string' ? req.body.productId : '';
    if (!findProduct(productId)) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    if (session.wishlist.includes(productId)) {
      session.wishlist = session.wishlist.filter((id) => id !== productId);
    } else {
      session.wishlist.push(productId);
    }
    schedulePersistSessions();

    res.json({ wishlist: session.wishlist });
  });

  app.post('/api/orders/checkout', (req, res) => {
    const session = getOrCreateSession(req, res);
    const mode = req.body?.mode === 'direct' ? 'direct' : 'cart';
    const customer = req.body?.customer ?? {};

    const fullName = String(customer.fullName ?? '').trim();
    const email = String(customer.email ?? '').trim();
    const phone = String(customer.phone ?? '').trim();
    const address = String(customer.address ?? '').trim();
    const city = String(customer.city ?? '').trim();
    const postalCode = String(customer.postalCode ?? '').trim();

    if (!fullName || !email || !email.includes('@') || !phone || !address || !city || !postalCode) {
      res.status(400).json({ error: 'Please complete all required delivery details with a valid email.' });
      return;
    }

    const paymentMethod =
      customer.paymentMethod === 'cod' || customer.paymentMethod === 'wallet'
        ? customer.paymentMethod
        : 'card';

    let orderItems: CartItem[] = [];

    if (mode === 'direct') {
      const productId = String(req.body?.directItem?.productId ?? '');
      const product = findProduct(productId);
      if (!product) {
        res.status(404).json({ error: 'Selected product was not found.' });
        return;
      }
      const rawQty = Number(req.body?.directItem?.quantity ?? 1);
      const quantity = Number.isFinite(rawQty) ? Math.max(1, Math.min(25, Math.floor(rawQty))) : 1;
      const variant =
        typeof req.body?.directItem?.variant === 'string' &&
        product.variants.includes(req.body.directItem.variant)
          ? req.body.directItem.variant
          : product.variants[0];

      orderItems = [
        {
          itemKey: makeItemKey(product.id, variant),
          productId: product.id,
          name: product.name,
          categoryLabel: product.categoryLabel,
          price: product.price,
          originalPrice: product.originalPrice,
          quantity,
          variant,
          image: product.image,
          illustrationKey: product.illustrationKey,
        },
      ];
    } else {
      if (session.cart.length === 0) {
        res.status(400).json({ error: 'Your shopping bag is currently empty.' });
        return;
      }
      orderItems = session.cart.map((item) => ({ ...item }));
    }

    const requestedCoupon =
      typeof req.body?.couponCode === 'string'
        ? req.body.couponCode.trim().toUpperCase()
        : session.couponCode;
    const effectiveCoupon = requestedCoupon === ACTIVE_COUPON_CODE ? ACTIVE_COUPON_CODE : null;

    const totals = calculateTotals(orderItems, effectiveCoupon);
    const orderNumber = `DF-${Math.floor(1000 + Math.random() * 8999)}`;
    const deliveryDate = '15–35 business days (AliExpress Supplier Dispatch)';

    const order: OrderRecord = {
      orderId: orderNumber,
      createdAt: new Date().toISOString(),
      status: 'Confirmed — Preparing Supplier Shipment',
      estimatedDelivery: deliveryDate,
      paymentMethod,
      customer: {
        fullName,
        email,
        phone,
        address,
        city,
        postalCode,
      },
      items: orderItems,
      totals,
    };

    session.orders.unshift(order);
    if (mode === 'cart') {
      session.cart = [];
    }
    schedulePersistSessions();

    res.json({
      order,
      orders: session.orders,
      cart: session.cart,
      totals: calculateTotals(session.cart, session.couponCode),
    });
  });

  app.get('/api/orders/:orderId', (req, res) => {
    const session = getOrCreateSession(req, res);
    const lookupId = String(req.params.orderId ?? '').trim().toUpperCase();
    const order =
      session.orders.find((o) => o.orderId.toUpperCase() === lookupId) ??
      Array.from(sessions.values())
        .flatMap((s) => s.orders)
        .find((o) => o.orderId.toUpperCase() === lookupId);

    if (!order) {
      res.status(404).json({ error: `No order found matching "${lookupId}".` });
      return;
    }

    res.json({ order });
  });

  app.post('/api/newsletter', (req, res) => {
    const session = getOrCreateSession(req, res);
    const email = String(req.body?.email ?? '').trim();
    if (!email || !email.includes('@')) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    session.newsletterEmail = email;
    schedulePersistSessions();
    res.json({ newsletterEmail: email });
  });

  app.post('/api/contact', (req, res) => {
    getOrCreateSession(req, res);
    const name = String(req.body?.name ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const message = String(req.body?.message ?? '').trim();
    if (!name || !email.includes('@') || !message) {
      res.status(400).json({ error: 'Please complete your name, valid email, and message.' });
      return;
    }
    const ticketId = `SUP-${Math.floor(10000 + Math.random() * 89999)}`;
    res.json({ ticketId, status: 'received' });
  });

  app.post('/api/reviews', (req, res) => {
    const session = getOrCreateSession(req, res);
    const productId = typeof req.body?.productId === 'string' ? req.body.productId : '';
    const orderId = typeof req.body?.orderId === 'string' ? req.body.orderId.trim().toUpperCase() : '';
    const authorName = String(req.body?.authorName ?? '').trim();
    const title = String(req.body?.title ?? '').trim();
    const comment = String(req.body?.comment ?? '').trim();
    const rawRating = Number(req.body?.rating ?? 0);
    const rating = Number.isFinite(rawRating) ? Math.round(rawRating) : 0;

    const product = findProduct(productId);
    if (!product) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    const verifiedOrder = session.orders.find(
      (order) =>
        order.orderId.toUpperCase() === orderId &&
        order.items.some((item) => item.productId === productId)
    );

    if (!verifiedOrder) {
      res.status(403).json({
        error: 'Verified purchase required. Please place an order for this item before reviewing.',
      });
      return;
    }

    if (rating < 1 || rating > 5) {
      res.status(400).json({ error: 'Please select a rating between 1 and 5 stars.' });
      return;
    }

    if (!authorName || !title || !comment) {
      res.status(400).json({ error: 'Please complete your name, review headline, and feedback.' });
      return;
    }

    const existing = session.reviews.find(
      (r) => r.productId === productId && r.orderId.toUpperCase() === orderId
    );
    if (existing) {
      res.status(409).json({
        error: `A verified review for order ${orderId} on this item has already been submitted.`,
      });
      return;
    }

    const rawPhotos = Array.isArray(req.body?.photos) ? req.body.photos : [];
    const safePhotos: string[] = [];
    for (const p of rawPhotos.slice(0, 4)) {
      if (
        typeof p === 'string' &&
        /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(p) &&
        p.length <= 1_800_000
      ) {
        safePhotos.push(p);
      }
    }

    const orderedItem = verifiedOrder.items.find((item) => item.productId === productId);
    const review: ProductReview = {
      reviewId: `REV-${Math.floor(10000 + Math.random() * 89999)}`,
      productId,
      orderId: verifiedOrder.orderId,
      authorName: authorName.slice(0, 80),
      variant: orderedItem?.variant ?? product.variants[0],
      rating,
      title: title.slice(0, 120),
      comment: comment.slice(0, 1200),
      photos: safePhotos,
      verifiedPurchase: true,
      createdAt: new Date().toISOString(),
    };

    session.reviews.unshift(review);
    schedulePersistSessions();
    res.json({ review, reviews: session.reviews });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT ?? 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DFORD server listening on http://localhost:${PORT}`);
  });
}

startServer();
