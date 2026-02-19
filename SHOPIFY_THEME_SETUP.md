# Shopify Theme Package: Maison Blanc Luxury

## Complete Theme Installation Guide

This package contains a production-ready Shopify theme for luxury fashion stores.

---

## 📁 File Structure

```
maison-blanc-theme/
├── config/
│   ├── settings_schema.json       (Theme customization options)
│   └── theme.json                  (Theme metadata)
├── layout/
│   ├── theme.liquid               (Master layout template)
│   └── password.liquid            (Password page template)
├── sections/
│   ├── header.liquid              (Header & navigation)
│   ├── hero.liquid                (Hero section)
│   ├── featured-products.liquid   (Product grid)
│   ├── newsletter.liquid          (Newsletter signup)
│   └── footer.liquid              (Footer)
├── templates/
│   ├── index.liquid               (Homepage)
│   ├── product.liquid             (Product page)
│   ├── collection.liquid          (Collection page)
│   ├── page.liquid                (Static pages)
│   └── 404.liquid                 (404 page)
├── assets/
│   ├── maison-blanc-theme.css     (Main stylesheet)
│   ├── maison-blanc-theme.js      (Main script)
│   └── fonts/                     (Custom fonts)
├── snippets/
│   ├── product-card.liquid        (Product card component)
│   └── button.liquid              (Button component)
└── locales/
    └── en.json                    (English translations)
```

---

## 🚀 Installation Steps

### Step 1: Prepare the Theme Files

1. Create a new folder: `maison-blanc-theme`
2. Create all subfolders as shown above
3. Copy provided files into their respective directories

### Step 2: Upload to Shopify

**Option A: Via Shopify Admin**
1. Go to Shopify Admin > Online Store > Themes
2. Click "Upload theme"
3. Select the theme.zip file
4. Click "Upload"

**Option B: Via Shopify CLI**
```bash
npm install -g @shopify/cli
shopify login --store my-store.myshopify.com
shopify theme push
```

### Step 3: Configure Theme Settings

1. In Shopify Admin, click on your theme
2. Click "Customize"
3. Configure all settings:
   - Colors
   - Typography
   - Store location
   - Hero content
   - Product collections
   - Newsletter
   - Social media links

---

## 📝 Files to Create

### 1. `config/theme.json`
```json
{
  "name": "Maison Blanc Luxury",
  "description": "A minimalist luxury fashion theme",
  "version": "1.0.0"
}
```

### 2. `config/settings_schema.json`
See settings_schema.json in the package

### 3. `layout/theme.liquid`
Master layout file with header, footer, and content sections

### 4. `sections/header.liquid`
Navigation header with logo and icons

### 5. `sections/hero.liquid`
Full-screen hero with animations

### 6. `sections/featured-products.liquid`
Product grid display

### 7. `sections/newsletter.liquid`
Newsletter subscription form

### 8. `sections/footer.liquid`
Footer with links and social media

### 9. `templates/index.liquid`
Homepage combining all sections

---

## 🎨 Customization

### Change Colors
In Shopify Admin > Customize > Colors:
- Background Color: #0a0a0a
- Text Color: #f8f6f2
- Accent Color: #b8986a

### Add Products
1. Create product collections
2. In theme settings, select collection
3. Products will auto-populate

### Update Hero Content
In Shopify Admin > Customize > Hero Section:
- Update heading
- Change tagline
- Modify CTA buttons

---

## 🔧 Assets Required

Add to `assets/` folder:

1. **maison-blanc-theme.css** - Main stylesheet
2. **maison-blanc-theme.js** - Main JavaScript
3. **fonts/** - Google Fonts (Cormorant Garamond, Raleway)

---

## 📱 Responsive Breakpoints

- Desktop: 1400px+
- Tablet: 768px - 1399px
- Mobile: 480px - 767px
- Small Mobile: < 480px

---

## ⚙️ Settings Variables

### Colors
```liquid
{{ settings.color_background }}
{{ settings.color_text }}
{{ settings.color_accent }}
{{ settings.color_gray }}
{{ settings.color_border }}
```

### Store Info
```liquid
{{ settings.store_city }}
{{ settings.store_country }}
{{ settings.tagline }}
{{ settings.collection_season }}
{{ settings.pieces_count }}
```

### Social Media
```liquid
{{ settings.social_instagram }}
{{ settings.social_pinterest }}
{{ settings.social_tiktok }}
{{ settings.social_facebook }}
```

---

## 🛒 Shopping Cart Integration

The theme integrates with Shopify's native cart:

```liquid
<form action="/cart/add" method="post">
  <input type="hidden" name="id" value="{{ product.variants.first.id }}">
  <button type="submit" class="add-to-cart">Add to Cart</button>
</form>
```

Cart count displays automatically:
```liquid
{{ cart.item_count }}
```

---

## 📊 SEO & Performance

### Meta Tags
Automatically handled by Shopify, but you can customize:

```liquid
<title>{{ page_title }}{% if page.title != blank %} | {{ shop.name }}{% endif %}</title>
<meta name="description" content="{{ page.description }}">
```

### Image Optimization
```liquid
<img src="{{ product.featured_image | image_url: width: 400 }}" alt="{{ product.title }}">
```

### CSS & JS Minification
All assets should be minified in production.

---

## 🐛 Troubleshooting

### Settings not appearing
- Ensure settings_schema.json is valid JSON
- Check folder structure
- Restart theme editor

### Styles not loading
- Verify CSS file path in theme.liquid
- Check for typos in asset names
- Clear browser cache

### Products not showing
- Ensure collection is selected in settings
- Verify products exist in collection
- Check filter settings

### Cart not updating
- Verify /cart/add.js endpoint
- Check JavaScript console for errors
- Ensure form has proper structure

---

## 📦 Delivery & Deployment

### Testing
1. Upload theme to Shopify
2. Preview in theme preview mode
3. Test all interactive features
4. Check mobile responsiveness
5. Verify cart functionality

### Going Live
1. Publish theme from admin
2. Clear CDN cache
3. Monitor performance metrics
4. Set up Google Analytics

---

## 🔐 Security Considerations

1. **HTTPS Only**: Ensure all resources load over HTTPS
2. **Form Validation**: Validate inputs server-side
3. **XSS Prevention**: Use Liquid's built-in escaping
4. **Rate Limiting**: Configure on Shopify for API calls

---

## 📄 Additional Resources

- [Shopify Liquid Documentation](https://shopify.dev/api/liquid)
- [Shopify Theme Development](https://shopify.dev/themes)
- [Shopify CLI](https://shopify.dev/themes/tools/cli)

---

## 📞 Support

For issues or customization:
1. Check Shopify documentation
2. Review theme settings
3. Contact Shopify support
4. Consult with Shopify expert partners

---

## ✅ Checklist Before Going Live

- [ ] All colors customized to brand
- [ ] Logo/branding updated
- [ ] Navigation links configured
- [ ] Products added to collections
- [ ] Newsletter signup configured
- [ ] Social media links added
- [ ] Contact information updated
- [ ] Shipping policies set
- [ ] Return policies set
- [ ] Payment methods configured
- [ ] SSL certificate active
- [ ] Analytics tracking added
- [ ] Mobile responsiveness tested
- [ ] Cart functionality verified
- [ ] Email notifications tested

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Production Ready
