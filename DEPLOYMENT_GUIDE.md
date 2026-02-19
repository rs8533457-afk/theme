# 🛍️ Maison Blanc Shopify Theme - Complete Deployment Guide

## 📦 What You Have

Your complete Shopify theme package includes:

```
✅ theme.json - Theme metadata
✅ settings_schema.json - All customizable settings
✅ theme-styles.css - Complete stylesheet
✅ theme-script.js - JavaScript functionality
✅ section-header.liquid - Navigation header
✅ section-hero.liquid - Full-screen hero
✅ Config files & documentation
```

---

## 🚀 Quick Start (5 Minutes)

### Option 1: Manual Upload via Shopify Admin

1. **Download all files** from this package
2. **Organize in folders:**
   ```
   maison-blanc-theme/
   ├── config/
   │   ├── theme.json
   │   └── settings_schema.json
   ├── assets/
   │   ├── theme-styles.css
   │   └── theme-script.js
   ├── sections/
   │   ├── section-header.liquid
   │   └── section-hero.liquid
   ├── layout/
   │   └── theme.liquid
   └── templates/
       └── index.liquid
   ```

3. **Go to Shopify Admin:**
   - Online Store > Themes
   - Upload theme folder
   - Wait for upload to complete

4. **Configure:**
   - Click "Customize"
   - Fill in all settings
   - Save and publish

### Option 2: Using Shopify CLI (Recommended)

```bash
# Install Shopify CLI
npm install -g @shopify/cli

# Login to your store
shopify login --store=yourstore.myshopify.com

# Push theme
cd maison-blanc-theme
shopify theme push

# Open preview
shopify theme dev
```

---

## ⚙️ Configuration Steps

### Step 1: Brand Customization

**In Shopify Admin > Customize:**

```
Colors Tab:
  □ Background Color: #0a0a0a
  □ Text Color: #f8f6f2
  □ Accent Color: #b8986a
  □ Gray Color: #8a8680
  □ Border Color: #3a3a38
```

### Step 2: Store Information

**Store Settings:**
```
  □ Store Location City: Paris
  □ Store Location Country: France
  □ Brand Tagline: "Quiet luxury · Refined simplicity · Timeless form"
  □ Collection Season: 2025 – 26
  □ Number of Pieces: 24
```

### Step 3: Content

**Hero Section:**
```
  □ Hero Label: Luxury Fashion
  □ Hero Title: Maison Blanc
  □ Primary CTA: Discover Collection
  □ Primary CTA Link: /collections/all
  □ Secondary CTA: View Lookbook
  □ Secondary CTA Link: /pages/lookbook
```

### Step 4: Collections

**Featured Section:**
```
  □ Select Collection: Featured
  □ Number of Products: 6
  □ Section Title: Featured Collection
  □ Subtitle: Handpicked selections from our latest releases
```

### Step 5: Newsletter

**Newsletter Settings:**
```
  □ Title: Stay Connected
  □ Subtitle: Receive updates on new collections and exclusive offers
  □ Email Placeholder: Your email address
  □ Button Text: Subscribe
```

### Step 6: Social Media

**Social Links:**
```
  □ Instagram: https://instagram.com/yourstore
  □ Pinterest: https://pinterest.com/yourstore
  □ TikTok: https://tiktok.com/@yourstore
  □ Facebook: https://facebook.com/yourstore
```

---

## 📝 Essential Files Explained

### `theme.json`
Defines theme metadata:
- Name, description, version
- Author information
- Preset configurations

### `settings_schema.json`
Controls what appears in theme customizer:
- Color pickers
- Text fields
- Collection selectors
- Font pickers
- All user-facing settings

### `theme-styles.css`
Main stylesheet:
- All colors use CSS variables
- Responsive breakpoints
- Animation definitions
- Component styling

### `theme-script.js`
JavaScript functionality:
- Cart management
- Wishlist features
- Newsletter signup
- Animations
- Event handlers

### Liquid Sections
`.liquid` files use Shopify's templating:
- Dynamic content from settings
- Product loop integration
- Automatic cart updates
- Multi-language support

---

## 🎨 Color Customization

All colors use CSS variables. Update in `settings_schema.json`:

```json
{
  "type": "color",
  "id": "color_accent",
  "label": "Accent Color",
  "default": "#b8986a"
}
```

Then use in CSS:
```css
color: {{ settings.color_accent }};
```

---

## 📱 Responsive Behavior

Theme is fully responsive:

| Device | Width | Layout |
|--------|-------|--------|
| Desktop | 1400px+ | 3 columns |
| Tablet | 768-1399px | 2 columns |
| Mobile | 480-767px | 1 column |
| Small | <480px | 1 column, optimized |

Test on:
- Desktop (Chrome DevTools)
- iPad/Tablet
- iPhone (small & large)
- Android

---

## 🛒 Shopping Cart Integration

The theme automatically integrates with Shopify's cart:

### Add to Cart
```liquid
<form action="/cart/add" method="post">
  <input type="hidden" name="id" value="{{ product.variants.first.id }}">
  <button type="submit">Add to Cart</button>
</form>
```

### Display Cart Count
```liquid
<span class="cart-count">{{ cart.item_count }}</span>
```

### Cart Page
Automatically links to `/cart`

---

## 🔍 SEO & Performance

### Meta Tags
Automatically optimized:
- Dynamic title tags
- Meta descriptions
- Canonical URLs
- Structured data

### Image Optimization
```liquid
{{ product.featured_image | image_url: width: 400 }}
```

### Performance
- CSS minified
- JavaScript optimized
- Lazy loading ready
- CDN delivered assets

---

## 📧 Newsletter Integration

Newsletter uses Shopify's customer email system:

```liquid
{% form 'customer-newsletter' %}
  <input type="email" name="contact[email]" placeholder="Email">
  <button type="submit">Subscribe</button>
{% endform %}
```

Subscribers appear in:
- Shopify Admin > Customers
- Email marketing apps (Klaviyo, Mailchimp)

---

## 🧪 Testing Checklist

Before going live:

```
Layout & Design
  ☑ Header displays correctly
  ☑ Hero animations smooth
  ☑ Products grid responsive
  ☑ Footer clean and organized
  ☑ Newsletter form visible

Functionality
  ☑ Add to cart works
  ☑ Wishlist toggles
  ☑ Newsletter subscribes
  ☑ Links work
  ☑ Search functions

Mobile
  ☑ Mobile menu responsive
  ☑ Touch-friendly buttons
  ☑ Images load properly
  ☑ Text readable
  ☑ No horizontal scroll

Performance
  ☑ Fast load times
  ☑ Animations smooth
  ☑ No console errors
  ☑ Images optimized
  ☑ JSON valid

SEO
  ☑ Meta tags present
  ☑ Canonical URLs correct
  ☑ Sitemap generated
  ☑ Robots.txt set
  ☑ Schema markup valid
```

---

## 🚨 Troubleshooting

### Settings not showing
**Problem:** Customizer is empty
**Solution:** 
1. Check settings_schema.json syntax (valid JSON)
2. Clear browser cache
3. Reload customizer

### Styles not applying
**Problem:** CSS not showing
**Solution:**
1. Verify file path in theme.liquid
2. Check CSS syntax
3. Hard refresh (Ctrl+Shift+R)

### JavaScript errors
**Problem:** Console shows errors
**Solution:**
1. Check syntax in theme-script.js
2. Verify Liquid variable names
3. Check for typos in HTML

### Products not displaying
**Problem:** Empty product grid
**Solution:**
1. Ensure collection is selected
2. Verify products in collection
3. Check filter settings

### Cart not working
**Problem:** Add to cart does nothing
**Solution:**
1. Verify form structure
2. Check for JavaScript errors
3. Test on different browser

---

## 📊 Analytics Setup

### Google Analytics
Add to theme.liquid `<head>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Shopify Analytics
Automatic - configure in Shopify Admin > Apps

---

## 🔐 Security & HTTPS

✅ Ensure:
- SSL certificate active
- All resources load over HTTPS
- No mixed content warnings
- Form validation enabled

---

## 📞 Support Resources

### Official Docs
- [Shopify Liquid](https://shopify.dev/api/liquid)
- [Shopify Themes](https://shopify.dev/themes)
- [Shopify CLI](https://shopify.dev/themes/tools/cli)

### Community
- Shopify Community Forums
- GitHub Discussions
- Stack Overflow

### Professional Help
- Shopify Expert Partners
- Agency Partners
- Freelance Developers

---

## 🎯 Final Checklist Before Launch

```
Preparation
  ☑ All files organized correctly
  ☑ settings_schema.json validated
  ☑ All colors customized
  ☑ Brand assets prepared

Configuration
  ☑ Store location set
  ☑ Collections created
  ☑ Products added
  ☑ Navigation menus configured
  ☑ Social links added

Testing
  ☑ Desktop tested
  ☑ Mobile tested
  ☑ Tablet tested
  ☑ Cart tested
  ☑ All links verified

Optimization
  ☑ Images optimized
  ☑ CSS minified
  ☑ JavaScript minified
  ☑ Analytics configured
  ☑ SEO optimized

Launch
  ☑ HTTPS enabled
  ☑ Theme published
  ☑ DNS configured
  ☑ Email verified
  ☑ Backups taken
```

---

## 📈 Post-Launch

After going live:

1. **Monitor Performance**
   - Check Core Web Vitals
   - Monitor page speed
   - Track bounce rate

2. **Gather Feedback**
   - User testing
   - Customer feedback
   - Analytics review

3. **Optimize**
   - Improve slow pages
   - Fix issues
   - Update content

4. **Maintain**
   - Regular backups
   - Security updates
   - Content updates

---

## 📄 File Reference

| File | Purpose | Location |
|------|---------|----------|
| theme.json | Metadata | `/config/theme.json` |
| settings_schema.json | Customizer settings | `/config/settings_schema.json` |
| theme-styles.css | Styles | `/assets/theme-styles.css` |
| theme-script.js | JavaScript | `/assets/theme-script.js` |
| section-header.liquid | Header | `/sections/section-header.liquid` |
| section-hero.liquid | Hero | `/sections/section-hero.liquid` |
| theme.liquid | Master layout | `/layout/theme.liquid` |
| index.liquid | Homepage | `/templates/index.liquid` |

---

**Status**: ✅ Production Ready  
**Version**: 1.0.0  
**Last Updated**: February 2026

**Ready to deploy? Start with Option 1 or 2 above!** 🚀
