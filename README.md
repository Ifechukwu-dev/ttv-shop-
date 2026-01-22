# ZTTW Store Clone

A pixel-perfect clone of the ZTTW (The World is Yours) streetwear e-commerce website with full functionality.

## 🎯 Overview

This is a complete clone of https://www.zttw.store/ featuring:

- Minimalist black & white design aesthetic
- All 16 original products from the ZTTW store
- Full e-commerce functionality
- Responsive mobile design
- Smooth animations and transitions

## ✨ Features

### 🛍️ E-Commerce Features

- **Product Catalog**: 16 premium streetwear products
- **Shopping Cart**:
  - Add/remove items
  - Adjust quantities
  - Real-time total calculation
  - Persistent storage (localStorage)
- **Search**: Real-time product search with live results
- **Product Quick View**: Modal popup with details
- **Responsive Design**: Works on all devices

### 🎨 Design Features

- **Minimalist Theme**: Clean black and white color scheme
- **Premium Typography**:
  - Inter for body text
  - Bebas Neue for headlines
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Modern UI**: Dropdown menus, overlays, and sidebars

### 📱 Navigation

- **Desktop Menu**: Full navigation with dropdown
- **Mobile Menu**: Slide-in sidebar navigation
- **Categories**:
  - Hoodies
  - Hats
  - T-Shirts
  - Sweatshirts
  - Shirts
  - All Products

## 📦 Products Included

1. **Zttw Fragment Denim Top** - ₦640,000
2. **Zttw Fragment Denim Pants** - ₦640,000
3. **zttw Crochet Top** - ₦320,000
4. **zttw Crochet shorts** - ₦240,000
5. **zttw Dragon Denim Top** - ₦640,000
6. **zttw Dragon Denim pants** - ₦640,000
7. **zttw biker Jacket** - ₦960,000
8. **Hero Armless Tee - White** - ₦240,000
9. **Hero Armless tee-Black** - ₦240,000
10. **Zttw varsity Jacket - white** - ₦720,000
11. **Zttw Varsity tracksuit - black** - ₦720,000
12. **Zttw pipping tracksuit - Top** - ₦480,000
13. **Zttw pipping tracksuit - pants** - ₦320,000
14. **Zttw wax denim pants - brown** - ₦400,000
15. **Zttw wax denim pants - black** - ₦400,000
16. **Zttw brown camo jorts** - ₦320,000

## 🚀 Getting Started

### Quick Start

1. Open `index.html` in your web browser
2. Browse products
3. Add items to cart
4. Enjoy the shopping experience!

### File Structure

```
shop/
├── index.html       # Main HTML file
├── style.css        # All styles and design
├── script.js        # JavaScript functionality
└── README.md        # This file
```

## 💻 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**:
  - CSS Custom Properties (Variables)
  - Flexbox & Grid
  - Animations & Transitions
  - Media Queries
- **Vanilla JavaScript**: Pure JS, no frameworks
- **Font Awesome**: Icons
- **Google Fonts**: Inter & Bebas Neue

## 🎨 Design System

### Colors

```css
--color-primary: #000000      /* Black */
--color-secondary: #ffffff    /* White */
--color-accent: #1a1a1a       /* Dark Gray */
--color-text-light: #666666   /* Light Gray */
--color-bg-dark: #f5f5f5      /* Light Background */
```

### Typography

- **Primary Font**: Inter (Body text)
- **Display Font**: Bebas Neue (Headers)

### Spacing Scale

- XS: 0.5rem
- SM: 1rem
- MD: 1.5rem
- LG: 2rem
- XL: 3rem
- XXL: 4rem

## 🔧 Key Functionality

### Shopping Cart

```javascript
// Add to cart
addToCart(productId);

// Update quantity
updateCartQuantity(productId, change);

// Remove from cart
removeFromCart(productId);
```

### Search

```javascript
// Real-time search
performSearch(query);
```

### Product Modal

```javascript
// Show product details
showProductModal(productId);
```

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 🌟 Features Cloned from Original

✅ **Navigation**

- Fixed header with scroll effect
- Dropdown shop menu
- Mobile-friendly hamburger menu

✅ **Hero Section**

- Full-height hero with tagline
- "THE WORLD IS YOURS" branding
- Call-to-action button

✅ **Products Grid**

- Responsive product cards
- Hover effects
- Quick actions overlay
- Product badges (New, Popular, Premium)

✅ **Community Section**

- Newsletter subscription
- Social media links (Instagram, WhatsApp)
- Footer with copyright

✅ **Interactions**

- Smooth scrolling
- Cart sidebar
- Search overlay
- Product quick view modal
- Toast notifications

## 💾 Data Persistence

All cart data is stored in browser's localStorage:

- **Key**: `zttw_cart`
- **Data**: Array of cart items with quantities

## 🎯 Original Website Features Replicated

1. ✅ Exact navigation structure
2. ✅ All product categories
3. ✅ Product pricing in Nigerian Naira (₦)
4. ✅ Minimalist design aesthetic
5. ✅ Mobile-responsive layout
6. ✅ Shopping cart functionality
7. ✅ Search functionality
8. ✅ Social media integration

## 🛠️ Customization

### Change Colors

Edit CSS variables in `style.css`:

```css
:root {
  --color-primary: #000000;
  --color-secondary: #ffffff;
  /* Add your custom colors */
}
```

### Add Products

Edit the products array in `script.js`:

```javascript
const products = [
  {
    id: 17,
    name: "Your Product Name",
    price: 500000,
    image: "your-image-url",
    category: "category",
    description: "Product description",
    badge: "New", // or null
  },
];
```

### Modify Layout

- Container max-width: `--container-max-width: 1400px`
- Header height: `--header-height: 70px`

## 🚧 Future Enhancements

Potential additions:

- Backend integration
- User authentication
- Payment processing
- Order management
- Product reviews
- Size/color variants
- Wishlist functionality
- Product filtering by price
- Related products
- Image galleries

## 📄 Notes

- Product images are currently placeholder SVGs
- No backend - all data is client-side
- Cart persists in localStorage
- Currency: Nigerian Naira (₦)

## 🔗 Original Website

This is a clone of: [https://www.zttw.store/](https://www.zttw.store/)

## 📞 Contact Information (From Original Site)

- **Instagram**: [@zttwshop](https://instagram.com/zttwshop)
- **WhatsApp**: +234 704 539 3104

## 📝 License

This is a clone for educational purposes. All rights to the original design and branding belong to ZTTW.

---

**Built with ❤️ as a pixel-perfect clone of ZTTW Store**
