#!/usr/bin/env python3
"""
Builds a complete, ready-to-upload Shopify Online Store 2.0 theme archive (`shopify-theme.zip`)
preserving the exact DFORD storefront UI/UX, green/cream palette, mobile 2-up product cards,
horizontal split mobile hero banner, green Follow Us social bubbles, D4RD coupon logic,
and dark metallic policy pages + PDF documents.

Usage:
    python3 make_theme_zip.py
"""

import json
import os
import re
import shutil
import zipfile

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
BUILD_DIR = os.path.join(ROOT_DIR, ".shopify_theme_build")
OUTPUT_ZIP = os.path.join(ROOT_DIR, "shopify-theme.zip")
PUBLIC_ZIP = os.path.join(ROOT_DIR, "public", "shopify-theme.zip")

ASSET_SOURCES = {
    "dford-logo.png": os.path.join(
        ROOT_DIR, "public", "assets", "aistudio", "remove-photos-background-removed__2___1___1__794e2617.png"
    ),
    "hero-comfort-recovery.jpg": os.path.join(
        ROOT_DIR, "src", "assets", "images", "hero_comfort_recovery_1797510376550.jpg"
    ),
    "product-massage-gun.jpg": os.path.join(
        ROOT_DIR, "src", "assets", "images", "product_massage_gun_1797510378612.jpg"
    ),
    "product-neck-massager.jpg": os.path.join(
        ROOT_DIR, "src", "assets", "images", "product_neck_massager_1797510373929.jpg"
    ),
    "product-eye-massager.jpg": os.path.join(
        ROOT_DIR, "src", "assets", "images", "product_eye_massager_1797510379349.jpg"
    ),
    "product-foot-massager.jpg": os.path.join(
        ROOT_DIR, "src", "assets", "images", "product_foot_massager_1797510380060.jpg"
    ),
    "product-ergonomic-pillow.jpg": os.path.join(
        ROOT_DIR, "src", "assets", "images", "product_ergonomic_pillow_1797510381861.jpg"
    ),
}


def build_theme_files() -> dict[str, str]:
    files: dict[str, str] = {}

    # ------------------------------------------------------------------
    # 1. config/
    # ------------------------------------------------------------------
    files["config/settings_schema.json"] = json.dumps(
        [
            {
                "name": "theme_info",
                "theme_name": "DFORD Comfort & Recovery",
                "theme_version": "2.0.0",
                "theme_author": "DFORD Studio",
                "theme_documentation_url": "https://dford.com/pages/faqs",
                "theme_support_url": "mailto:concierge@dford.com",
            },
            {
                "name": "Colors & Brand",
                "settings": [
                    {
                        "type": "color",
                        "id": "color_primary",
                        "label": "Forest Green Primary",
                        "default": "#0B3D2E",
                    },
                    {
                        "type": "color",
                        "id": "color_secondary",
                        "label": "Emerald Accent",
                        "default": "#145A32",
                    },
                    {
                        "type": "color",
                        "id": "color_hero_cream",
                        "label": "Hero Cream Canvas",
                        "default": "#F1EFE9",
                    },
                    {
                        "type": "color",
                        "id": "color_surface",
                        "label": "Soft Sage Surface",
                        "default": "#FAFBF9",
                    },
                    {
                        "type": "color",
                        "id": "color_ink",
                        "label": "Deep Charcoal Ink",
                        "default": "#14231C",
                    },
                    {
                        "type": "text",
                        "id": "coupon_code",
                        "label": "Storewide Coupon Code",
                        "default": "D4RD",
                    },
                    {
                        "type": "range",
                        "id": "coupon_percent",
                        "label": "Coupon Discount Percentage",
                        "min": 5,
                        "max": 50,
                        "step": 5,
                        "unit": "%",
                        "default": 20,
                    },
                    {
                        "type": "range",
                        "id": "free_shipping_threshold",
                        "label": "Free Shipping Threshold ($)",
                        "min": 20,
                        "max": 250,
                        "step": 5,
                        "unit": "$",
                        "default": 100,
                    },
                ],
            },
            {
                "name": "Social Media",
                "settings": [
                    {
                        "type": "url",
                        "id": "social_x_link",
                        "label": "X (Twitter) URL",
                    },
                    {
                        "type": "url",
                        "id": "social_pinterest_link",
                        "label": "Pinterest URL",
                    },
                    {
                        "type": "url",
                        "id": "social_tiktok_link",
                        "label": "TikTok URL",
                    },
                    {
                        "type": "url",
                        "id": "social_instagram_link",
                        "label": "Instagram URL",
                    },
                ],
            },
            {
                "name": "Help & Policy PDFs",
                "settings": [
                    {
                        "type": "url",
                        "id": "shipping_pdf_url",
                        "label": "Shipping Policy PDF URL (Content > Files)",
                    },
                    {
                        "type": "url",
                        "id": "returns_pdf_url",
                        "label": "Returns Policy PDF URL (Content > Files)",
                    },
                    {
                        "type": "url",
                        "id": "faq_pdf_url",
                        "label": "FAQ PDF URL (Content > Files)",
                    },
                ],
            },
        ],
        indent=2,
    )

    files["config/settings_data.json"] = json.dumps(
        {
            "current": {
                "color_primary": "#0B3D2E",
                "color_secondary": "#145A32",
                "color_hero_cream": "#F1EFE9",
                "color_surface": "#FAFBF9",
                "color_ink": "#14231C",
                "coupon_code": "D4RD",
                "coupon_percent": 20,
                "free_shipping_threshold": 100,
                "social_x_link": "https://x.com/DFORD_77",
                "social_pinterest_link": "https://pin.it/6iQ4ckhuX",
                "social_tiktok_link": "https://www.tiktok.com/@dford971?_r=1&_t=ZS-9CJtgTz0S5o",
                "social_instagram_link": "https://www.instagram.com/dford77_v64?cnvx=MTE2b3ZxbWp4eXdqaA==",
            }
        },
        indent=2,
    )

    # ------------------------------------------------------------------
    # 2. locales/
    # ------------------------------------------------------------------
    files["locales/en.default.json"] = json.dumps(
        {
            "general": {
                "search": {
                    "placeholder": "Search massage guns, neck relief...",
                    "submit": "Search",
                },
                "accessibility": {
                    "skip_to_content": "Skip to content",
                    "close": "Close",
                },
            },
            "products": {
                "product": {
                    "add_to_cart": "Add to Cart",
                    "buy_now": "Order Now",
                    "sold_out": "Sold Out",
                    "reviews": "reviews",
                }
            },
            "cart": {
                "title": "Your Shopping Bag",
                "empty": "Your bag is currently empty.",
                "subtotal": "Subtotal",
                "checkout": "Proceed to Checkout",
                "remove": "Remove",
            },
        },
        indent=2,
    )

    # ------------------------------------------------------------------
    # 3. layout/theme.liquid
    # ------------------------------------------------------------------
    files["layout/theme.liquid"] = """<!doctype html>
<html lang="{{ request.locale.iso_code }}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="{{ settings.color_primary | default: '#0B3D2E' }}">
  <link rel="canonical" href="{{ canonical_url }}">
  <title>
    {{ page_title }}
    {%- if current_tags %} &ndash; tagged "{{ current_tags | join: ', ' }}"{% endif -%}
    {%- if current_page != 1 %} &ndash; Page {{ current_page }}{% endif -%}
    {%- unless page_title contains shop.name %} &ndash; {{ shop.name }}{% endunless -%}
  </title>
  {% if page_description %}
    <meta name="description" content="{{ page_description | escape }}">
  {% endif %}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  {{ content_for_header }}
  {{ 'theme.css' | asset_url | stylesheet_tag }}
  <style>
    :root {
      --df-primary: {{ settings.color_primary | default: '#0B3D2E' }};
      --df-secondary: {{ settings.color_secondary | default: '#145A32' }};
      --df-cream: {{ settings.color_hero_cream | default: '#F1EFE9' }};
      --df-surface: {{ settings.color_surface | default: '#FAFBF9' }};
      --df-ink: {{ settings.color_ink | default: '#14231C' }};
    }
  </style>
  <script>
    window.DFORD_SETTINGS = {
      couponCode: {{ settings.coupon_code | default: 'D4RD' | json }},
      couponPercent: {{ settings.coupon_percent | default: 20 | json }},
      freeShippingThreshold: {{ settings.free_shipping_threshold | default: 100 | json }},
      moneyFormat: {{ shop.money_format | json }},
      rootUrl: {{ routes.root_url | json }},
      cartUrl: {{ routes.cart_url | json }},
      cartAddUrl: {{ routes.cart_add_url | json }},
      cartChangeUrl: {{ routes.cart_change_url | json }},
      hasShopifyCart: {% if cart.item_count > 0 or collections.all.products.size > 0 %}true{% else %}false{% endif %},
      assets: {
        'dford-logo.png': {{ 'dford-logo.png' | asset_url | json }},
        'hero-comfort-recovery.jpg': {{ 'hero-comfort-recovery.jpg' | asset_url | json }},
        'product-massage-gun.jpg': {{ 'product-massage-gun.jpg' | asset_url | json }},
        'product-neck-massager.jpg': {{ 'product-neck-massager.jpg' | asset_url | json }},
        'product-eye-massager.jpg': {{ 'product-eye-massager.jpg' | asset_url | json }},
        'product-foot-massager.jpg': {{ 'product-foot-massager.jpg' | asset_url | json }},
        'product-ergonomic-pillow.jpg': {{ 'product-ergonomic-pillow.jpg' | asset_url | json }}
      }
    };
  </script>
</head>
{%- assign is_policy_page = false -%}
{%- assign df_path = request.path | downcase -%}
{%- if template.suffix == 'shipping-delivery' or template.suffix == 'returns-exchanges' or template.suffix == 'faqs' or df_path contains 'shipping-delivery' or df_path contains 'returns-exchanges' or df_path contains 'faq' -%}
  {%- assign is_policy_page = true -%}
{%- endif -%}
<body class="df-body{% if is_policy_page %} df-policy-theme{% endif %}">
  <a class="df-skip-link" href="#MainContent">{{ 'general.accessibility.skip_to_content' | t }}</a>

  {% section 'announcement-bar' %}
  {% section 'header' %}

  <main id="MainContent" role="main" tabindex="-1">
    {{ content_for_layout }}
  </main>

  {% section 'footer' %}

  {% render 'side-menu-drawer' %}
  {% render 'cart-drawer' %}
  {% render 'store-modals' %}

  <div id="df-toast" class="df-toast" role="status" aria-live="polite" hidden>
    <span class="df-toast-dot">&#10003;</span>
    <span id="df-toast-text"></span>
  </div>

  <script src="{{ 'theme.js' | asset_url }}" defer></script>
</body>
</html>
"""

    # ------------------------------------------------------------------
    # 4. snippets/
    # ------------------------------------------------------------------
    files["snippets/social-bubbles.liquid"] = """{%- assign x_url = settings.social_x_link | default: 'https://x.com/DFORD_77' -%}
{%- assign pin_url = settings.social_pinterest_link | default: 'https://pin.it/6iQ4ckhuX' -%}
{%- assign tt_url = settings.social_tiktok_link | default: 'https://www.tiktok.com/@dford971?_r=1&_t=ZS-9CJtgTz0S5o' -%}
{%- assign ig_url = settings.social_instagram_link | default: 'https://www.instagram.com/dford77_v64?cnvx=MTE2b3ZxbWp4eXdqaA==' -%}
{%- assign surface_mode = surface | default: 'dark' -%}
<div class="df-social-wrap df-social-{{ surface_mode }}">
  <p class="df-social-title">Follow Us</p>
  <div class="df-social-row">
    <a href="{{ x_url }}" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on X" class="df-social-bubble">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    </a>
    <a href="{{ pin_url }}" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on Pinterest" class="df-social-bubble">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.238 2.636 7.856 6.357 9.317-.087-.791-.167-2.006.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.853 0 1.264.641 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z"/></svg>
    </a>
    <a href="{{ tt_url }}" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on TikTok" class="df-social-bubble">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg>
    </a>
    <a href="{{ ig_url }}" target="_blank" rel="noopener noreferrer" aria-label="Follow DFORD on Instagram" class="df-social-bubble">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
    </a>
  </div>
</div>
"""

    files["snippets/product-card.liquid"] = """{%- assign coupon = settings.coupon_code | default: 'D4RD' -%}
{%- assign discount_pct = settings.coupon_percent | default: 20 -%}
{%- if product != blank -%}
  {%- assign card_title = product.title -%}
  {%- assign card_url = product.url -%}
  {%- assign card_cat = product.type | default: 'COMFORT & RECOVERY' | upcase -%}
  {%- assign card_price = product.price | money -%}
  {%- assign card_compare = product.compare_at_price | money -%}
  {%- assign card_has_compare = false -%}
  {%- if product.compare_at_price > product.price -%}
    {%- assign card_has_compare = true -%}
  {%- endif -%}
  {%- assign card_variant_id = product.selected_or_first_available_variant.id -%}
  {%- assign card_badge = badge | default: 'LIMITED RUN' -%}
  <article class="df-card" data-category="{{ card_cat | handleize }}">
    <a href="{{ card_url }}" class="df-card-media">
      <span class="df-card-badge">{{ card_badge }}</span>
      {% if product.featured_image %}
        <img src="{{ product.featured_image | image_url: width: 640 }}" alt="{{ card_title | escape }}" loading="lazy">
      {% else %}
        <img src="{{ 'product-massage-gun.jpg' | asset_url }}" alt="{{ card_title | escape }}" loading="lazy">
      {% endif %}
    </a>
    <p class="df-card-cat">{{ card_cat }}</p>
    <h3 class="df-card-title"><a href="{{ card_url }}">{{ card_title }}</a></h3>
    <div class="df-card-rating">
      <span class="df-stars" aria-label="4.9 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
      <span class="df-rating-text">4.9</span>
    </div>
    <div class="df-card-price-row">
      <span class="df-card-price">{{ card_price }}</span>
      {% if card_has_compare %}
        <span class="df-card-compare">{{ card_compare }}</span>
      {% endif %}
    </div>
    <div class="df-card-coupon">
      Up to {{ discount_pct }}% off &middot; Code <strong>{{ coupon }}</strong>
    </div>
    <div class="df-card-actions">
      <button type="button" class="df-btn-outline" data-add-to-cart="{{ card_variant_id }}" data-product-title="{{ card_title | escape }}">
        Add to Cart
      </button>
      <a href="{{ card_url }}" class="df-btn-solid">
        Order Now &#8599;
      </a>
    </div>
  </article>
{%- else -%}
  <article class="df-card" data-category="{{ df_cat_id | default: 'all' }}" data-collection-tags="{{ df_tags | default: 'featured' }}" data-df-id="{{ df_id }}">
    <button type="button" class="df-card-media df-card-trigger" data-open-pdp="{{ df_id }}" aria-label="Inspect {{ df_title | escape }}">
      <span class="df-card-badge">{{ df_badge | default: 'LIMITED RUN' }}</span>
      {% if df_svg == 'scalp' %}
        <svg viewBox="0 0 240 180" width="100%" height="100%" aria-label="{{ df_title | escape }}"><rect width="240" height="180" fill="#F5F3ED"/><circle cx="120" cy="86" r="46" fill="#0B3D2E"/><circle cx="102" cy="116" r="10" fill="#8BC39E"/><circle cx="138" cy="116" r="10" fill="#8BC39E"/><rect x="92" y="138" width="56" height="10" rx="5" fill="#145A32"/></svg>
      {% elsif df_svg == 'lumbar' %}
        <svg viewBox="0 0 240 180" width="100%" height="100%" aria-label="{{ df_title | escape }}"><rect width="240" height="180" fill="#F5F3ED"/><rect x="34" y="64" width="172" height="52" rx="22" fill="#0B3D2E"/><rect x="86" y="72" width="68" height="36" rx="14" fill="#239B56"/><circle cx="120" cy="90" r="9" fill="#F1EFE9"/></svg>
      {% else %}
        <img src="{{ df_img | asset_url }}" alt="{{ df_title | escape }}" loading="lazy">
      {% endif %}
    </button>
    <p class="df-card-cat">{{ df_cat_label | default: 'COMFORT & RECOVERY' }}</p>
    <h3 class="df-card-title"><button type="button" class="df-title-trigger" data-open-pdp="{{ df_id }}">{{ df_title }}</button></h3>
    <div class="df-card-rating">
      <span class="df-stars" aria-label="4.9 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
      <span class="df-rating-text">{{ df_rating | default: '4.9 (240)' }}</span>
    </div>
    <div class="df-card-price-row">
      <span class="df-card-price">{{ df_price }}</span>
      <span class="df-card-compare">{{ df_compare }}</span>
    </div>
    <div class="df-card-coupon">
      Up to {{ discount_pct }}% off &middot; Code <strong>{{ coupon }}</strong>
    </div>
    <div class="df-card-actions">
      <button type="button" class="df-btn-outline" data-df-add="{{ df_id }}">
        Add to Cart
      </button>
      <button type="button" class="df-btn-solid" data-df-buy="{{ df_id }}">
        Order Now &#8599;
      </button>
    </div>
  </article>
{%- endif -%}
"""

    files["snippets/store-modals.liquid"] = """<!-- Product Detail + Verified Reviews Modal -->
<div id="df-pdp-modal" class="df-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="Product details">
  <div class="df-modal-overlay" data-close-modals></div>
  <div class="df-modal-box df-modal-lg">
    <button type="button" class="df-modal-close df-icon-circle" data-close-modals aria-label="Close product modal">&times;</button>
    <div id="df-pdp-modal-body"></div>
  </div>
</div>

<!-- Express Checkout Modal -->
<div id="df-checkout-modal" class="df-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="Express Checkout">
  <div class="df-modal-overlay" data-close-modals></div>
  <div class="df-modal-box df-modal-md">
    <button type="button" class="df-modal-close df-icon-circle" data-close-modals aria-label="Close checkout">&times;</button>
    <div id="df-checkout-modal-body"></div>
  </div>
</div>

<!-- Account & Order Tracking Modal -->
<div id="df-account-modal" class="df-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="Account & Order Tracking">
  <div class="df-modal-overlay" data-close-modals></div>
  <div class="df-modal-box df-modal-md">
    <button type="button" class="df-modal-close df-icon-circle" data-close-modals aria-label="Close account modal">&times;</button>
    <div id="df-account-modal-body"></div>
  </div>
</div>
"""

    files["snippets/side-menu-drawer.liquid"] = """<div id="df-side-drawer" class="df-drawer-backdrop" hidden role="dialog" aria-modal="true" aria-label="Side navigation menu">
  <div class="df-drawer-overlay" data-close-drawer></div>
  <aside class="df-side-panel">
    <div class="df-side-top">
      <div class="df-side-brand-row">
        <a href="{{ routes.root_url }}" class="df-side-brand">{{ shop.name | default: 'DFORD' }}</a>
        <button type="button" class="df-side-close" data-close-drawer aria-label="Close menu">&times;</button>
      </div>
      <p class="df-side-tagline">Explore a world of considered essentials.</p>
      <form action="{{ routes.search_url }}" method="get" class="df-side-search">
        <input type="search" name="q" placeholder="Find your favorite..." aria-label="Search store">
        <button type="submit" aria-label="Search">&#128269;</button>
      </form>
    </div>

    <nav class="df-side-nav" aria-label="Main collections">
      <ul class="df-side-list">
        <li><a href="{{ routes.all_products_collection_url }}"><span>Shop All</span><span>&rarr;</span></a></li>
        <li><a href="#curated-collection" data-close-drawer><span>Massage Guns</span><span>&rarr;</span></a></li>
        <li><a href="#curated-collection" data-close-drawer><span>Neck &amp; Back</span><span>&rarr;</span></a></li>
        <li><a href="#curated-collection" data-close-drawer><span>Eye &amp; Scalp</span><span>&rarr;</span></a></li>
        <li><a href="#curated-collection" data-close-drawer><span>Foot &amp; Leg</span><span>&rarr;</span></a></li>
        <li><a href="#curated-collection" data-close-drawer><span>Sleep &amp; Support</span><span>&rarr;</span></a></li>
        <li><a href="#flash-deals" data-close-drawer><span>Flash Deals</span><span>&rarr;</span></a></li>
      </ul>

      <div class="df-side-help">
        <p class="df-side-help-label">Here to Help</p>
        <ul class="df-side-help-list">
          <li><a href="/pages/shipping-delivery"><span>Shipping &amp; Delivery</span><span>&rarr;</span></a></li>
          <li><a href="/pages/returns-exchanges"><span>Returns &amp; Exchanges</span><span>&rarr;</span></a></li>
          <li><a href="/pages/faqs"><span>FAQs</span><span>&rarr;</span></a></li>
          <li><a href="{{ routes.cart_url }}"><span>My Bag</span><span>&rarr;</span></a></li>
        </ul>
        <div class="df-side-social">
          {% render 'social-bubbles', surface: 'light' %}
        </div>
      </div>
    </nav>
  </aside>
</div>
"""

    files["snippets/cart-drawer.liquid"] = """<div id="df-cart-drawer" class="df-drawer-backdrop" hidden role="dialog" aria-modal="true" aria-label="Shopping Bag">
  <div class="df-drawer-overlay" data-close-cart></div>
  <aside class="df-cart-panel">
    <div class="df-cart-head">
      <div>
        <p class="df-cart-eyebrow">Your Selection</p>
        <h2>Shopping Bag (<span id="df-cart-drawer-count">{{ cart.item_count }}</span>)</h2>
      </div>
      <button type="button" class="df-icon-circle" data-close-cart aria-label="Close bag">&times;</button>
    </div>

    <div id="df-cart-drawer-items" class="df-cart-items">
      {% if cart.item_count == 0 %}
        <div class="df-cart-empty">
          <p class="df-cart-empty-title">Your bag is empty</p>
          <p class="df-cart-empty-sub">Add percussion massage guns, heated neck massagers, or sleep comfort essentials.</p>
          <a href="{{ routes.all_products_collection_url }}" class="df-btn-solid" data-close-cart>Explore Collection</a>
        </div>
      {% else %}
        {% for item in cart.items %}
          <div class="df-cart-row" data-line-key="{{ item.key }}">
            {% if item.image %}
              <img src="{{ item.image | image_url: width: 160 }}" alt="{{ item.title | escape }}">
            {% endif %}
            <div class="df-cart-row-info">
              <p class="df-cart-row-title">{{ item.product.title }}</p>
              {% unless item.product.has_only_default_variant %}
                <p class="df-cart-row-variant">{{ item.variant.title }}</p>
              {% endunless %}
              <p class="df-cart-row-price">{{ item.final_line_price | money }}</p>
              <div class="df-qty-controls">
                <button type="button" data-cart-qty="{{ item.key }}" data-next-qty="{{ item.quantity | minus: 1 }}">-</button>
                <span>{{ item.quantity }}</span>
                <button type="button" data-cart-qty="{{ item.key }}" data-next-qty="{{ item.quantity | plus: 1 }}">+</button>
                <button type="button" class="df-remove-link" data-cart-qty="{{ item.key }}" data-next-qty="0">Remove</button>
              </div>
            </div>
          </div>
        {% endfor %}
      {% endif %}
    </div>

    <div class="df-cart-foot">
      <form id="df-drawer-coupon-form" class="df-coupon-form">
        <input type="text" id="df-drawer-coupon-input" placeholder="Coupon code ({{ settings.coupon_code | default: 'D4RD' }})" aria-label="Discount code">
        <button type="submit" class="df-btn-outline">Apply</button>
      </form>
      <p id="df-drawer-coupon-note" class="df-coupon-note"></p>

      <div class="df-cart-subtotal-row">
        <span>Subtotal</span>
        <strong id="df-cart-drawer-subtotal">{{ cart.total_price | money }}</strong>
      </div>
      <div class="df-cart-foot-actions">
        <a href="{{ routes.cart_url }}" class="df-btn-outline">View Bag</a>
        <a href="/checkout" id="df-checkout-link" class="df-btn-solid">Checkout &rarr;</a>
      </div>
    </div>
  </aside>
</div>
"""

    # ------------------------------------------------------------------
    # 5. sections/ (All sections include complete {% schema %}...{% endschema %})
    # ------------------------------------------------------------------
    files["sections/announcement-bar.liquid"] = """<div class="df-promo-bar">
  <div class="df-promo-inner">
    <p id="df-promo-text" class="df-promo-text">
      {{ section.settings.message_1 }}
    </p>
  </div>
</div>
<script>
  window.DFORD_PROMOS = [
    {{ section.settings.message_1 | json }},
    {{ section.settings.message_2 | json }},
    {{ section.settings.message_3 | json }}
  ].filter(Boolean);
</script>
{% schema %}
{
  "name": "Announcement Bar",
  "settings": [
    {
      "type": "text",
      "id": "message_1",
      "label": "Message 1",
      "default": "Comfort & Recovery Event — Save 20% with Code D4RD & Complimentary Delivery Over $100"
    },
    {
      "type": "text",
      "id": "message_2",
      "label": "Message 2",
      "default": "Use Code D4RD at Checkout for 20% Off Massage Guns, Neck Wraps & Sleep Essentials"
    },
    {
      "type": "text",
      "id": "message_3",
      "label": "Message 3",
      "default": "DFORD Dropshipping Store · Direct AliExpress Supplier Delivery in 15–35 Days"
    }
  ]
}
{% endschema %}
"""

    files["sections/header.liquid"] = """{%- assign is_policy = false -%}
{%- assign df_path = request.path | downcase -%}
{%- if template.suffix == 'shipping-delivery' or template.suffix == 'returns-exchanges' or template.suffix == 'faqs' or df_path contains 'shipping-delivery' or df_path contains 'returns-exchanges' or df_path contains 'faq' -%}
  {%- assign is_policy = true -%}
{%- endif -%}
<header class="df-header{% if is_policy %} df-header-dark{% endif %}">
  <div class="df-header-bar">
    <div class="df-header-left">
      <button type="button" class="df-menu-btn" data-open-drawer aria-label="Open menu">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <a href="{{ routes.root_url }}" class="df-logo-link" aria-label="{{ shop.name }} home">
        <span class="df-logo-badge">
          {% if section.settings.logo != blank %}
            <img src="{{ section.settings.logo | image_url: width: 120 }}" alt="{{ shop.name }} Logo">
          {% else %}
            <img src="{{ 'dford-logo.png' | asset_url }}" alt="{{ shop.name }} Logo">
          {% endif %}
        </span>
        <span class="df-logo-wordmark">{{ shop.name | default: 'DFORD' }}</span>
      </a>
    </div>

    <div class="df-search-wrap">
      <form action="{{ routes.search_url }}" method="get" class="df-search-desktop" role="search" data-live-search-form>
        <input type="search" name="q" value="{{ search.terms | escape }}" placeholder="{{ 'general.search.placeholder' | t }}" aria-label="{{ 'general.search.placeholder' | t }}" data-live-search-input autocomplete="off">
        <button type="submit" aria-label="{{ 'general.search.submit' | t }}">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
      </form>
      <div id="df-search-results" class="df-search-dropdown" hidden></div>
    </div>

    <div class="df-header-actions">
      <button type="button" class="df-icon-btn" data-open-account aria-label="Account &amp; Orders">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </button>
      <a href="/pages/faqs" class="df-icon-btn df-hide-xs" aria-label="FAQs & Help">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      </a>
      <button type="button" class="df-bag-btn" data-open-cart aria-label="Shopping bag">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span class="df-bag-label">Bag</span>
        <span id="df-header-cart-count" class="df-bag-count">{{ cart.item_count }}</span>
      </button>
    </div>
  </div>

  <div class="df-search-mobile-wrap">
    <form action="{{ routes.search_url }}" method="get" class="df-search-mobile" role="search" data-live-search-form>
      <input type="search" name="q" value="{{ search.terms | escape }}" placeholder="{{ 'general.search.placeholder' | t }}" aria-label="{{ 'general.search.placeholder' | t }}" data-live-search-input autocomplete="off">
      <button type="submit" aria-label="{{ 'general.search.submit' | t }}">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      </button>
    </form>
  </div>

  <nav class="df-subnav" aria-label="Storefront navigation">
    <div class="df-subnav-inner">
      <a href="{{ routes.all_products_collection_url }}">Shop All</a>
      <a href="{{ routes.root_url }}#flash-deals">Flash Deals <span class="df-new-pill">HOT</span></a>
      <a href="{{ routes.root_url }}#curated-collection">Curated Collection</a>
      <a href="/pages/shipping-delivery">Shipping &amp; Delivery</a>
      <a href="/pages/returns-exchanges">Returns &amp; Exchanges</a>
      <a href="/pages/faqs">FAQs</a>
    </div>
  </nav>
</header>
{% schema %}
{
  "name": "Header",
  "settings": [
    {
      "type": "image_picker",
      "id": "logo",
      "label": "Custom Metallic DF Logo (optional)"
    }
  ]
}
{% endschema %}
"""

    files["sections/hero-banner.liquid"] = """<section class="df-hero">
  <div class="df-hero-inner">
    <div class="df-hero-copy">
      <p class="df-hero-eyebrow">
        <span class="df-hero-line" aria-hidden="true"></span>
        <span>{{ section.settings.eyebrow }}</span>
      </p>
      <h1 class="df-hero-title">
        {{ section.settings.heading_line_1 }}<br>
        {{ section.settings.heading_line_2 }}<br>
        <span class="df-hero-italic">{{ section.settings.heading_accent }}</span>
      </h1>
      <p class="df-hero-sub">{{ section.settings.subtext }}</p>
      <div class="df-hero-ctas">
        <a href="{{ section.settings.primary_link | default: '#curated-collection' }}" class="df-hero-btn">
          <span>{{ section.settings.primary_label }}</span>
          <span>&rarr;</span>
        </a>
        <a href="{{ section.settings.secondary_link | default: '#our-story' }}" class="df-hero-link">
          {{ section.settings.secondary_label }}
        </a>
      </div>
      <p class="df-hero-footnote">{{ section.settings.footnote }}</p>
    </div>

    <div class="df-hero-media">
      {% if section.settings.hero_image != blank %}
        <img src="{{ section.settings.hero_image | image_url: width: 1400 }}" alt="{{ section.settings.heading_line_1 | escape }}">
      {% else %}
        <img src="{{ 'hero-comfort-recovery.jpg' | asset_url }}" alt="DFORD comfort and recovery essentials">
      {% endif %}
      <div class="df-hero-feather" aria-hidden="true"></div>
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Hero Split Banner",
  "settings": [
    {
      "type": "image_picker",
      "id": "hero_image",
      "label": "Hero Photo"
    },
    {
      "type": "text",
      "id": "eyebrow",
      "label": "Eyebrow",
      "default": "Everyday Comfort & Recovery"
    },
    {
      "type": "text",
      "id": "heading_line_1",
      "label": "Heading Line 1",
      "default": "Deep relief."
    },
    {
      "type": "text",
      "id": "heading_line_2",
      "label": "Heading Line 2",
      "default": "Daily calm."
    },
    {
      "type": "text",
      "id": "heading_accent",
      "label": "Accent Word (Italic Emerald)",
      "default": "Naturally."
    },
    {
      "type": "textarea",
      "id": "subtext",
      "label": "Description",
      "default": "Whisper-quiet percussion massage guns, heated shiatsu wraps, and ergonomic rest essentials thoughtfully selected for deep comfort at home."
    },
    {
      "type": "text",
      "id": "primary_label",
      "label": "Primary Button Label",
      "default": "Explore the Collection"
    },
    {
      "type": "url",
      "id": "primary_link",
      "label": "Primary Button Link"
    },
    {
      "type": "text",
      "id": "secondary_label",
      "label": "Secondary Link Label",
      "default": "Our Story"
    },
    {
      "type": "url",
      "id": "secondary_link",
      "label": "Secondary Link URL"
    },
    {
      "type": "text",
      "id": "footnote",
      "label": "Desktop Footnote",
      "default": "Curated quality · Timeless design"
    }
  ],
  "presets": [
    {
      "name": "Hero Split Banner"
    }
  ]
}
{% endschema %}
"""

    files["sections/trust-strip.liquid"] = """<section class="df-trust-strip">
  <div class="df-trust-grid">
    <div class="df-trust-item">
      <div class="df-trust-icon">&#128666;</div>
      <div>
        <p class="df-trust-title">{{ section.settings.t1_title }}</p>
        <p class="df-trust-sub">{{ section.settings.t1_sub }}</p>
      </div>
    </div>
    <div class="df-trust-item">
      <div class="df-trust-icon">&#10004;</div>
      <div>
        <p class="df-trust-title">{{ section.settings.t2_title }}</p>
        <p class="df-trust-sub">{{ section.settings.t2_sub }}</p>
      </div>
    </div>
    <div class="df-trust-item">
      <div class="df-trust-icon">&#127807;</div>
      <div>
        <p class="df-trust-title">{{ section.settings.t3_title }}</p>
        <p class="df-trust-sub">{{ section.settings.t3_sub }}</p>
      </div>
    </div>
    <div class="df-trust-item">
      <div class="df-trust-icon">&#8635;</div>
      <div>
        <p class="df-trust-title">{{ section.settings.t4_title }}</p>
        <p class="df-trust-sub">{{ section.settings.t4_sub }}</p>
      </div>
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Trust Strip",
  "settings": [
    { "type": "text", "id": "t1_title", "label": "Item 1 Title", "default": "Complimentary Delivery" },
    { "type": "text", "id": "t1_sub", "label": "Item 1 Subtitle", "default": "On orders over $100" },
    { "type": "text", "id": "t2_title", "label": "Item 2 Title", "default": "Quality Guarantee" },
    { "type": "text", "id": "t2_sub", "label": "Item 2 Subtitle", "default": "Carefully selected materials" },
    { "type": "text", "id": "t3_title", "label": "Item 3 Title", "default": "Ergonomic Relief" },
    { "type": "text", "id": "t3_sub", "label": "Item 3 Subtitle", "default": "Vetted AliExpress partners" },
    { "type": "text", "id": "t4_title", "label": "Item 4 Title", "default": "7-Day Damage Cover" },
    { "type": "text", "id": "t4_sub", "label": "Item 4 Subtitle", "default": "Protected global transit" }
  ],
  "presets": [
    {
      "name": "Trust Strip"
    }
  ]
}
{% endschema %}
"""

    files["sections/category-medallions.liquid"] = """<section class="df-section">
  <div class="df-container">
    <div class="df-section-head">
      <div>
        <p class="df-eyebrow">Shop By Relief Need</p>
        <h2 class="df-h2">{{ section.settings.heading }}</h2>
      </div>
      <a href="{{ routes.all_products_collection_url }}" class="df-text-link">Browse All &rarr;</a>
    </div>

    <div class="df-medallions-grid">
      {% if section.blocks.size > 0 %}
        {% for block in section.blocks %}
          <a href="{{ block.settings.collection.url | default: '#curated-collection' }}" class="df-medallion" {{ block.shopify_attributes }}>
            <div class="df-medallion-ring">
              {% if block.settings.image != blank %}
                <img src="{{ block.settings.image | image_url: width: 320 }}" alt="{{ block.settings.title | escape }}">
              {% elsif block.settings.fallback_asset != blank %}
                <img src="{{ block.settings.fallback_asset | asset_url }}" alt="{{ block.settings.title | escape }}">
              {% else %}
                <img src="{{ 'product-massage-gun.jpg' | asset_url }}" alt="{{ block.settings.title | escape }}">
              {% endif %}
            </div>
            <p class="df-medallion-title">{{ block.settings.title }}</p>
            <p class="df-medallion-sub">{{ block.settings.subtitle }}</p>
          </a>
        {% endfor %}
      {% else %}
        <a href="#curated-collection" class="df-medallion" data-filter-category="massage-guns">
          <div class="df-medallion-ring"><img src="{{ 'product-massage-gun.jpg' | asset_url }}" alt="Massage Guns"></div>
          <p class="df-medallion-title">Massage Guns</p>
          <p class="df-medallion-sub">Deep tissue percussion</p>
        </a>
        <a href="#curated-collection" class="df-medallion" data-filter-category="neck-back">
          <div class="df-medallion-ring"><img src="{{ 'product-neck-massager.jpg' | asset_url }}" alt="Neck &amp; Back"></div>
          <p class="df-medallion-title">Neck &amp; Back</p>
          <p class="df-medallion-sub">Shiatsu &amp; heated relief</p>
        </a>
        <a href="#curated-collection" class="df-medallion" data-filter-category="eye-head">
          <div class="df-medallion-ring"><img src="{{ 'product-eye-massager.jpg' | asset_url }}" alt="Eye &amp; Scalp"></div>
          <p class="df-medallion-title">Eye &amp; Scalp</p>
          <p class="df-medallion-sub">Temple &amp; ocular calm</p>
        </a>
        <a href="#curated-collection" class="df-medallion" data-filter-category="foot-leg">
          <div class="df-medallion-ring"><img src="{{ 'product-foot-massager.jpg' | asset_url }}" alt="Foot &amp; Leg"></div>
          <p class="df-medallion-title">Foot &amp; Leg</p>
          <p class="df-medallion-sub">Compression &amp; reflexology</p>
        </a>
        <a href="#curated-collection" class="df-medallion" data-filter-category="sleep-pillows">
          <div class="df-medallion-ring"><img src="{{ 'product-ergonomic-pillow.jpg' | asset_url }}" alt="Sleep &amp; Support"></div>
          <p class="df-medallion-title">Sleep &amp; Support</p>
          <p class="df-medallion-sub">Ergonomic rest essentials</p>
        </a>
      {% endif %}
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Category Medallions",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Curated Comfort Categories"
    }
  ],
  "blocks": [
    {
      "type": "category",
      "name": "Category Circle",
      "settings": [
        { "type": "text", "id": "title", "label": "Title", "default": "Massage Guns" },
        { "type": "text", "id": "subtitle", "label": "Subtitle", "default": "Deep tissue percussion" },
        { "type": "collection", "id": "collection", "label": "Collection" },
        { "type": "image_picker", "id": "image", "label": "Category Image" },
        { "type": "text", "id": "fallback_asset", "label": "Asset Filename Fallback", "default": "product-massage-gun.jpg" }
      ]
    }
  ],
  "presets": [
    {
      "name": "Category Medallions"
    }
  ]
}
{% endschema %}
"""

    files["sections/flash-deals.liquid"] = """<section id="flash-deals" class="df-section df-section-soft">
  <div class="df-container">
    <div class="df-section-head df-head-wrap">
      <div>
        <p class="df-eyebrow">{{ section.settings.eyebrow }}</p>
        <h2 class="df-h2">{{ section.settings.heading }}</h2>
      </div>
      <div class="df-countdown" aria-label="Flash deals countdown">
        <span class="df-count-label">Ends in</span>
        <span id="df-cd-hours" class="df-count-box">04</span>:
        <span id="df-cd-mins" class="df-count-box">38</span>:
        <span id="df-cd-secs" class="df-count-box">22</span>
      </div>
    </div>

    <div class="df-product-grid">
      {%- assign col = collections[section.settings.collection] | default: collections.all -%}
      {%- if col != blank and col.products.size > 0 -%}
        {% for prod in col.products limit: section.settings.products_limit %}
          {% render 'product-card', product: prod, badge: 'LIMITED RUN' %}
        {% endfor %}
      {%- else -%}
        {% render 'product-card', df_id: 'df-gun-01', df_title: 'Deep Tissue Percussion Massage Gun', df_cat_label: 'MASSAGE GUNS', df_cat_id: 'massage-guns', df_price: '$79.00', df_compare: '$129.00', df_rating: '4.9 (284)', df_badge: 'LIMITED RUN', df_img: 'product-massage-gun.jpg' %}
        {% render 'product-card', df_id: 'df-neck-02', df_title: 'Shiatsu Heated Neck & Shoulder Massager', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_price: '$64.00', df_compare: '$98.00', df_rating: '4.9 (312)', df_badge: 'LIMITED RUN', df_img: 'product-neck-massager.jpg' %}
        {% render 'product-card', df_id: 'df-eye-03', df_title: 'Warm Compress Eye & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_price: '$58.00', df_compare: '$89.00', df_rating: '4.8 (196)', df_badge: 'LIMITED RUN', df_img: 'product-eye-massager.jpg' %}
        {% render 'product-card', df_id: 'df-foot-04', df_title: 'Heated Air-Compression Foot & Calf Massager', df_cat_label: 'FOOT & LEG', df_cat_id: 'foot-leg', df_price: '$94.00', df_compare: '$145.00', df_rating: '4.9 (174)', df_badge: 'LIMITED RUN', df_img: 'product-foot-massager.jpg' %}
      {%- endif -%}
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Flash Deals",
  "settings": [
    { "type": "text", "id": "eyebrow", "label": "Eyebrow", "default": "Limited Recovery Offer" },
    { "type": "text", "id": "heading", "label": "Heading", "default": "Flash Deals" },
    { "type": "collection", "id": "collection", "label": "Flash Deals Collection" },
    { "type": "range", "id": "products_limit", "label": "Products to Show", "min": 2, "max": 8, "step": 2, "default": 4 }
  ],
  "presets": [
    {
      "name": "Flash Deals"
    }
  ]
}
{% endschema %}
"""

    files["sections/featured-collection.liquid"] = """<section id="curated-collection" class="df-section">
  <div class="df-container">
    <div class="df-section-head df-head-wrap">
      <div>
        <p class="df-eyebrow">{{ section.settings.eyebrow }}</p>
        <h2 class="df-h2">{{ section.settings.heading }}</h2>
      </div>
      <div class="df-tabs" role="tablist" aria-label="Filter collection">
        <button type="button" class="df-tab is-active" data-tab-filter="all">All (7)</button>
        <button type="button" class="df-tab" data-tab-filter="featured">Featured</button>
        <button type="button" class="df-tab" data-tab-filter="best-sellers">Best Sellers</button>
        <button type="button" class="df-tab" data-tab-filter="new-arrivals">New Arrivals</button>
      </div>
    </div>

    <div class="df-coupon-bar">
      <div>
        <p class="df-coupon-bar-title">
          Extra {{ settings.coupon_percent | default: 20 }}% Off with Coupon Code <strong>{{ settings.coupon_code | default: 'D4RD' }}</strong>
        </p>
        <p class="df-coupon-bar-sub">Apply your coupon code below to activate instant checkout savings.</p>
      </div>
      <form id="df-inline-coupon-form" class="df-coupon-form">
        <input type="text" id="df-inline-coupon-input" placeholder="Enter coupon ({{ settings.coupon_code | default: 'D4RD' }})" aria-label="Enter coupon code">
        <button type="submit" class="df-btn-solid">Apply Code</button>
      </form>
    </div>

    <div id="df-curated-grid" class="df-product-grid">
      {%- assign col = collections[section.settings.collection] | default: collections.all -%}
      {%- if col != blank and col.products.size > 0 -%}
        {% for prod in col.products limit: section.settings.products_limit %}
          {% render 'product-card', product: prod, badge: 'CURATED' %}
        {% endfor %}
      {%- else -%}
        {% render 'product-card', df_id: 'df-gun-01', df_title: 'Deep Tissue Percussion Massage Gun', df_cat_label: 'MASSAGE GUNS', df_cat_id: 'massage-guns', df_tags: 'featured best-sellers', df_price: '$79.00', df_compare: '$129.00', df_rating: '4.9 (284)', df_badge: 'LIMITED RUN', df_img: 'product-massage-gun.jpg' %}
        {% render 'product-card', df_id: 'df-neck-02', df_title: 'Shiatsu Heated Neck & Shoulder Massager', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'featured best-sellers', df_price: '$64.00', df_compare: '$98.00', df_rating: '4.9 (312)', df_badge: 'BEST SELLER', df_img: 'product-neck-massager.jpg' %}
        {% render 'product-card', df_id: 'df-eye-03', df_title: 'Warm Compress Eye & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured new-arrivals', df_price: '$58.00', df_compare: '$89.00', df_rating: '4.8 (196)', df_badge: 'NEW ARRIVAL', df_img: 'product-eye-massager.jpg' %}
        {% render 'product-card', df_id: 'df-foot-04', df_title: 'Heated Air-Compression Foot & Calf Massager', df_cat_label: 'FOOT & LEG', df_cat_id: 'foot-leg', df_tags: 'featured best-sellers', df_price: '$94.00', df_compare: '$145.00', df_rating: '4.9 (174)', df_badge: 'LIMITED RUN', df_img: 'product-foot-massager.jpg' %}
        {% render 'product-card', df_id: 'df-pillow-05', df_title: 'Orthopedic Cervical Contour Pillow & Wrap', df_cat_label: 'SLEEP & SUPPORT', df_cat_id: 'sleep-pillows', df_tags: 'featured new-arrivals', df_price: '$69.00', df_compare: '$104.00', df_rating: '4.9 (228)', df_badge: 'NEW ARRIVAL', df_img: 'product-ergonomic-pillow.jpg' %}
        {% render 'product-card', df_id: 'df-scalp-06', df_title: 'Cordless 4-Head Scalp & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured best-sellers new-arrivals', df_price: '$42.00', df_compare: '$62.00', df_rating: '4.8 (163)', df_badge: 'BEST SELLER', df_svg: 'scalp' %}
        {% render 'product-card', df_id: 'df-lumbar-07', df_title: 'Heated Graphene Lumbar & Back Relief Belt', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'best-sellers new-arrivals', df_price: '$54.00', df_compare: '$79.00', df_rating: '4.8 (141)', df_badge: 'NEW ARRIVAL', df_svg: 'lumbar' %}
      {%- endif -%}
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Featured Collection Grid",
  "settings": [
    { "type": "text", "id": "eyebrow", "label": "Eyebrow", "default": "Considered Essentials" },
    { "type": "text", "id": "heading", "label": "Heading", "default": "Curated Collection" },
    { "type": "collection", "id": "collection", "label": "Collection" },
    { "type": "range", "id": "products_limit", "label": "Max Products", "min": 4, "max": 16, "step": 2, "default": 8 }
  ],
  "presets": [
    {
      "name": "Featured Collection Grid"
    }
  ]
}
{% endschema %}
"""

    files["sections/editorial-banners.liquid"] = """<section class="df-section">
  <div class="df-container">
    <div class="df-editorial-grid">
      <div class="df-editorial-card df-editorial-cream">
        <div class="df-editorial-copy">
          <p class="df-eyebrow">{{ section.settings.left_eyebrow }}</p>
          <h3 class="df-h3">{{ section.settings.left_title }}</h3>
          <p class="df-editorial-sub">{{ section.settings.left_sub }}</p>
          <a href="{{ section.settings.left_link | default: '#curated-collection' }}" class="df-text-link">{{ section.settings.left_cta }} &rarr;</a>
        </div>
        <div class="df-editorial-media">
          <img src="{{ 'product-neck-massager.jpg' | asset_url }}" alt="{{ section.settings.left_title | escape }}">
        </div>
      </div>

      <div class="df-editorial-card df-editorial-sage">
        <div class="df-editorial-copy">
          <p class="df-eyebrow">{{ section.settings.right_eyebrow }}</p>
          <h3 class="df-h3">{{ section.settings.right_title }}</h3>
          <p class="df-editorial-sub">{{ section.settings.right_sub }}</p>
          <a href="{{ section.settings.right_link | default: '#curated-collection' }}" class="df-text-link">{{ section.settings.right_cta }} &rarr;</a>
        </div>
        <div class="df-editorial-media">
          <img src="{{ 'product-ergonomic-pillow.jpg' | asset_url }}" alt="{{ section.settings.right_title | escape }}">
        </div>
      </div>
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Split Editorial Banners",
  "settings": [
    { "type": "text", "id": "left_eyebrow", "label": "Left Eyebrow", "default": "Ergonomic Heated Relief" },
    { "type": "text", "id": "left_title", "label": "Left Title", "default": "Targeted warmth for neck & shoulder tension" },
    { "type": "text", "id": "left_sub", "label": "Left Subtitle", "default": "4D cordless kneading with soothing 42°C heat." },
    { "type": "text", "id": "left_cta", "label": "Left Link Text", "default": "Shop Neck & Back" },
    { "type": "url", "id": "left_link", "label": "Left Link URL" },
    { "type": "text", "id": "right_eyebrow", "label": "Right Eyebrow", "default": "Evening Recovery" },
    { "type": "text", "id": "right_title", "label": "Right Title", "default": "Deep cervical alignment & restorative sleep" },
    { "type": "text", "id": "right_sub", "label": "Right Subtitle", "default": "Organic bamboo-knit contour memory foam." },
    { "type": "text", "id": "right_cta", "label": "Right Link Text", "default": "Explore Sleep & Support" },
    { "type": "url", "id": "right_link", "label": "Right Link URL" }
  ],
  "presets": [
    {
      "name": "Split Editorial Banners"
    }
  ]
}
{% endschema %}
"""

    files["sections/story-journal.liquid"] = """<section id="our-story" class="df-story-section">
  <div class="df-container df-story-grid">
    <div>
      <p class="df-eyebrow">{{ section.settings.story_eyebrow }}</p>
      <h2 class="df-h2">{{ section.settings.story_heading }}</h2>
      <p class="df-story-copy">{{ section.settings.story_text }}</p>

      <div class="df-story-stats">
        <div>
          <p class="df-stat-num">15–35</p>
          <p class="df-stat-label">Business days global delivery</p>
        </div>
        <div>
          <p class="df-stat-num">7 Days</p>
          <p class="df-stat-label">Damaged or wrong item claim window</p>
        </div>
        <div>
          <p class="df-stat-num">4.9 / 5</p>
          <p class="df-stat-label">Average verified satisfaction</p>
        </div>
      </div>
    </div>

    <div class="df-journal-card">
      <p class="df-eyebrow">{{ section.settings.journal_eyebrow }}</p>
      <h3 class="df-h3">{{ section.settings.journal_heading }}</h3>
      <p class="df-journal-sub">{{ section.settings.journal_sub }}</p>

      {% form 'customer', class: 'df-newsletter-form' %}
        <input type="hidden" name="contact[tags]" value="newsletter">
        {% if form.posted_successfully? %}
          <p class="df-newsletter-ok">&#10003; Thank you for joining the DFORD Journal.</p>
        {% else %}
          <input type="email" name="contact[email]" required placeholder="Enter your email address..." aria-label="Email address">
          <button type="submit" class="df-btn-solid">Subscribe &rarr;</button>
        {% endif %}
      {% endform %}

      <div class="df-journal-social">
        {% render 'social-bubbles', surface: 'light' %}
      </div>
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Story, Newsletter & Social",
  "settings": [
    { "type": "text", "id": "story_eyebrow", "label": "Story Eyebrow", "default": "The DFORD Standard" },
    { "type": "text", "id": "story_heading", "label": "Story Heading", "default": "Built for physical comfort. Tuned for quiet recovery." },
    { "type": "textarea", "id": "story_text", "label": "Story Copy", "default": "Every comfort essential in the DFORD store—from brushless deep-tissue massage guns and heated shiatsu wraps to warm ocular compresses and bamboo-knit cervical pillows—is sourced from trusted AliExpress wellness suppliers for daily relief." },
    { "type": "text", "id": "journal_eyebrow", "label": "Journal Eyebrow", "default": "The DFORD Journal" },
    { "type": "text", "id": "journal_heading", "label": "Journal Heading", "default": "Receive private archive releases & seasonal dispatches." },
    { "type": "text", "id": "journal_sub", "label": "Journal Subtext", "default": "Thoughtful updates twice a month—early access to limited runs and complimentary delivery invitations." }
  ],
  "presets": [
    {
      "name": "Story, Newsletter & Social"
    }
  ]
}
{% endschema %}
"""

    files["sections/policy-page.liquid"] = """{%- assign mode = section.settings.policy_type | default: 'shipping-delivery' -%}
{%- if mode == 'shipping-delivery' -%}
  {%- assign pdf_url = settings.shipping_pdf_url -%}
  {%- assign pdf_cta = 'View Full Shipping & Delivery Policy (PDF)' -%}
{%- elsif mode == 'returns-exchanges' -%}
  {%- assign pdf_url = settings.returns_pdf_url -%}
  {%- assign pdf_cta = 'View Full Returns & Exchanges Policy (PDF)' -%}
{%- else -%}
  {%- assign pdf_url = settings.faq_pdf_url -%}
  {%- assign pdf_cta = 'View Full FAQ (PDF)' -%}
{%- endif -%}

<section class="df-policy-shell">
  <div class="df-policy-container">
    <div class="df-policy-top">
      <a href="{{ routes.root_url }}" class="df-policy-back">&larr; Back to Storefront</a>
      <nav class="df-policy-tabs" aria-label="Help policies">
        <a href="/pages/shipping-delivery" class="{% if mode == 'shipping-delivery' %}is-active{% endif %}">Shipping &amp; Delivery</a>
        <a href="/pages/returns-exchanges" class="{% if mode == 'returns-exchanges' %}is-active{% endif %}">Returns &amp; Exchanges</a>
        <a href="/pages/faqs" class="{% if mode == 'faqs' %}is-active{% endif %}">FAQs</a>
      </nav>
    </div>

    <div class="df-policy-note">
      DFORD is a Dropshipping store. Products are supplied by AliExpress.
    </div>

    {% if mode == 'shipping-delivery' %}
      <p class="df-policy-eyebrow">Here to Help · Global Logistics</p>
      <h1 class="df-policy-h1">Shipping &amp; Delivery Policy</h1>
      <p class="df-policy-intro">
        DFORD is a dropshipping store powered directly by vetted AliExpress suppliers (usually shipping from China). Standard international delivery takes <strong>15–35 business days</strong>.
      </p>
      <div class="df-policy-ctas">
        {% if pdf_url != blank %}
          <a href="{{ pdf_url }}" target="_blank" rel="noopener noreferrer" class="df-policy-pdf-btn">
            <span>{{ pdf_cta }}</span> &#8599;
          </a>
          <button type="button" class="df-policy-preview-btn" data-toggle-pdf>Preview PDF Inside Page</button>
        {% else %}
          <button type="button" class="df-policy-pdf-btn" onclick="window.print()">Print / Save Policy as PDF</button>
        {% endif %}
      </div>
      {% if pdf_url != blank %}
        <div class="df-policy-iframe-wrap" id="df-inline-pdf" hidden>
          <iframe src="{{ pdf_url }}" title="DFORD Shipping Policy PDF"></iframe>
        </div>
      {% endif %}
      <div class="df-policy-cards">
        <div class="df-policy-card">
          <h2>Estimated Delivery Windows</h2>
          <ul>
            <li><strong>Standard Shipping:</strong> 15–35 business days worldwide.</li>
            <li><strong>Priority Options:</strong> 10–20 business days where offered.</li>
          </ul>
        </div>
        <div class="df-policy-card">
          <h2>Order Tracking</h2>
          <ul>
            <li>Tracking updates appear within 3–7 days after supplier dispatch via 17TRACK or your local carrier.</li>
          </ul>
        </div>
      </div>

    {% elsif mode == 'returns-exchanges' %}
      <p class="df-policy-eyebrow">Here to Help · Buyer Protection</p>
      <h1 class="df-policy-h1">Returns &amp; Exchanges Policy</h1>
      <p class="df-policy-intro">
        Because DFORD operates international dropshipping directly from AliExpress suppliers, change-of-mind returns are limited. However, <strong>damaged, defective, wrong, or lost items are fully covered</strong> when reported within 7 days of delivery.
      </p>
      <div class="df-policy-ctas">
        {% if pdf_url != blank %}
          <a href="{{ pdf_url }}" target="_blank" rel="noopener noreferrer" class="df-policy-pdf-btn">
            <span>{{ pdf_cta }}</span> &#8599;
          </a>
          <button type="button" class="df-policy-preview-btn" data-toggle-pdf>Preview PDF Inside Page</button>
        {% else %}
          <button type="button" class="df-policy-pdf-btn" onclick="window.print()">Print / Save Policy as PDF</button>
        {% endif %}
      </div>
      {% if pdf_url != blank %}
        <div class="df-policy-iframe-wrap" id="df-inline-pdf" hidden>
          <iframe src="{{ pdf_url }}" title="DFORD Returns Policy PDF"></iframe>
        </div>
      {% endif %}
      <div class="df-policy-cards">
        <div class="df-policy-card">
          <h2>Eligible for Refund or Reshipment</h2>
          <ul>
            <li>&middot; Damaged, broken, or defective item upon arrival</li>
            <li>&middot; Incorrect model received or package lost in transit</li>
          </ul>
        </div>
        <div class="df-policy-card">
          <h2>Not Eligible</h2>
          <ul>
            <li>&middot; Change of mind or buyer's remorse after delivery</li>
            <li>&middot; Items used or damaged by customer</li>
          </ul>
        </div>
      </div>

    {% else %}
      <p class="df-policy-eyebrow">Here to Help · Knowledge Base</p>
      <h1 class="df-policy-h1">Frequently Asked Questions</h1>
      <p class="df-policy-intro">
        DFORD is a modern dropshipping brand powered by trusted AliExpress suppliers. Below are clear answers about our fulfillment model, delivery timelines, and buyer support.
      </p>
      <div class="df-policy-ctas">
        {% if pdf_url != blank %}
          <a href="{{ pdf_url }}" target="_blank" rel="noopener noreferrer" class="df-policy-pdf-btn">
            <span>{{ pdf_cta }}</span> &#8599;
          </a>
          <button type="button" class="df-policy-preview-btn" data-toggle-pdf>Preview PDF Inside Page</button>
        {% else %}
          <button type="button" class="df-policy-pdf-btn" onclick="window.print()">Print / Save FAQ as PDF</button>
        {% endif %}
      </div>
      {% if pdf_url != blank %}
        <div class="df-policy-iframe-wrap" id="df-inline-pdf" hidden>
          <iframe src="{{ pdf_url }}" title="DFORD FAQ PDF"></iframe>
        </div>
      {% endif %}
      <div class="df-faq-list">
        <details open class="df-faq-item">
          <summary>What is DFORD and how does dropshipping work?</summary>
          <p>DFORD is an online dropshipping store powered by vetted AliExpress suppliers who ship items directly from their warehouse to your address.</p>
        </details>
        <details class="df-faq-item">
          <summary>How long does shipping take and how do I track my order?</summary>
          <p>Standard shipping takes 15–35 business days. Tracking numbers are emailed after dispatch and update within 3–7 days.</p>
        </details>
        <details class="df-faq-item">
          <summary>Can I change, cancel, or return my order?</summary>
          <p>Cancellations are possible within a few hours before dispatch. Damaged, defective, or wrong items are covered within 7 days of delivery.</p>
        </details>
        <details class="df-faq-item">
          <summary>Are all products brand new?</summary>
          <p>Yes, every product ships brand new in original supplier packaging.</p>
        </details>
      </div>
    {% endif %}
  </div>
</section>
{% schema %}
{
  "name": "DFORD Policy Page",
  "settings": [
    {
      "type": "select",
      "id": "policy_type",
      "label": "Policy Document Type",
      "default": "shipping-delivery",
      "options": [
        { "value": "shipping-delivery", "label": "Shipping & Delivery Policy" },
        { "value": "returns-exchanges", "label": "Returns & Exchanges Policy" },
        { "value": "faqs", "label": "Frequently Asked Questions" }
      ]
    }
  ],
  "presets": [
    {
      "name": "DFORD Policy Page"
    }
  ]
}
{% endschema %}
"""

    files["sections/main-product.liquid"] = """<section class="df-section">
  <div class="df-container df-pdp-grid">
    <div class="df-pdp-media">
      {% if product.featured_image %}
        <img src="{{ product.featured_image | image_url: width: 960 }}" alt="{{ product.title | escape }}">
      {% else %}
        <img src="{{ 'product-massage-gun.jpg' | asset_url }}" alt="{{ product.title | escape }}">
      {% endif %}
    </div>
    <div class="df-pdp-info">
      <p class="df-eyebrow">{{ product.type | default: 'COMFORT & RECOVERY' }}</p>
      <h1 class="df-h2">{{ product.title }}</h1>
      <div class="df-card-price-row">
        <span class="df-card-price">{{ product.price | money }}</span>
        {% if product.compare_at_price > product.price %}
          <span class="df-card-compare">{{ product.compare_at_price | money }}</span>
        {% endif %}
      </div>
      <div class="df-card-coupon">
        Save {{ settings.coupon_percent | default: 20 }}% off with Code <strong>{{ settings.coupon_code | default: 'D4RD' }}</strong>
      </div>
      <div class="df-pdp-desc">{{ product.description }}</div>

      {% form 'product', product %}
        {% unless product.has_only_default_variant %}
          <label for="df-variant-select" class="df-label">Select Variant</label>
          <select id="df-variant-select" name="id" class="df-select">
            {% for variant in product.variants %}
              <option value="{{ variant.id }}" {% if variant == product.selected_or_first_available_variant %}selected{% endif %}>
                {{ variant.title }} &ndash; {{ variant.price | money }}
              </option>
            {% endfor %}
          </select>
        {% else %}
          <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
        {% endunless %}

        <div class="df-pdp-actions">
          <button type="submit" name="add" class="df-btn-solid">Add to Cart &mdash; {{ product.price | money }}</button>
        </div>
      {% endform %}

      <p class="df-pdp-ship-note">Supplied by vetted AliExpress partner &middot; Standard global delivery: 15–35 business days.</p>
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Product Details",
  "settings": []
}
{% endschema %}
"""

    files["sections/main-collection.liquid"] = """<section class="df-section">
  <div class="df-container">
    <div class="df-section-head">
      <div>
        <p class="df-eyebrow">DFORD Collection</p>
        <h1 class="df-h2">{{ collection.title | default: 'All Comfort & Recovery Essentials' }}</h1>
      </div>
    </div>
    <div class="df-product-grid">
      {% if collection != blank and collection.products.size > 0 %}
        {% for prod in collection.products %}
          {% render 'product-card', product: prod, badge: 'DFORD' %}
        {% endfor %}
      {% else %}
        {% render 'product-card', df_id: 'df-gun-01', df_title: 'Deep Tissue Percussion Massage Gun', df_cat_label: 'MASSAGE GUNS', df_cat_id: 'massage-guns', df_tags: 'featured best-sellers', df_price: '$79.00', df_compare: '$129.00', df_rating: '4.9 (284)', df_badge: 'LIMITED RUN', df_img: 'product-massage-gun.jpg' %}
        {% render 'product-card', df_id: 'df-neck-02', df_title: 'Shiatsu Heated Neck & Shoulder Massager', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'featured best-sellers', df_price: '$64.00', df_compare: '$98.00', df_rating: '4.9 (312)', df_badge: 'BEST SELLER', df_img: 'product-neck-massager.jpg' %}
        {% render 'product-card', df_id: 'df-eye-03', df_title: 'Warm Compress Eye & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured new-arrivals', df_price: '$58.00', df_compare: '$89.00', df_rating: '4.8 (196)', df_badge: 'NEW ARRIVAL', df_img: 'product-eye-massager.jpg' %}
        {% render 'product-card', df_id: 'df-foot-04', df_title: 'Heated Air-Compression Foot & Calf Massager', df_cat_label: 'FOOT & LEG', df_cat_id: 'foot-leg', df_tags: 'featured best-sellers', df_price: '$94.00', df_compare: '$145.00', df_rating: '4.9 (174)', df_badge: 'LIMITED RUN', df_img: 'product-foot-massager.jpg' %}
        {% render 'product-card', df_id: 'df-pillow-05', df_title: 'Orthopedic Cervical Contour Pillow & Wrap', df_cat_label: 'SLEEP & SUPPORT', df_cat_id: 'sleep-pillows', df_tags: 'featured new-arrivals', df_price: '$69.00', df_compare: '$104.00', df_rating: '4.9 (228)', df_badge: 'NEW ARRIVAL', df_img: 'product-ergonomic-pillow.jpg' %}
        {% render 'product-card', df_id: 'df-scalp-06', df_title: 'Cordless 4-Head Scalp & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured best-sellers new-arrivals', df_price: '$42.00', df_compare: '$62.00', df_rating: '4.8 (163)', df_badge: 'BEST SELLER', df_svg: 'scalp' %}
        {% render 'product-card', df_id: 'df-lumbar-07', df_title: 'Heated Graphene Lumbar & Back Relief Belt', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'best-sellers new-arrivals', df_price: '$54.00', df_compare: '$79.00', df_rating: '4.8 (141)', df_badge: 'NEW ARRIVAL', df_svg: 'lumbar' %}
      {% endif %}
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Collection Grid",
  "settings": []
}
{% endschema %}
"""

    files["sections/main-cart.liquid"] = """<section class="df-section">
  <div class="df-container">
    <h1 class="df-h2">{{ 'cart.title' | t }}</h1>
    {% if cart.item_count == 0 %}
      <div id="df-cart-page-dynamic">
        <div class="df-empty-box">
          <p>{{ 'cart.empty' | t }}</p>
          <a href="{{ routes.root_url }}#curated-collection" class="df-btn-solid">Explore Collection</a>
        </div>
      </div>
    {% else %}
      <form action="{{ routes.cart_url }}" method="post" class="df-cart-page-grid">
        <div class="df-cart-page-items">
          {% for item in cart.items %}
            <div class="df-cart-page-row">
              {% if item.image %}
                <img src="{{ item.image | image_url: width: 200 }}" alt="{{ item.title | escape }}">
              {% endif %}
              <div class="df-cart-page-meta">
                <h3><a href="{{ item.url }}">{{ item.product.title }}</a></h3>
                {% unless item.product.has_only_default_variant %}
                  <p>{{ item.variant.title }}</p>
                {% endunless %}
                <p class="df-card-price">{{ item.final_line_price | money }}</p>
              </div>
              <div class="df-cart-page-qty">
                <input type="number" name="updates[]" value="{{ item.quantity }}" min="0" aria-label="Quantity">
                <a href="{{ item.url_to_remove }}" class="df-remove-link">{{ 'cart.remove' | t }}</a>
              </div>
            </div>
          {% endfor %}
        </div>

        <aside class="df-cart-summary">
          <h2>Order Summary</h2>
          <div class="df-cart-subtotal-row">
            <span>{{ 'cart.subtotal' | t }}</span>
            <strong>{{ cart.total_price | money }}</strong>
          </div>
          <p class="df-coupon-note">Use code <strong>{{ settings.coupon_code | default: 'D4RD' }}</strong> at checkout for {{ settings.coupon_percent | default: 20 }}% off.</p>
          <button type="submit" name="update" class="df-btn-outline" style="width:100%;margin-bottom:8px;">Update Bag</button>
          <button type="submit" name="checkout" class="df-btn-solid" style="width:100%;">{{ 'cart.checkout' | t }}</button>
        </aside>
      </form>
    {% endif %}
  </div>
</section>
{% schema %}
{
  "name": "Cart Page",
  "settings": []
}
{% endschema %}
"""

    files["sections/main-page.liquid"] = """<section class="df-section">
  <div class="df-container">
    <h1 class="df-h2">{{ page.title | default: 'DFORD Comfort & Recovery' }}</h1>
    <div class="df-rte">{{ page.content }}</div>
  </div>
</section>
{% schema %}
{
  "name": "Page Content",
  "settings": []
}
{% endschema %}
"""

    files["sections/main-404.liquid"] = """{%- assign req_path = request.path | downcase -%}
{%- if req_path contains 'shipping-delivery' -%}
  <section class="df-policy-shell">
    <div class="df-policy-container">
      <div class="df-policy-top">
        <a href="{{ routes.root_url }}" class="df-policy-back">&larr; Back to Storefront</a>
        <nav class="df-policy-tabs" aria-label="Help policies">
          <a href="/pages/shipping-delivery" class="is-active">Shipping &amp; Delivery</a>
          <a href="/pages/returns-exchanges">Returns &amp; Exchanges</a>
          <a href="/pages/faqs">FAQs</a>
        </nav>
      </div>
      <div class="df-policy-note">DFORD is a Dropshipping store. Products are supplied by AliExpress.</div>
      <p class="df-policy-eyebrow">Here to Help &middot; Global Logistics</p>
      <h1 class="df-policy-h1">Shipping &amp; Delivery Policy</h1>
      <p class="df-policy-intro">DFORD is a dropshipping store powered directly by vetted AliExpress suppliers (usually shipping from China). Standard international delivery takes <strong>15–35 business days</strong>.</p>
      <div class="df-policy-ctas">
        {% if settings.shipping_pdf_url != blank %}
          <a href="{{ settings.shipping_pdf_url }}" target="_blank" rel="noopener noreferrer" class="df-policy-pdf-btn">View Full Shipping &amp; Delivery Policy (PDF) &#8599;</a>
        {% else %}
          <button type="button" class="df-policy-pdf-btn" onclick="window.print()">Print / Save Policy as PDF</button>
        {% endif %}
      </div>
      <div class="df-policy-cards">
        <div class="df-policy-card"><h2>Estimated Delivery Windows</h2><ul><li><strong>Standard Shipping:</strong> 15–35 business days worldwide.</li><li><strong>Priority Options:</strong> 10–20 business days where offered.</li></ul></div>
        <div class="df-policy-card"><h2>Order Tracking</h2><ul><li>Tracking updates appear within 3–7 days after supplier dispatch via 17TRACK or your local carrier.</li></ul></div>
      </div>
    </div>
  </section>
{%- elsif req_path contains 'returns-exchanges' -%}
  <section class="df-policy-shell">
    <div class="df-policy-container">
      <div class="df-policy-top">
        <a href="{{ routes.root_url }}" class="df-policy-back">&larr; Back to Storefront</a>
        <nav class="df-policy-tabs" aria-label="Help policies">
          <a href="/pages/shipping-delivery">Shipping &amp; Delivery</a>
          <a href="/pages/returns-exchanges" class="is-active">Returns &amp; Exchanges</a>
          <a href="/pages/faqs">FAQs</a>
        </nav>
      </div>
      <div class="df-policy-note">DFORD is a Dropshipping store. Products are supplied by AliExpress.</div>
      <p class="df-policy-eyebrow">Here to Help &middot; Buyer Protection</p>
      <h1 class="df-policy-h1">Returns &amp; Exchanges Policy</h1>
      <p class="df-policy-intro">Because DFORD operates international dropshipping directly from AliExpress suppliers, change-of-mind returns are limited. However, <strong>damaged, defective, wrong, or lost items are fully covered</strong> when reported within 7 days of delivery.</p>
      <div class="df-policy-ctas">
        {% if settings.returns_pdf_url != blank %}
          <a href="{{ settings.returns_pdf_url }}" target="_blank" rel="noopener noreferrer" class="df-policy-pdf-btn">View Full Returns &amp; Exchanges Policy (PDF) &#8599;</a>
        {% else %}
          <button type="button" class="df-policy-pdf-btn" onclick="window.print()">Print / Save Policy as PDF</button>
        {% endif %}
      </div>
      <div class="df-policy-cards">
        <div class="df-policy-card"><h2>Eligible for Refund or Reshipment</h2><ul><li>&middot; Damaged, broken, or defective item upon arrival</li><li>&middot; Incorrect model received or package lost in transit</li></ul></div>
        <div class="df-policy-card"><h2>Not Eligible</h2><ul><li>&middot; Change of mind or buyer's remorse after delivery</li><li>&middot; Items used or damaged by customer</li></ul></div>
      </div>
    </div>
  </section>
{%- elsif req_path contains 'faq' -%}
  <section class="df-policy-shell">
    <div class="df-policy-container">
      <div class="df-policy-top">
        <a href="{{ routes.root_url }}" class="df-policy-back">&larr; Back to Storefront</a>
        <nav class="df-policy-tabs" aria-label="Help policies">
          <a href="/pages/shipping-delivery">Shipping &amp; Delivery</a>
          <a href="/pages/returns-exchanges">Returns &amp; Exchanges</a>
          <a href="/pages/faqs" class="is-active">FAQs</a>
        </nav>
      </div>
      <div class="df-policy-note">DFORD is a Dropshipping store. Products are supplied by AliExpress.</div>
      <p class="df-policy-eyebrow">Here to Help &middot; Knowledge Base</p>
      <h1 class="df-policy-h1">Frequently Asked Questions</h1>
      <p class="df-policy-intro">DFORD is a modern dropshipping brand powered by trusted AliExpress suppliers. Below are clear answers about our fulfillment model, delivery timelines, and buyer support.</p>
      <div class="df-policy-ctas">
        {% if settings.faq_pdf_url != blank %}
          <a href="{{ settings.faq_pdf_url }}" target="_blank" rel="noopener noreferrer" class="df-policy-pdf-btn">View Full FAQ (PDF) &#8599;</a>
        {% else %}
          <button type="button" class="df-policy-pdf-btn" onclick="window.print()">Print / Save FAQ as PDF</button>
        {% endif %}
      </div>
      <div class="df-faq-list">
        <details open class="df-faq-item"><summary>What is DFORD and how does dropshipping work?</summary><p>DFORD is an online dropshipping store powered by vetted AliExpress suppliers who ship items directly from their warehouse to your address.</p></details>
        <details class="df-faq-item"><summary>How long does shipping take and how do I track my order?</summary><p>Standard shipping takes 15–35 business days. Tracking numbers are emailed after dispatch and update within 3–7 days.</p></details>
        <details class="df-faq-item"><summary>Can I change, cancel, or return my order?</summary><p>Cancellations are possible within a few hours before dispatch. Damaged, defective, or wrong items are covered within 7 days of delivery.</p></details>
        <details class="df-faq-item"><summary>Are all products brand new?</summary><p>Yes, every product ships brand new in original supplier packaging.</p></details>
      </div>
    </div>
  </section>
{%- else -%}
  <section class="df-section">
    <div class="df-container">
      <div class="df-section-head df-head-wrap">
        <div>
          <p class="df-eyebrow">DFORD Comfort &amp; Recovery</p>
          <h1 class="df-h2">Explore the Full Collection</h1>
        </div>
        <a href="{{ routes.root_url }}" class="df-btn-solid">&larr; Return to Storefront</a>
      </div>
      <div class="df-product-grid">
        {% render 'product-card', df_id: 'df-gun-01', df_title: 'Deep Tissue Percussion Massage Gun', df_cat_label: 'MASSAGE GUNS', df_cat_id: 'massage-guns', df_tags: 'featured best-sellers', df_price: '$79.00', df_compare: '$129.00', df_rating: '4.9 (284)', df_badge: 'LIMITED RUN', df_img: 'product-massage-gun.jpg' %}
        {% render 'product-card', df_id: 'df-neck-02', df_title: 'Shiatsu Heated Neck & Shoulder Massager', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'featured best-sellers', df_price: '$64.00', df_compare: '$98.00', df_rating: '4.9 (312)', df_badge: 'BEST SELLER', df_img: 'product-neck-massager.jpg' %}
        {% render 'product-card', df_id: 'df-eye-03', df_title: 'Warm Compress Eye & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured new-arrivals', df_price: '$58.00', df_compare: '$89.00', df_rating: '4.8 (196)', df_badge: 'NEW ARRIVAL', df_img: 'product-eye-massager.jpg' %}
        {% render 'product-card', df_id: 'df-foot-04', df_title: 'Heated Air-Compression Foot & Calf Massager', df_cat_label: 'FOOT & LEG', df_cat_id: 'foot-leg', df_tags: 'featured best-sellers', df_price: '$94.00', df_compare: '$145.00', df_rating: '4.9 (174)', df_badge: 'LIMITED RUN', df_img: 'product-foot-massager.jpg' %}
        {% render 'product-card', df_id: 'df-pillow-05', df_title: 'Orthopedic Cervical Contour Pillow & Wrap', df_cat_label: 'SLEEP & SUPPORT', df_cat_id: 'sleep-pillows', df_tags: 'featured new-arrivals', df_price: '$69.00', df_compare: '$104.00', df_rating: '4.9 (228)', df_badge: 'NEW ARRIVAL', df_img: 'product-ergonomic-pillow.jpg' %}
        {% render 'product-card', df_id: 'df-scalp-06', df_title: 'Cordless 4-Head Scalp & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured best-sellers new-arrivals', df_price: '$42.00', df_compare: '$62.00', df_rating: '4.8 (163)', df_badge: 'BEST SELLER', df_svg: 'scalp' %}
        {% render 'product-card', df_id: 'df-lumbar-07', df_title: 'Heated Graphene Lumbar & Back Relief Belt', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'best-sellers new-arrivals', df_price: '$54.00', df_compare: '$79.00', df_rating: '4.8 (141)', df_badge: 'NEW ARRIVAL', df_svg: 'lumbar' %}
      </div>
    </div>
  </section>
{%- endif -%}
{% schema %}
{
  "name": "Smart 404 & Policy Router",
  "settings": []
}
{% endschema %}
"""

    files["sections/main-search.liquid"] = """<section class="df-section">
  <div class="df-container">
    <h1 class="df-h2">Search Results{% if search.terms %} for "{{ search.terms | escape }}"{% endif %}</h1>
    <div id="df-search-page-grid" class="df-product-grid" style="margin-top:20px;">
      {% if search.results.size > 0 %}
        {% for item in search.results %}
          {% if item.object_type == 'product' %}
            {% render 'product-card', product: item, badge: 'RESULT' %}
          {% endif %}
        {% endfor %}
      {% else %}
        {% render 'product-card', df_id: 'df-gun-01', df_title: 'Deep Tissue Percussion Massage Gun', df_cat_label: 'MASSAGE GUNS', df_cat_id: 'massage-guns', df_tags: 'featured best-sellers', df_price: '$79.00', df_compare: '$129.00', df_rating: '4.9 (284)', df_badge: 'LIMITED RUN', df_img: 'product-massage-gun.jpg' %}
        {% render 'product-card', df_id: 'df-neck-02', df_title: 'Shiatsu Heated Neck & Shoulder Massager', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'featured best-sellers', df_price: '$64.00', df_compare: '$98.00', df_rating: '4.9 (312)', df_badge: 'BEST SELLER', df_img: 'product-neck-massager.jpg' %}
        {% render 'product-card', df_id: 'df-eye-03', df_title: 'Warm Compress Eye & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured new-arrivals', df_price: '$58.00', df_compare: '$89.00', df_rating: '4.8 (196)', df_badge: 'NEW ARRIVAL', df_img: 'product-eye-massager.jpg' %}
        {% render 'product-card', df_id: 'df-foot-04', df_title: 'Heated Air-Compression Foot & Calf Massager', df_cat_label: 'FOOT & LEG', df_cat_id: 'foot-leg', df_tags: 'featured best-sellers', df_price: '$94.00', df_compare: '$145.00', df_rating: '4.9 (174)', df_badge: 'LIMITED RUN', df_img: 'product-foot-massager.jpg' %}
        {% render 'product-card', df_id: 'df-pillow-05', df_title: 'Orthopedic Cervical Contour Pillow & Wrap', df_cat_label: 'SLEEP & SUPPORT', df_cat_id: 'sleep-pillows', df_tags: 'featured new-arrivals', df_price: '$69.00', df_compare: '$104.00', df_rating: '4.9 (228)', df_badge: 'NEW ARRIVAL', df_img: 'product-ergonomic-pillow.jpg' %}
        {% render 'product-card', df_id: 'df-scalp-06', df_title: 'Cordless 4-Head Scalp & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_tags: 'featured best-sellers new-arrivals', df_price: '$42.00', df_compare: '$62.00', df_rating: '4.8 (163)', df_badge: 'BEST SELLER', df_svg: 'scalp' %}
        {% render 'product-card', df_id: 'df-lumbar-07', df_title: 'Heated Graphene Lumbar & Back Relief Belt', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_tags: 'best-sellers new-arrivals', df_price: '$54.00', df_compare: '$79.00', df_rating: '4.8 (141)', df_badge: 'NEW ARRIVAL', df_svg: 'lumbar' %}
      {% endif %}
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Search Results",
  "settings": []
}
{% endschema %}
"""

    files["sections/footer.liquid"] = """{%- assign is_policy = false -%}
{%- assign df_path = request.path | downcase -%}
{%- if template.suffix == 'shipping-delivery' or template.suffix == 'returns-exchanges' or template.suffix == 'faqs' or df_path contains 'shipping-delivery' or df_path contains 'returns-exchanges' or df_path contains 'faq' -%}
  {%- assign is_policy = true -%}
{%- endif -%}
<footer class="df-footer{% if is_policy %} df-footer-policy{% endif %}">
  <div class="df-footer-grid">
    <div class="df-footer-brand">
      <a href="{{ routes.root_url }}" class="df-logo-link df-logo-footer">
        <span class="df-logo-badge"><img src="{{ 'dford-logo.png' | asset_url }}" alt="{{ shop.name }} Logo"></span>
        <span class="df-logo-wordmark">{{ shop.name | default: 'DFORD' }}</span>
      </a>
      <p class="df-footer-desc">
        DFORD is a dropshipping store powered by vetted AliExpress suppliers—bringing curated everyday essentials directly from supplier warehouses to your door.
      </p>
      <div class="df-footer-social">
        {% render 'social-bubbles', surface: 'dark' %}
      </div>
    </div>

    <div>
      <p class="df-footer-col-title">Collections</p>
      <ul class="df-footer-links">
        <li><a href="{{ routes.root_url }}#curated-collection">Massage Guns</a></li>
        <li><a href="{{ routes.root_url }}#curated-collection">Neck &amp; Back</a></li>
        <li><a href="{{ routes.root_url }}#curated-collection">Eye &amp; Scalp</a></li>
        <li><a href="{{ routes.root_url }}#curated-collection">Foot &amp; Leg</a></li>
        <li><a href="{{ routes.root_url }}#curated-collection">Sleep &amp; Support</a></li>
      </ul>
    </div>

    <div>
      <p class="df-footer-col-title">Here to Help</p>
      <ul class="df-footer-links">
        <li><a href="/pages/shipping-delivery">Shipping &amp; Delivery</a></li>
        <li><a href="/pages/returns-exchanges">Returns &amp; Exchanges</a></li>
        <li><a href="/pages/faqs">FAQs</a></li>
        <li><a href="{{ routes.cart_url }}">My Shopping Bag</a></li>
        <li><a href="mailto:concierge@dford.com">Contact Us</a></li>
      </ul>
    </div>

    <div>
      <p class="df-footer-col-title">Assurances</p>
      <ul class="df-footer-links">
        <li>Standard delivery: 15–35 business days</li>
        <li>Protected against damaged or wrong items</li>
        <li>Use code {{ settings.coupon_code | default: 'D4RD' }} for {{ settings.coupon_percent | default: 20 }}% off</li>
        <li>concierge@dford.com</li>
      </ul>
    </div>
  </div>

  <div class="df-footer-bottom">
    <div class="df-footer-bottom-inner">
      <p>&copy; {{ 'now' | date: '%Y' }} {{ shop.name | default: 'DFORD Studio' }}. All rights reserved.</p>
      <p>DFORD Dropshipping &middot; Supplied by AliExpress</p>
    </div>
  </div>
</footer>
{% schema %}
{
  "name": "Footer",
  "settings": []
}
{% endschema %}
"""

    files["templates/index.json"] = json.dumps(
        {
            "sections": {
                "hero": {"type": "hero-banner", "settings": {}},
                "trust": {"type": "trust-strip", "settings": {}},
                "categories": {"type": "category-medallions", "settings": {}},
                "flash_deals": {"type": "flash-deals", "settings": {}},
                "featured": {"type": "featured-collection", "settings": {}},
                "editorial": {"type": "editorial-banners", "settings": {}},
                "story": {"type": "story-journal", "settings": {}},
            },
            "order": [
                "hero",
                "trust",
                "categories",
                "flash_deals",
                "featured",
                "editorial",
                "story",
            ],
        },
        indent=2,
    )

    files["templates/product.json"] = json.dumps(
        {"sections": {"main": {"type": "main-product", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    files["templates/collection.json"] = json.dumps(
        {"sections": {"main": {"type": "main-collection", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    files["templates/cart.json"] = json.dumps(
        {"sections": {"main": {"type": "main-cart", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    files["templates/page.json"] = json.dumps(
        {"sections": {"main": {"type": "main-page", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    files["templates/page.shipping-delivery.json"] = json.dumps(
        {
            "sections": {
                "policy": {
                    "type": "policy-page",
                    "settings": {"policy_type": "shipping-delivery"},
                }
            },
            "order": ["policy"],
        },
        indent=2,
    )

    files["templates/page.returns-exchanges.json"] = json.dumps(
        {
            "sections": {
                "policy": {
                    "type": "policy-page",
                    "settings": {"policy_type": "returns-exchanges"},
                }
            },
            "order": ["policy"],
        },
        indent=2,
    )

    files["templates/page.faqs.json"] = json.dumps(
        {
            "sections": {
                "policy": {
                    "type": "policy-page",
                    "settings": {"policy_type": "faqs"},
                }
            },
            "order": ["policy"],
        },
        indent=2,
    )

    files["sections/main-list-collections.liquid"] = """<section class="df-section">
  <div class="df-container">
    <h1 class="df-h2">Collections</h1>
    <div class="df-product-grid" style="margin-top:20px;">
      {% if collections.size > 0 %}
        {% for col in collections %}
          <article class="df-card">
            <a href="{{ col.url }}" class="df-card-media">
              {% if col.featured_image %}
                <img src="{{ col.featured_image | image_url: width: 640 }}" alt="{{ col.title | escape }}" loading="lazy">
              {% else %}
                <img src="{{ 'product-massage-gun.jpg' | asset_url }}" alt="{{ col.title | escape }}" loading="lazy">
              {% endif %}
            </a>
            <h2 class="df-card-title"><a href="{{ col.url }}">{{ col.title }}</a></h2>
            <div class="df-card-actions">
              <a href="{{ col.url }}" class="df-btn-solid">Explore &rarr;</a>
            </div>
          </article>
        {% endfor %}
      {% else %}
        {% render 'product-card', df_id: 'df-gun-01', df_title: 'Deep Tissue Percussion Massage Gun', df_cat_label: 'MASSAGE GUNS', df_cat_id: 'massage-guns', df_price: '$79.00', df_compare: '$129.00', df_rating: '4.9 (284)', df_badge: 'LIMITED RUN', df_img: 'product-massage-gun.jpg' %}
        {% render 'product-card', df_id: 'df-neck-02', df_title: 'Shiatsu Heated Neck & Shoulder Massager', df_cat_label: 'NECK & BACK', df_cat_id: 'neck-back', df_price: '$64.00', df_compare: '$98.00', df_rating: '4.9 (312)', df_badge: 'BEST SELLER', df_img: 'product-neck-massager.jpg' %}
        {% render 'product-card', df_id: 'df-eye-03', df_title: 'Warm Compress Eye & Temple Massager', df_cat_label: 'EYE & SCALP', df_cat_id: 'eye-head', df_price: '$58.00', df_compare: '$89.00', df_rating: '4.8 (196)', df_badge: 'NEW ARRIVAL', df_img: 'product-eye-massager.jpg' %}
        {% render 'product-card', df_id: 'df-foot-04', df_title: 'Heated Air-Compression Foot & Calf Massager', df_cat_label: 'FOOT & LEG', df_cat_id: 'foot-leg', df_price: '$94.00', df_compare: '$145.00', df_rating: '4.9 (174)', df_badge: 'LIMITED RUN', df_img: 'product-foot-massager.jpg' %}
        {% render 'product-card', df_id: 'df-pillow-05', df_title: 'Orthopedic Cervical Contour Pillow & Wrap', df_cat_label: 'SLEEP & SUPPORT', df_cat_id: 'sleep-pillows', df_price: '$69.00', df_compare: '$104.00', df_rating: '4.9 (228)', df_badge: 'NEW ARRIVAL', df_img: 'product-ergonomic-pillow.jpg' %}
      {% endif %}
    </div>
  </div>
</section>
{% schema %}
{
  "name": "Collections Directory",
  "settings": []
}
{% endschema %}
"""

    files["sections/main-password.liquid"] = """<section class="df-section" style="text-align:center;">
  <div class="df-container" style="max-width:520px;">
    <p class="df-eyebrow">DFORD Private Access</p>
    <h1 class="df-h2">{{ shop.name | default: 'DFORD' }}</h1>
    <p class="df-pdp-desc">{{ shop.password_message | default: 'Our seasonal comfort & recovery storefront is opening shortly.' }}</p>
    {% form 'storefront_password' %}
      {{ form.errors | default_errors }}
      <input type="password" name="password" placeholder="Enter store password" class="df-select" required>
      <button type="submit" class="df-btn-solid" style="width:100%;">Enter Storefront</button>
    {% endform %}
  </div>
</section>
{% schema %}
{
  "name": "Password Gate",
  "settings": []
}
{% endschema %}
"""

    files["templates/search.json"] = json.dumps(
        {"sections": {"main": {"type": "main-search", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    files["templates/list-collections.json"] = json.dumps(
        {"sections": {"main": {"type": "main-list-collections", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    files["templates/password.json"] = json.dumps(
        {"sections": {"main": {"type": "main-password", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    files["templates/404.json"] = json.dumps(
        {"sections": {"main": {"type": "main-404", "settings": {}}}, "order": ["main"]},
        indent=2,
    )

    # ------------------------------------------------------------------
    # 7. assets/theme.css & assets/theme.js
    # ------------------------------------------------------------------
    files["assets/theme.css"] = """*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  overflow-x: clip;
  -webkit-text-size-adjust: 100%;
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  color: var(--df-ink, #14231C);
  background: #ffffff;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
button { font: inherit; cursor: pointer; }
.df-skip-link { position: absolute; left: -9999px; }
.df-skip-link:focus { position: fixed; left: 12px; top: 12px; z-index: 100; background: #0B3D2E; color: #fff; padding: 8px 14px; border-radius: 6px; }
.df-container { max-width: 1360px; margin: 0 auto; padding: 0 12px; }
@media (min-width: 640px) { .df-container { padding: 0 24px; } }
@media (min-width: 1024px) { .df-container { padding: 0 32px; } }

/* Announcement Bar */
.df-promo-bar { background: var(--df-primary, #0B3D2E); color: #fff; min-height: 32px; display: flex; align-items: center; justify-content: center; padding: 5px 12px; text-align: center; }
.df-promo-text { margin: 0; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; }
@media (min-width: 640px) { .df-promo-text { font-size: 12px; } }

/* Sticky Header */
.df-header { position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,0.96); backdrop-filter: blur(10px); border-bottom: 1px solid #EAECE6; }
.df-header-dark { background: rgba(11,12,14,0.96); color: #fff; border-bottom-color: #27272a; }
.df-header-bar { max-width: 1360px; margin: 0 auto; padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
@media (min-width: 640px) { .df-header-bar { padding: 10px 24px; gap: 16px; } }
.df-header-left { display: flex; align-items: center; gap: 8px; }
.df-menu-btn { width: 32px; height: 32px; border-radius: 999px; border: 1px solid #E5E8E3; background: transparent; display: inline-flex; align-items: center; justify-content: center; color: inherit; }
.df-logo-link { display: inline-flex; align-items: center; gap: 8px; }
.df-logo-badge { width: 30px; height: 30px; border-radius: 7px; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #1b1e23, #090a0c); padding: 3px; }
.df-logo-badge img { width: 100%; height: 100%; object-fit: contain; }
.df-logo-wordmark { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 20px; font-weight: 700; letter-spacing: 0.14em; color: #0B3D2E; }
.df-header-dark .df-logo-wordmark, .df-logo-footer .df-logo-wordmark { color: #ffffff; }
@media (min-width: 640px) { .df-logo-badge { width: 36px; height: 36px; } .df-logo-wordmark { font-size: 24px; } }

.df-search-desktop { display: none; flex: 1; max-width: 460px; border: 1px solid #DCE3DD; border-radius: 8px; padding: 6px 12px; background: #FAFBF9; }
.df-search-desktop input { border: 0; background: transparent; width: 100%; font-size: 13px; outline: none; color: inherit; }
.df-search-desktop button { border: 0; background: transparent; color: #145A32; display: inline-flex; align-items: center; }
@media (min-width: 768px) { .df-search-desktop { display: flex; } }

.df-search-mobile-wrap { padding: 0 12px 8px; }
.df-search-mobile { display: flex; border: 1px solid #DCE3DD; border-radius: 8px; padding: 6px 10px; background: #FAFBF9; }
.df-search-mobile input { border: 0; background: transparent; width: 100%; font-size: 12px; outline: none; }
.df-search-mobile button { border: 0; background: transparent; color: #145A32; }
@media (min-width: 768px) { .df-search-mobile-wrap { display: none; } }

.df-header-actions { display: flex; align-items: center; gap: 6px; }
.df-icon-btn { width: 32px; height: 32px; border-radius: 999px; border: 1px solid #E5E8E3; display: inline-flex; align-items: center; justify-content: center; }
.df-bag-btn { display: inline-flex; align-items: center; gap: 6px; border: 1px solid #0B3D2E; border-radius: 999px; padding: 5px 11px; background: transparent; color: #0B3D2E; font-size: 12px; font-weight: 600; }
.df-header-dark .df-bag-btn { border-color: #52525b; color: #fff; }
.df-bag-count { background: #0B3D2E; color: #fff; border-radius: 999px; padding: 1px 7px; font-size: 11px; }
@media (max-width: 420px) { .df-hide-xs, .df-bag-label { display: none; } }

.df-subnav { display: none; border-top: 1px solid #F0F2ED; }
@media (min-width: 1024px) { .df-subnav { display: block; } }
.df-subnav-inner { max-width: 1360px; margin: 0 auto; padding: 8px 32px; display: flex; align-items: center; gap: 26px; font-size: 12px; font-weight: 500; color: #4C5C54; }
.df-subnav-inner a:hover { color: #0B3D2E; }
.df-new-pill { background: #E9F3EC; color: #145A32; padding: 1px 6px; border-radius: 4px; font-size: 9px; font-weight: 700; margin-left: 4px; }

/* Horizontal Split Hero (both mobile & desktop) */
.df-hero { background: var(--df-cream, #F1EFE9); overflow: hidden; }
.df-hero-inner { max-width: 1360px; margin: 0 auto; display: flex; align-items: stretch; min-height: 245px; }
.df-hero-copy { position: relative; z-index: 2; width: 57%; flex-shrink: 0; display: flex; flex-direction: column; justify-content: center; padding: 20px 4px 20px 14px; }
.df-hero-eyebrow { margin: 0; display: flex; align-items: center; gap: 6px; font-size: 8.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #145A32; }
.df-hero-line { width: 12px; height: 1px; background: #145A32; display: inline-block; }
.df-hero-title { margin: 6px 0 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 25px; font-weight: 500; line-height: 1.03; letter-spacing: -0.02em; color: #14231C; }
.df-hero-italic { font-style: italic; color: #145A32; }
.df-hero-sub { margin: 8px 0 0; max-width: 200px; font-size: 10.5px; line-height: 1.42; color: #4C5C54; }
.df-hero-ctas { margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.df-hero-btn { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 6px 10px; border-radius: 4px; background: #0B3D2E; color: #fff; font-size: 10px; font-weight: 600; }
.df-hero-btn:hover { background: #145A32; }
.df-hero-link { border-bottom: 1px solid rgba(20,35,28,0.4); padding-bottom: 2px; font-size: 10px; font-weight: 600; color: #14231C; }
.df-hero-footnote { display: none; margin: 28px 0 0; font-size: 11px; color: #5C6B63; }
.df-hero-media { position: relative; flex: 1; margin-left: -16px; overflow: hidden; }
.df-hero-media img { width: 100%; height: 100%; object-fit: cover; object-position: 42% center; }
.df-hero-feather { pointer-events: none; position: absolute; inset: 0 auto 0 0; width: 48px; background: linear-gradient(to right, #F1EFE9, rgba(241,239,233,0.65), transparent); }

@media (min-width: 640px) {
  .df-hero-inner { min-height: 380px; }
  .df-hero-copy { width: 48%; padding: 40px 16px 40px 32px; }
  .df-hero-eyebrow { font-size: 11px; gap: 10px; letter-spacing: 0.2em; }
  .df-hero-line { width: 20px; }
  .df-hero-title { margin-top: 16px; font-size: 50px; }
  .df-hero-sub { margin-top: 18px; max-width: 420px; font-size: 15px; line-height: 1.6; }
  .df-hero-ctas { margin-top: 26px; gap: 18px; }
  .df-hero-btn { min-height: 46px; padding: 12px 24px; border-radius: 6px; font-size: 12px; gap: 10px; }
  .df-hero-link { font-size: 12px; }
  .df-hero-footnote { display: block; }
  .df-hero-media { margin-left: -24px; }
  .df-hero-media img { object-position: center; }
  .df-hero-feather { width: 112px; }
}
@media (min-width: 1024px) {
  .df-hero-inner { min-height: 560px; }
  .df-hero-copy { width: 43%; padding: 64px 16px 64px 40px; }
  .df-hero-title { font-size: 64px; }
  .df-hero-media { margin-left: 0; }
  .df-hero-feather { width: 176px; }
}

/* Trust Strip */
.df-trust-strip { border-bottom: 1px solid #EAECE6; background: #fff; }
.df-trust-grid { max-width: 1360px; margin: 0 auto; padding: 16px 12px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.df-trust-item { display: flex; align-items: flex-start; gap: 10px; }
.df-trust-icon { width: 32px; height: 32px; border-radius: 999px; background: #F2F7F3; color: #145A32; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 14px; }
.df-trust-title { margin: 0; font-size: 11px; font-weight: 600; color: #14231C; }
.df-trust-sub { margin: 2px 0 0; font-size: 10px; color: #5C6B63; }
@media (min-width: 640px) {
  .df-trust-grid { padding: 24px; gap: 24px; }
  .df-trust-item { align-items: center; gap: 14px; }
  .df-trust-icon { width: 40px; height: 40px; }
  .df-trust-title { font-size: 12px; }
  .df-trust-sub { font-size: 11px; }
}
@media (min-width: 1024px) { .df-trust-grid { grid-template-columns: repeat(4, 1fr); padding: 24px 32px; } }

/* Sections & Headings */
.df-section { padding: 36px 0; }
.df-section-soft { background: #FAFBF9; border-bottom: 1px solid #EAECE6; }
@media (min-width: 640px) { .df-section { padding: 56px 0; } }
.df-section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; border-bottom: 1px solid #EAECE6; padding-bottom: 14px; margin-bottom: 20px; }
.df-head-wrap { flex-wrap: wrap; }
.df-eyebrow { margin: 0; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.16em; color: #145A32; }
.df-h2 { margin: 4px 0 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 26px; font-weight: 500; color: #14231C; }
.df-h3 { margin: 6px 0 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 22px; font-weight: 500; color: #14231C; }
@media (min-width: 640px) { .df-h2 { font-size: 36px; } .df-h3 { font-size: 28px; } .df-eyebrow { font-size: 11px; } }
.df-text-link { font-size: 12px; font-weight: 600; color: #145A32; border-bottom: 1px solid rgba(20,90,50,0.35); padding-bottom: 2px; }

/* Category Medallions */
.df-medallions-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.df-medallion { text-align: center; display: flex; flex-direction: column; align-items: center; }
.df-medallion-ring { width: 72px; height: 72px; border-radius: 999px; overflow: hidden; border: 1px solid #DCE5DD; background: #F5F3ED; transition: transform 0.2s; }
.df-medallion:hover .df-medallion-ring { transform: scale(1.04); border-color: #0B3D2E; }
.df-medallion-ring img { width: 100%; height: 100%; object-fit: cover; }
.df-medallion-title { margin: 8px 0 0; font-size: 12px; font-weight: 600; color: #14231C; }
.df-medallion-sub { margin: 2px 0 0; font-size: 10px; color: #5C6B63; }
@media (min-width: 640px) { .df-medallion-ring { width: 112px; height: 112px; } .df-medallion-title { font-size: 13px; } }
@media (min-width: 1024px) { .df-medallions-grid { grid-template-columns: repeat(5, 1fr); gap: 24px; } .df-medallion-ring { width: 128px; height: 128px; } }

/* Countdown */
.df-countdown { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #0B3D2E; }
.df-count-label { font-weight: 600; color: #5C6B63; text-transform: uppercase; font-size: 10px; letter-spacing: 0.1em; margin-right: 4px; }
.df-count-box { background: #0B3D2E; color: #fff; padding: 4px 8px; border-radius: 5px; font-variant-numeric: tabular-nums; }

/* 2-Up Mobile Product Grid + Cards */
.df-product-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
@media (min-width: 640px) { .df-product-grid { gap: 16px; } }
@media (min-width: 768px) { .df-product-grid { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .df-product-grid { grid-template-columns: repeat(4, 1fr); gap: 20px; } }

.df-card { display: flex; flex-direction: column; border: 1px solid #E5E8E3; border-radius: 10px; background: #fff; padding: 8px; transition: box-shadow 0.2s, border-color 0.2s; }
.df-card:hover { border-color: #C7D8CB; box-shadow: 0 10px 24px rgba(11,61,46,0.08); }
.df-card-media { position: relative; height: 112px; border-radius: 7px; overflow: hidden; background: #F5F3ED; display: block; }
.df-card-media img, .df-card-media svg { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease; }
.df-card:hover .df-card-media img { transform: scale(1.04); }
.df-card-badge { position: absolute; left: 6px; top: 6px; z-index: 2; background: rgba(255,255,255,0.92); color: #145A32; padding: 2px 6px; border-radius: 4px; font-size: 8px; font-weight: 700; letter-spacing: 0.08em; }
.df-card-cat { margin: 8px 0 0; font-size: 9px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #5C6B63; }
.df-card-title { margin: 3px 0 0; font-size: 12px; font-weight: 600; line-height: 1.3; min-height: 32px; color: #14231C; }
.df-card-rating { margin-top: 4px; display: flex; align-items: center; gap: 4px; font-size: 10px; }
.df-stars { color: #D49B35; }
.df-rating-text { color: #5C6B63; }
.df-card-price-row { margin-top: 6px; display: flex; align-items: baseline; gap: 6px; }
.df-card-price { font-size: 15px; font-weight: 700; color: #0B3D2E; }
.df-card-compare { font-size: 10px; color: #8A9790; text-decoration: line-through; }
.df-card-coupon { margin-top: 6px; border-radius: 5px; background: #F2F7F3; border: 1px solid #DCE9DF; padding: 4px 7px; font-size: 9px; font-weight: 500; color: #145A32; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.df-card-actions { margin-top: auto; padding-top: 8px; display: grid; grid-template-columns: 1fr; gap: 6px; }
.df-btn-outline { min-height: 34px; border: 1px solid #0B3D2E; background: #fff; color: #0B3D2E; border-radius: 6px; font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; padding: 6px 10px; }
.df-btn-outline:hover { background: #F2F7F3; }
.df-btn-solid { min-height: 34px; border: 1px solid #0B3D2E; background: #0B3D2E; color: #fff; border-radius: 6px; font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; padding: 6px 10px; }
.df-btn-solid:hover { background: #145A32; }

@media (min-width: 640px) {
  .df-card { padding: 14px; border-radius: 12px; }
  .df-card-media { height: auto; aspect-ratio: 4/3; border-radius: 9px; }
  .df-card-badge { font-size: 10px; padding: 3px 8px; }
  .df-card-cat { font-size: 11px; margin-top: 12px; }
  .df-card-title { font-size: 15px; min-height: 0; }
  .df-card-price { font-size: 18px; }
  .df-card-compare { font-size: 12px; }
  .df-card-coupon { font-size: 11px; }
  .df-card-actions { grid-template-columns: 1fr 1fr; gap: 8px; padding-top: 12px; }
  .df-btn-outline, .df-btn-solid { min-height: 40px; font-size: 12px; }
}

/* Tabs & Coupon Banner */
.df-tabs { display: flex; gap: 6px; overflow-x: auto; }
.df-tab { border: 1px solid #DCE5DD; background: #fff; color: #5C6B63; border-radius: 999px; padding: 6px 14px; font-size: 12px; font-weight: 600; white-space: nowrap; }
.df-tab.is-active { background: #0B3D2E; border-color: #0B3D2E; color: #fff; }
.df-coupon-bar { margin-bottom: 20px; border: 1px solid #DCE8DF; background: #F2F7F3; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
@media (min-width: 768px) { .df-coupon-bar { flex-direction: row; align-items: center; justify-content: space-between; padding: 18px 22px; } }
.df-coupon-bar-title { margin: 0; font-size: 13px; font-weight: 600; color: #14231C; }
.df-coupon-bar-sub { margin: 2px 0 0; font-size: 11px; color: #5C6B63; }
.df-coupon-form { display: flex; gap: 8px; }
.df-coupon-form input { border: 1px solid #CFE0D4; border-radius: 6px; padding: 7px 10px; font-size: 12px; font-weight: 600; text-transform: uppercase; background: #fff; min-width: 150px; }

/* Editorial Banners */
.df-editorial-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
@media (min-width: 768px) { .df-editorial-grid { grid-template-columns: 1fr 1fr; gap: 24px; } }
.df-editorial-card { border-radius: 16px; padding: 18px; display: grid; grid-template-columns: 1fr; gap: 14px; align-items: center; }
@media (min-width: 640px) { .df-editorial-card { grid-template-columns: 1.2fr 1fr; padding: 28px; } }
.df-editorial-cream { background: #F1EFE9; }
.df-editorial-sage { background: #EEF4F0; }
.df-editorial-sub { margin: 8px 0 14px; font-size: 12px; color: #4C5C54; }
.df-editorial-media { height: 140px; border-radius: 10px; overflow: hidden; }
.df-editorial-media img { width: 100%; height: 100%; object-fit: cover; }

/* Story, Journal & Green Social Bubbles */
.df-story-section { background: #FAFBF9; border-top: 1px solid #EAECE6; border-bottom: 1px solid #EAECE6; padding: 40px 0; }
.df-story-grid { display: grid; grid-template-columns: 1fr; gap: 28px; align-items: center; }
@media (min-width: 1024px) { .df-story-grid { grid-template-columns: 1fr 1fr; gap: 40px; } }
.df-story-copy { margin: 12px 0 0; font-size: 13px; line-height: 1.65; color: #4C5C54; }
.df-story-stats { margin-top: 22px; padding-top: 20px; border-top: 1px solid #E2E8E3; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.df-stat-num { margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 26px; font-weight: 600; color: #0B3D2E; }
.df-stat-label { margin: 4px 0 0; font-size: 11px; color: #5C6B63; }

.df-journal-card { background: #fff; border: 1px solid #DCE5DD; border-radius: 16px; padding: 20px; }
@media (min-width: 640px) { .df-journal-card { padding: 32px; } }
.df-journal-sub { margin: 8px 0 0; font-size: 13px; color: #5C6B63; }
.df-newsletter-form { margin-top: 16px; display: flex; flex-direction: column; gap: 8px; }
@media (min-width: 640px) { .df-newsletter-form { flex-direction: row; } }
.df-newsletter-form input { flex: 1; border: 1px solid #D7E0D9; border-radius: 6px; background: #FAFBF9; padding: 10px 12px; font-size: 13px; }
.df-newsletter-ok { margin: 0; padding: 10px 14px; border-radius: 8px; background: #F2F7F3; border: 1px solid #CFE2D4; color: #145A32; font-size: 12px; font-weight: 600; }
.df-journal-social { margin-top: 18px; padding-top: 16px; border-top: 1px solid #EAECE6; }

/* Green Social Bubbles */
.df-social-title { margin: 0; font-size: 14px; font-weight: 600; }
.df-social-light .df-social-title { color: #0B3D2E; }
.df-social-dark .df-social-title { color: #A9D6B8; }
.df-social-row { margin-top: 10px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.df-social-bubble { width: 40px; height: 40px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; color: #fff; background: linear-gradient(135deg, #239B56, #145A32); border: 1px solid #1E8449; box-shadow: 0 6px 14px rgba(20,90,50,0.25); transition: transform 0.2s, box-shadow 0.2s; }
.df-social-dark .df-social-bubble { border-color: rgba(76,175,115,0.75); box-shadow: 0 6px 16px rgba(0,0,0,0.28); }
.df-social-bubble:hover { transform: translateY(-2px); background: linear-gradient(135deg, #27AE60, #198754); box-shadow: 0 8px 18px rgba(30,132,73,0.38); }

/* Dark Metallic Policy Pages */
.df-policy-theme { background: #090A0B; color: #f4f4f5; }
.df-policy-shell { background: #090A0B; color: #f4f4f5; padding: 36px 16px 64px; min-height: 70vh; }
.df-policy-container { max-width: 960px; margin: 0 auto; }
.df-policy-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; border-bottom: 1px solid #27272a; padding-bottom: 16px; }
.df-policy-back { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #a1a1aa; }
.df-policy-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.df-policy-tabs a { font-size: 12px; font-weight: 600; padding: 6px 12px; border-radius: 6px; border: 1px solid #27272a; color: #a1a1aa; }
.df-policy-tabs a.is-active { background: #f4f4f5; color: #090A0B; border-color: #f4f4f5; }
.df-policy-note { margin-top: 20px; border: 1px solid #27272a; background: #111315; border-radius: 8px; padding: 10px 14px; font-size: 12px; color: #d4d4d8; }
.df-policy-eyebrow { margin: 28px 0 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.2em; color: #a1a1aa; }
.df-policy-h1 { margin: 8px 0 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 36px; font-weight: 500; color: #fff; }
.df-policy-intro { margin: 14px 0 0; max-width: 680px; font-size: 15px; line-height: 1.65; color: #d4d4d8; }
.df-policy-ctas { margin-top: 24px; display: flex; flex-wrap: wrap; gap: 12px; }
.df-policy-pdf-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 10px 22px; border-radius: 8px; background: linear-gradient(to bottom, #f4f4f5, #d4d4d8); color: #090a0b; font-size: 13px; font-weight: 600; }
.df-policy-preview-btn { min-height: 46px; padding: 10px 18px; border-radius: 8px; border: 1px solid #3f3f46; background: #18181b; color: #e4e4e7; font-size: 12px; font-weight: 600; }
.df-policy-iframe-wrap { margin-top: 20px; border: 1px solid #27272a; border-radius: 12px; overflow: hidden; }
.df-policy-iframe-wrap iframe { width: 100%; height: 460px; border: 0; background: #18181b; }
.df-policy-cards { margin-top: 32px; display: grid; grid-template-columns: 1fr; gap: 16px; }
@media (min-width: 768px) { .df-policy-cards { grid-template-columns: 1fr 1fr; } }
.df-policy-card { border: 1px solid #27272a; background: #111315; border-radius: 12px; padding: 20px; }
.df-policy-card h2 { margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: #fff; }
.df-policy-card ul { margin: 12px 0 0; padding-left: 16px; font-size: 13px; color: #d4d4d8; line-height: 1.7; }
.df-faq-list { margin-top: 28px; border: 1px solid #27272a; border-radius: 12px; overflow: hidden; background: #111315; }
.df-faq-item { border-bottom: 1px solid #27272a; padding: 16px 20px; }
.df-faq-item summary { font-size: 14px; font-weight: 600; color: #fff; cursor: pointer; }
.df-faq-item p { margin: 10px 0 0; font-size: 13px; color: #d4d4d8; line-height: 1.6; }

/* Product Detail & Cart Pages */
.df-pdp-grid { display: grid; grid-template-columns: 1fr; gap: 28px; }
@media (min-width: 768px) { .df-pdp-grid { grid-template-columns: 1fr 1fr; } }
.df-pdp-media { border-radius: 14px; overflow: hidden; background: #F5F3ED; }
.df-pdp-desc { margin: 14px 0; font-size: 14px; line-height: 1.6; color: #4C5C54; }
.df-select { width: 100%; border: 1px solid #DCE3DD; border-radius: 6px; padding: 10px; font-size: 13px; margin: 6px 0 14px; }
.df-pdp-ship-note { margin-top: 14px; font-size: 12px; color: #5C6B63; }
.df-cart-page-grid { margin-top: 20px; display: grid; grid-template-columns: 1fr; gap: 24px; }
@media (min-width: 1024px) { .df-cart-page-grid { grid-template-columns: 1.5fr 1fr; } }
.df-cart-page-row { display: flex; gap: 14px; align-items: center; border: 1px solid #E5E8E3; border-radius: 12px; padding: 14px; margin-bottom: 12px; }
.df-cart-page-row img { width: 72px; height: 72px; border-radius: 8px; object-fit: cover; }
.df-cart-page-meta { flex: 1; }
.df-cart-summary { border: 1px solid #E5E8E3; border-radius: 12px; background: #FAFBF9; padding: 20px; height: fit-content; }
.df-empty-box { margin-top: 24px; border: 1px solid #E5E8E3; background: #FAFBF9; border-radius: 12px; padding: 48px 20px; text-align: center; }

/* Drawers (Side Menu & Bag) */
.df-drawer-backdrop { position: fixed; inset: 0; z-index: 60; display: flex; }
.df-drawer-backdrop[hidden] { display: none; }
.df-drawer-overlay { position: fixed; inset: 0; background: rgba(11,30,23,0.48); backdrop-filter: blur(2px); }
.df-side-panel { position: relative; z-index: 2; width: 88vw; max-width: 360px; height: 100%; background: #fff; display: flex; flex-direction: column; overflow-y: auto; }
.df-side-top { padding: 20px 24px 14px; }
.df-side-brand-row { display: flex; align-items: center; justify-content: space-between; }
.df-side-brand { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 30px; font-weight: 600; letter-spacing: 0.06em; color: #14231C; }
.df-side-close, .df-icon-circle { width: 34px; height: 34px; border-radius: 999px; border: 2px solid #6B8E78; background: #fff; color: #145A32; font-size: 18px; display: inline-flex; align-items: center; justify-content: center; }
.df-side-tagline { margin: 8px 0 0; font-size: 14px; color: #5C6B63; }
.df-side-search { margin-top: 16px; display: flex; border: 1px solid #DCE3DD; border-radius: 8px; padding: 8px 12px; }
.df-side-search input { flex: 1; border: 0; outline: none; font-size: 14px; }
.df-side-search button { border: 0; background: transparent; }
.df-side-nav { padding: 0 24px 28px; }
.df-side-list, .df-side-help-list { list-style: none; margin: 0; padding: 0; }
.df-side-list li, .df-side-help-list li { border-bottom: 1px solid #EAECE6; }
.df-side-list a, .df-side-help-list a { display: flex; justify-content: space-between; padding: 14px 0; font-size: 15px; font-weight: 500; color: #14231C; }
.df-side-help { margin-top: 20px; border-top: 1px solid #E2E8E3; padding-top: 18px; }
.df-side-help-label { margin: 0 0 6px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #5C6B63; }
.df-side-social { margin-top: 20px; border-top: 1px solid #E2E8E3; padding-top: 18px; }

.df-cart-panel { position: relative; z-index: 2; margin-left: auto; width: 92vw; max-width: 420px; height: 100%; background: #fff; display: flex; flex-direction: column; }
.df-cart-head { display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid #E7ECE8; }
.df-cart-eyebrow { margin: 0; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.14em; color: #145A32; }
.df-cart-head h2 { margin: 2px 0 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 24px; }
.df-cart-items { flex: 1; overflow-y: auto; padding: 16px 20px; }
.df-cart-empty { text-align: center; padding: 40px 12px; }
.df-cart-empty-title { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 24px; margin: 0; }
.df-cart-empty-sub { font-size: 12px; color: #5C6B63; margin: 6px 0 18px; }
.df-cart-row { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid #EEF2EE; }
.df-cart-row img { width: 64px; height: 64px; border-radius: 8px; object-fit: cover; }
.df-cart-row-info { flex: 1; }
.df-cart-row-title { margin: 0; font-size: 13px; font-weight: 600; }
.df-cart-row-variant { margin: 2px 0 0; font-size: 11px; color: #5C6B63; }
.df-cart-row-price { margin: 4px 0 0; font-size: 13px; font-weight: 700; color: #0B3D2E; }
.df-qty-controls { margin-top: 8px; display: flex; align-items: center; gap: 8px; }
.df-qty-controls button { border: 1px solid #DCE3DD; background: #fff; border-radius: 4px; width: 26px; height: 26px; }
.df-remove-link { border: 0 !important; background: transparent !important; width: auto !important; color: #9E2A2B; font-size: 11px; text-decoration: underline; margin-left: auto; }
.df-cart-foot { border-top: 1px solid #E7ECE8; padding: 16px 20px; background: #FAFBF9; }
.df-coupon-note { margin: 8px 0 0; font-size: 11px; color: #145A32; }
.df-cart-subtotal-row { display: flex; justify-content: space-between; align-items: center; margin: 14px 0; font-size: 15px; }
.df-cart-foot-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

/* Footer */
.df-footer { background: #0B3D2E; color: #E6EFE9; }
.df-footer-policy { background: #050506; border-top: 1px solid #27272a; color: #d4d4d8; }
.df-footer-grid { max-width: 1360px; margin: 0 auto; padding: 40px 16px; display: grid; grid-template-columns: 1fr; gap: 28px; }
@media (min-width: 640px) { .df-footer-grid { grid-template-columns: repeat(2, 1fr); padding: 52px 24px; } }
@media (min-width: 1024px) { .df-footer-grid { grid-template-columns: 1.5fr 1fr 1fr 1fr; padding: 56px 32px; } }
.df-footer-desc { margin: 14px 0 0; max-width: 300px; font-size: 12px; line-height: 1.6; color: #C2D6C8; }
.df-footer-social { margin-top: 18px; }
.df-footer-col-title { margin: 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.16em; color: #9AC4A8; }
.df-footer-links { list-style: none; margin: 14px 0 0; padding: 0; font-size: 12px; line-height: 2; color: #D8E7DC; }
.df-footer-links a:hover { color: #ffffff; }
.df-footer-bottom { border-top: 1px solid #1A5140; }
.df-footer-policy .df-footer-bottom { border-top-color: #27272a; }
.df-footer-bottom-inner { max-width: 1360px; margin: 0 auto; padding: 18px 16px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; font-size: 11px; color: #A8C4B2; }

/* Interactive Modals, Live Search Dropdown, Quick-View & Checkout */
.df-card-trigger { width: 100%; border: 0; padding: 0; text-align: left; }
.df-title-trigger { border: 0; background: transparent; padding: 0; font: inherit; color: inherit; text-align: left; }
.df-title-trigger:hover { color: #0B3D2E; text-decoration: underline; }
.df-search-wrap { position: relative; flex: 1; max-width: 460px; display: none; }
@media (min-width: 768px) { .df-search-wrap { display: block; } .df-search-desktop { width: 100%; max-width: none; } }
.df-search-dropdown { position: absolute; left: 0; right: 0; top: calc(100% + 6px); background: #fff; border: 1px solid #DCE3DD; border-radius: 10px; box-shadow: 0 18px 36px rgba(11,30,23,0.16); z-index: 50; max-height: 360px; overflow-y: auto; }
.df-search-dropdown[hidden] { display: none; }
.df-search-hit { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 12px; border: 0; border-bottom: 1px solid #F0F3EF; background: #fff; text-align: left; }
.df-search-hit:hover { background: #F4F8F5; }
.df-search-hit img, .df-search-hit svg { width: 40px; height: 40px; border-radius: 6px; object-fit: cover; flex-shrink: 0; }
.df-search-hit-title { font-size: 13px; font-weight: 600; color: #14231C; }
.df-search-hit-meta { font-size: 11px; color: #5C6B63; }

.df-modal-backdrop { position: fixed; inset: 0; z-index: 70; display: flex; align-items: center; justify-content: center; padding: 12px; }
.df-modal-backdrop[hidden] { display: none; }
.df-modal-overlay { position: fixed; inset: 0; background: rgba(11,30,23,0.56); backdrop-filter: blur(3px); }
.df-modal-box { position: relative; z-index: 2; width: 100%; max-height: 90vh; overflow-y: auto; background: #fff; color: #14231C; border-radius: 16px; padding: 20px; box-shadow: 0 24px 60px rgba(0,0,0,0.28); }
.df-modal-lg { max-width: 820px; }
.df-modal-md { max-width: 540px; }
.df-modal-close { position: sticky; top: 0; float: right; z-index: 4; }
.df-field { width: 100%; border: 1px solid #DCE3DD; border-radius: 7px; padding: 9px 11px; font-size: 13px; background: #FAFBF9; color: #14231C; }
.df-form-grid { display: grid; grid-template-columns: 1fr; gap: 10px; margin-top: 12px; }
@media (min-width: 540px) { .df-form-grid { grid-template-columns: 1fr 1fr; } }
.df-span-2 { grid-column: 1 / -1; }
.df-review-card { border: 1px solid #E5E8E3; border-radius: 10px; padding: 12px; margin-top: 10px; background: #FAFBF9; }
.df-review-photos { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.df-review-photos img { width: 56px; height: 56px; border-radius: 6px; object-fit: cover; border: 1px solid #DCE3DD; }
.df-cart-thumb-svg { width: 64px; height: 64px; border-radius: 8px; overflow: hidden; flex-shrink: 0; }
.df-toast { position: fixed; bottom: 14px; right: 14px; z-index: 80; display: flex; align-items: center; gap: 8px; background: #0B3D2E; color: #fff; padding: 12px 16px; border-radius: 8px; font-size: 12px; font-weight: 600; box-shadow: 0 12px 24px rgba(0,0,0,0.2); }
.df-toast[hidden] { display: none; }
"""

    files["assets/theme.js"] = """(function () {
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
"""

    return files


def validate_shopify_files(files: dict[str, str]) -> None:
    """Validate every JSON template/config/locale and every Liquid {% schema %} block."""
    for rel_path, content in files.items():
        if rel_path.endswith(".json"):
            parsed = json.loads(content)
            if rel_path == "config/settings_schema.json":
                assert isinstance(parsed, list) and parsed[0].get("name") == "theme_info", (
                    "config/settings_schema.json must begin with theme_info block"
                )
        elif rel_path.startswith("sections/") and rel_path.endswith(".liquid"):
            match = re.search(r"\{%\s*schema\s*%\}(.*?)\{%\s*endschema\s*%\}", content, re.DOTALL)
            assert match is not None, f"Missing {{% schema %}} block in {rel_path}"
            schema_obj = json.loads(match.group(1))
            assert "name" in schema_obj and "settings" in schema_obj, f"Invalid schema in {rel_path}"
        elif rel_path == "layout/theme.liquid":
            assert "{{ content_for_header }}" in content, "Missing {{ content_for_header }}"
            assert "{{ content_for_layout }}" in content, "Missing {{ content_for_layout }}"


def main() -> None:
    files = build_theme_files()
    validate_shopify_files(files)

    if os.path.exists(BUILD_DIR):
        shutil.rmtree(BUILD_DIR)
    os.makedirs(BUILD_DIR, exist_ok=True)

    # Write Liquid, JSON, CSS, and JS files
    for rel_path, content in files.items():
        dest = os.path.join(BUILD_DIR, rel_path)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, "w", encoding="utf-8") as f:
            f.write(content)

    # Copy real binary media & policy PDFs into assets/
    assets_dir = os.path.join(BUILD_DIR, "assets")
    os.makedirs(assets_dir, exist_ok=True)
    for asset_name, src_path in ASSET_SOURCES.items():
        if not os.path.exists(src_path):
            raise FileNotFoundError(f"Required asset missing: {src_path}")
        shutil.copy2(src_path, os.path.join(assets_dir, asset_name))

    top_folders = ("layout", "config", "locales", "sections", "snippets", "templates", "assets")

    # Sync valid Shopify OS 2.0 theme directories to workspace root so connecting THIS repo directly in Shopify works!
    for folder in top_folders:
        src_folder = os.path.join(BUILD_DIR, folder)
        dest_folder = os.path.join(ROOT_DIR, folder)
        if os.path.exists(dest_folder):
            shutil.rmtree(dest_folder)
        shutil.copytree(src_folder, dest_folder)

    # Package at ZIP root (no extra parent folder)
    count = 0
    with zipfile.ZipFile(OUTPUT_ZIP, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for folder in top_folders:
            folder_path = os.path.join(BUILD_DIR, folder)
            for dirpath, _dirnames, filenames in os.walk(folder_path):
                for fname in sorted(filenames):
                    full_path = os.path.join(dirpath, fname)
                    arcname = os.path.relpath(full_path, BUILD_DIR).replace(os.sep, "/")
                    zf.write(full_path, arcname)
                    count += 1

    with zipfile.ZipFile(OUTPUT_ZIP, "r") as zf:
        bad = zf.testzip()
        if bad is not None:
            raise RuntimeError(f"Corrupt ZIP entry: {bad}")
        entries = zf.namelist()
        for entry in entries:
            assert entry.split("/")[0] in top_folders, f"Unexpected root entry in ZIP: {entry}"
            assert not entry.lower().endswith(".pdf"), f"Unsupported PDF inside Shopify theme ZIP: {entry}"

    os.makedirs(os.path.dirname(PUBLIC_ZIP), exist_ok=True)
    shutil.copy2(OUTPUT_ZIP, PUBLIC_ZIP)
    shutil.rmtree(BUILD_DIR)

    print(
        f"SHOPIFY_THEME_ZIP_OK entries={count} bytes={os.path.getsize(OUTPUT_ZIP)} path={OUTPUT_ZIP}"
    )


if __name__ == "__main__":
    main()
