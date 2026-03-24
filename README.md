# Lil' Italiano — Domino's Pizza Clone

A fully functional pizza ordering web app built with React + Vite, styled with Tailwind CSS. Includes a complete ordering flow from menu browsing to checkout, a custom pizza builder, order tracking, user auth, and 3D CSS animations.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router v6 |
| Icons | react-icons (Feather set) |
| Font | Inter (Google Fonts) |
| State | React Context API (no Redux) |

No external UI library. All animations are pure CSS + vanilla JS (no Framer Motion, GSAP, etc.).

---

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/Devmistry7/Lil-Italiano.git
cd Lil-Italiano

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

**Node.js 18+** required.

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky dark nav, cart button, user menu
│   ├── Footer.jsx          # 4-column footer with links
│   ├── CartSidebar.jsx     # Slide-in cart drawer
│   ├── MenuItemCard.jsx    # Product card with 3D mouse-tilt effect
│   ├── DealCard.jsx        # Deal card with 3D mouse-tilt effect
│   ├── OrderTracker.jsx    # Live order progress steps
│   └── Pizza3D.jsx         # Pure CSS 3D spinning pizza (hero section)
│
├── pages/
│   ├── Home.jsx            # Landing page (hero, deals, menu, CTA)
│   ├── Menu.jsx            # Full menu with category filter + search
│   ├── PizzaBuilder.jsx    # Step-by-step custom pizza builder
│   ├── Cart.jsx            # Cart page with quantity controls
│   ├── Checkout.jsx        # Address + payment form
│   ├── OrderTracking.jsx   # Animated order status tracker
│   ├── Login.jsx           # Sign-in form
│   ├── Signup.jsx          # Registration form
│   └── Profile.jsx         # Account page with order history
│
├── context/
│   ├── CartContext.jsx     # Cart state: items, totals, coupon codes
│   └── AuthContext.jsx     # Auth state: login, signup, logout (localStorage)
│
├── data/
│   ├── menuData.js         # All menu items + categories (static)
│   └── dealsData.js        # Deal/coupon data (static)
│
├── App.jsx                 # Router + layout wrapper
├── main.jsx                # React entry point
└── index.css               # Tailwind + custom design system
```

---

## Pages & Features

### Home (`/`)
- Full-screen hero with background image and 3D spinning CSS pizza
- Animated deals carousel (horizontal scroll with prev/next buttons)
- Category quick-links grid
- Popular items section
- "How It Works" steps
- Store locator banner

### Menu (`/menu`)
- Filter by category (pizza, chicken, pasta, sandwiches, desserts, drinks)
- Search by item name
- Add to cart directly from cards
- "Customize" button links to Pizza Builder for customizable items

### Pizza Builder (`/pizza-builder`)
- Step-by-step wizard: Size → Crust → Sauce → Cheese → Toppings
- Live price preview as you select
- Add finished pizza to cart

### Cart (`/cart`)
- Full cart page with quantity increment/decrement
- Remove items
- Coupon code field (apply deals from the homepage)
- Order summary with subtotal, delivery fee, discount, total

### Checkout (`/checkout`)
- Delivery address form
- Payment method selection (card / cash)
- Order confirmation redirects to order tracking

### Order Tracking (`/order-tracking`)
- Animated step tracker: Confirmed → Preparing → Baking → Out for Delivery → Delivered
- Estimated time display

### Auth (`/login`, `/signup`)
- Form-based auth stored in `localStorage` via `AuthContext`
- No backend — purely client-side demo

### Profile (`/profile`)
- Account details
- Saved addresses
- Order history (from localStorage)

---

## State Management

### CartContext
```js
const {
  items,          // array of cart items
  totalItems,     // count badge in navbar
  totalPrice,     // subtotal before discount
  discount,       // coupon discount amount
  addItem(item),
  removeItem(cartId),
  updateQuantity(cartId, qty),
  applyCoupon(code),
  clearCart(),
  toggleCart(),   // open/close sidebar
} = useCart()
```

### AuthContext
```js
const {
  isAuthenticated,
  user,           // { name, email }
  login(email, password),
  signup(name, email, password),
  logout(),
} = useAuth()
```

---

## Design System (`src/index.css` + `tailwind.config.js`)

### Brand Colors
| Token | Hex | Usage |
|---|---|---|
| `dominos-red` | `#E31837` | Primary CTAs, badges, accents |
| `dominos-blue` | `#006BA6` | Secondary CTAs, links |
| `dominos-dark` | `#1A1A1A` | Navbar, hero, dark sections |
| `dominos-gray` | `#F5F5F5` | Light section backgrounds |

### Component Classes
| Class | Description |
|---|---|
| `.btn-primary` | Red rounded-full button with scale hover |
| `.btn-secondary` | Blue rounded-full button |
| `.btn-outline` | Red border outline button |
| `.card` | White rounded-2xl card with shadow + transform/box-shadow transition |
| `.section-title` | `text-3xl font-black` heading |
| `.section-subtitle` | Gray subheading |

---

## 3D Animations

All animations are zero-dependency (pure CSS + vanilla JS).

### Pizza3D Component (`src/components/Pizza3D.jsx`)
- Rendered in the hero on `lg+` screens
- CSS layers stacked with `translateZ`: crust → sauce → cheese → slice lines → pepperoni → olives
- `rotateX(28deg) rotateY(0→360deg)` spin (9s loop)
- Outer wrapper bounces with `translateY(0 → -18px)` (4.5s ease-in-out)
- 6 orbiting ingredient emojis in tilted 3D ellipses
- 7 steam particles floating upward
- Pulsing ambient red glow

### Mouse-Tracking 3D Tilt (MenuItemCard + DealCard)
Mouse position mapped to `rotateX` / `rotateY` on hover:
```js
// onMouseMove
const rx = ((y - centerY) / centerY) * -8   // -8° to +8°
const ry = ((x - centerX) / centerX) *  8
el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px) scale(1.02)`
// onMouseEnter: transition = 'transform 0.1s ease'  (snappy tracking)
// onMouseLeave: transition = 'transform 0.5s ease'  (smooth spring-back)
```

---

## Coupon Codes

| Code | Discount |
|---|---|
| `SAVE5` | $5 off |
| `TUESDAY` | 30% off |
| `FEAST` | $10 off |
| `NEWUSER` | 20% off |

Apply at checkout or click "Claim Deal" on the homepage.

---

## Key Decisions & Notes

- **No backend** — all data is static JS arrays in `src/data/`. Auth + orders persist to `localStorage`.
- **No external animation library** — all 3D effects are CSS transforms + JS event handlers.
- **Images** — all product images are from Unsplash (free, no attribution required for demo use).
- **Responsive** — fully mobile-first. All layouts use Tailwind responsive prefixes (`sm:`, `lg:`).
- **React Router** — client-side routing only. Refresh on a sub-route will 404 on a static host unless you configure redirect rules.

---

## Scripts

```bash
npm run dev      # Start dev server (hot reload)
npm run build    # Production build → dist/
npm run preview  # Serve the dist/ folder locally
```

---

## Contributing / Team Notes

1. All menu/deal content lives in `src/data/` — edit there to add/remove items.
2. To add a new page: create `src/pages/NewPage.jsx` and add a `<Route>` in `src/App.jsx`.
3. Tailwind custom tokens are in `tailwind.config.js` under `theme.extend.colors`.
4. The cart sidebar is controlled by `toggleCart()` from `CartContext` — don't add a second cart state.
5. `Pizza3D.jsx` injects a `<style>` tag with `p3d*`-prefixed keyframes to avoid CSS conflicts.
