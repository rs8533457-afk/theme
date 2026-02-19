# Maison Blanc - Shopify Store Template

## Overview

This is a complete, luxury e-commerce store template based on the "Maison Blanc" design aesthetic. It includes a full-featured storefront with hero section, product catalog, shopping cart integration, and newsletter signup.

---

## Files Included

### 1. **shopify-maison-blanc-store.html** (HTML/CSS Template)
A complete, self-contained HTML file that works as a standalone storefront. This is perfect for:
- Testing and previewing the design
- Using as a static website
- Starting point for custom development
- Reference implementation

**Features:**
- Fully responsive design (mobile, tablet, desktop)
- Animated hero section with luxury aesthetic
- Product grid with 6 sample products
- Add to cart functionality
- Wishlist feature
- Newsletter signup
- Footer with social links
- Smooth animations and transitions

### 2. **shopify-liquid-template.liquid** (Shopify Native Template)
A Shopify Liquid template designed for direct integration into a Shopify store. This version:
- Uses Shopify's Liquid templating language
- Dynamically pulls products from collections
- Integrates with Shopify's cart system
- Uses Shopify's customer account system
- Supports dynamic content and settings
- Ready to deploy in a Shopify theme

**To use:**
1. Upload to your Shopify theme's `sections/` or `templates/` folder
2. Configure in Shopify theme editor
3. Connect to your product collections

---

## Color Palette

```
Primary Colors:
  - Black:      #0a0a0a (Background)
  - White:      #f8f6f2 (Text)
  - Ivory:      #e8e4dd (Accents)
  - Gold:       #b8986a (Highlights)
  - Gray:       #8a8680 (Secondary text)
  - Dark Gray:  #3a3a38 (Borders)

Usage:
  Gold (#b8986a) - Primary CTA buttons, hover states
  White (#f8f6f2) - Main text, backgrounds
  Gray (#8a8680) - Secondary text, navigation
```

---

## Typography

```
Headlines: Cormorant Garamond
  - Weight: 300, 400, 500
  - Style: Normal, Italic
  - Usage: Hero title, product names, section titles

Body: Raleway
  - Weight: 200, 300, 400, 500, 600
  - Usage: Navigation, descriptions, body text
```

---

## Key sections & Components

### Header & Navigation
- Fixed header with blur backdrop
- Logo (customizable)
- Main navigation menu
- Icons for: Search, Account, Cart (with item counter)
- Responsive mobile menu support

### Hero Section
```
Elements:
  - Animated gradient background
  - Fabric silhouette effect
  - Editorial vertical lines
  - Brand wordmark (animated text reveal)
  - Tagline
  - CTA buttons (Discover Collection, View Lookbook)
  - Collection badge (e.g., "2025-26")
  - Scroll indicator with pulsing dot
  - Collection counter

Animations:
  - Text slides up and reveals
  - Background light shifts
  - Fabric floats subtly
  - Lines appear with staggered timing
  - Corner marks fade in
```

### Featured Products Section
- Grid layout (auto-fit, responsive)
- Product cards with:
  - High-quality image placeholder
  - Product category label
  - Product name (serif font)
  - Description
  - Price (with sale price support)
  - "Add to Cart" button
  - Wishlist heart button
- Hover effects (image zoom, color change)
- "View Full Catalog" button

### Newsletter Section
- Centered signup form
- Email input with validation
- Subscribe button
- Clean, minimal design

### Footer
- 4-column layout (Shop, Support, About, Legal)
- Social media links
- Copyright information
- Responsive to 2-column on mobile

---

## Functionality

### JavaScript Features

#### 1. Product Management
```javascript
// Add to cart
- Click "Add to Cart" → updates cart counter
- Shows confirmation message
- In Shopify template: Adds to actual cart

// Wishlist
- Click heart icon ♡ → toggles to ♥
- Changes color to gold when added
- Persistence (in production, save to localStorage)
```

#### 2. Interactivity
```javascript
// Mouse parallax on hero
- Subtle background movement based on mouse position
- Creates depth and elegance
- Disabled on mobile for performance

// Particle animation
- Floating particles in hero background
- Auto-generated with random timing
- Continuous animation throughout session
```

#### 3. Navigation
```javascript
// Smooth scrolling
- "Discover Collection" button scrolls to products
- Smooth behavior for better UX
```

---

## Customization Guide

### Change Brand Name
**HTML Template:**
```html
<a href="/" class="logo">YourBrand <span class="logo-italic">Name</span></a>
```

**Liquid Template:**
```liquid
<a href="/" class="logo">{{ shop.name }}</a>
```

### Change Colors
All colors are CSS variables in `:root {}`

```css
:root {
  --white: #f8f6f2;      /* Change text color */
  --black: #0a0a0a;      /* Change background */
  --gold: #b8986a;       /* Change accent color */
  --gray: #8a8680;       /* Change secondary text */
}
```

### Add Your Products
**HTML:**
Duplicate a `.product-card` div and update:
- Image emoji: `<div class="product-image">👗</div>`
- Name: `<h3 class="product-name">Your Product</h3>`
- Price: `<div class="product-price">$XXX</div>`

**Liquid:**
Automatically pulls from `collections.featured.products`

### Update Navigation Links
**HTML:**
```html
<nav class="menu">
  <a href="#shop">Shop</a>
  <a href="#about">About</a>
  <a href="#lookbook">Lookbook</a>
  <a href="#contact">Contact</a>
</nav>
```

**Liquid:**
```liquid
{% for link in linklists.main-menu.links %}
  <a href="{{ link.url }}">{{ link.title }}</a>
{% endfor %}
```

---

## Responsive Breakpoints

```css
Desktop:     1400px+ (default)
Tablet:      768px - 1399px
Mobile:      480px - 767px
Small phone: < 480px
```

Changes at breakpoints:
- Products grid: 3 columns → 2 columns → 1 column
- Navigation: Full menu → Hidden (mobile menu needed)
- Footer: 4 columns → 2 columns → 1 column
- Padding/margins: Reduced on smaller screens

---

## How to Deploy

### Option 1: Static HTML
1. Upload `shopify-maison-blanc-store.html` to your web host
2. Point domain to the file
3. Works immediately (no backend needed)

### Option 2: Full Shopify Integration
1. Create a Shopify store account
2. Create a new theme or custom theme
3. Upload `shopify-liquid-template.liquid` to your theme
4. Configure the template in Shopify theme editor
5. Connect your product collections
6. Set up footer links in Shopify menu settings

### Option 3: Custom Implementation
1. Use HTML template as reference
2. Extract CSS and adapt to your framework (Next.js, React, Vue, etc.)
3. Connect to your backend/CMS
4. Customize branding and content

---

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ⚠️ IE11 (some features may not work - not recommended)

---

## Performance Considerations

- **Images:** Use optimized, compressed images
- **Animations:** Hardware-accelerated (CSS transforms)
- **Font Loading:** Google Fonts (async)
- **Scripts:** Minimal vanilla JavaScript (no dependencies)

---

## SEO Features (Liquid Template)

- Dynamic `<title>` tags
- Meta descriptions
- Canonical URLs
- Structured data support
- Image optimization
- Schema.org markup ready

---

## Security Considerations

**For Production:**
1. HTTPS: Enable SSL/TLS
2. Form validation: Use backend validation (not just frontend)
3. Cart: Use Shopify's secure cart (automatic in Liquid template)
4. Links: Update all placeholder links
5. Images: Use CDN for fast delivery

---

## Sample Content Customization

### Hero Section
```html
<div class="label"><span></span>LOCATION — City</div>
<div class="wordmark">
  <span class="word">Your Brand</span>
  <span class="word">Name</span>
</div>
<div class="tagline">Your tagline here</div>
```

### Featured Section
```html
<h2 class="section-title">Your Section Title</h2>
<p class="section-subtitle">Your subtitle</p>
```

### Newsletter
```html
<h2 class="newsletter-title">Your Newsletter Title</h2>
<p class="newsletter-subtitle">Your call to action</p>
```

---

## Advanced Customization

### Add Custom Sections
1. Copy existing section style and structure
2. Add unique class names
3. Customize colors and animations
4. Update responsive breakpoints if needed

### Create Product Variants
In the HTML template, create different product card variations:
```html
<!-- Sale item -->
<div class="product-price" style="opacity: 0.6;">
  <s>$1000</s> $500
</div>

<!-- Out of stock -->
<div class="product-card" style="opacity: 0.5;">
  <!-- ... -->
  <button class="add-to-cart" disabled>Out of Stock</button>
</div>
```

### Add Video Background
The template supports actual video. Replace the CSS gradient:
```css
.video-bg {
  background: url('your-video.mp4') center/cover no-repeat;
}
```

Or use `<video>` element:
```html
<video autoplay muted loop class="video-bg">
  <source src="background.mp4" type="video/mp4">
</video>
```

---

## Analytics & Tracking

### For HTML Template
Add tracking code in `<head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### For Shopify
Automatic Shopify analytics tracking. Configure in Shopify admin.

---

## Support & Updates

This template is static and production-ready. For updates:
1. Check for new features online
2. Manually integrate changes
3. Test thoroughly before deploying

---

## License & Attribution

Free to use and customize for your business. When using, credit is appreciated but not required.

---

## Quick Start Checklist

- [ ] Update brand name and logo
- [ ] Change color scheme (CSS variables)
- [ ] Update navigation links
- [ ] Add your products (or connect to Shopify)
- [ ] Update hero tagline and CTA text
- [ ] Add images (replace emoji placeholders)
- [ ] Update footer content and social links
- [ ] Test on mobile devices
- [ ] Set up analytics tracking
- [ ] Deploy and test live

---

## File Structure

```
sto/
├── maison-blanc-hero.html          (Original hero template)
├── shopify-maison-blanc-store.html (HTML store - use this)
├── shopify-liquid-template.liquid  (Shopify native template)
└── README.md                        (This file)
```

---

**Created:** February 2026
**Version:** 1.0
**Status:** Production Ready

For questions or customizations, refer to the inline code comments or consult with a web developer.
