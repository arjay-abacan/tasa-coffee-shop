# Tasa Coffee Supply

A React + TypeScript e-commerce frontend built for Mini Project 2 (AIM-FSDAI).

Built by Arjay Abacan. Live demo: <https://tasa-coffee-shop-sand.vercel.app>

## Product

Tasa Coffee Supply is an online store for Philippine specialty coffee: single-origin beans from Sagada to Mt. Apo, plus the brewers and accessories to brew them at home. "Tasa" is the Filipino word for cup.

All products, stock levels and reviews are sample data in `src/data/products.ts`. There is no backend and no real orders are taken.

## Tech Stack

- React 19 + TypeScript 6 (strict mode), built with Vite 8
- Zustand 5 (cart state, saved to `localStorage`)
- shadcn/ui on Tailwind CSS 4
- React Router 7 (`react-router-dom`)
- ESLint

## Pages

| Route                  | Page            | What it shows                                                                                                                                                 |
| ---------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                    | Product Listing | All 13 products as cards, with a category filter, a search box and a sort menu. Each card has an **Add to cart** button and a link to the product.            |
| `/products/:productId` | Product Detail  | One product: price, rating, description, specifications and stock. You choose a grind (coffee beans only) and a quantity, then add it to the cart.            |
| `/cart`                | Cart            | Every line in the cart with a quantity stepper and a **Remove** button, plus the order summary: subtotal, shipping, total and progress towards free shipping. |
| `*`                    | Page not found  | Any other address shows a "Page not found" message with a link back to the shop. An unknown product ID, such as `/products/nope`, shows "Product not found".  |

The header is on every page. Its cart button shows the number of items in the cart and updates as soon as the cart changes.

## How it is built

### Typed interfaces

Every data shape has an interface or a type in `src/types/`. The code does not use `any`: the ESLint rule `@typescript-eslint/no-explicit-any` is set to `error`, and TypeScript runs in `strict` mode.

| Type                                    | File               | What it describes                                                                               |
| --------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------- |
| `Product`                               | `types/product.ts` | A `CoffeeBeanProduct` or a `GearProduct`. Checking `category` tells TypeScript which one it is. |
| `CoffeeProfile`, `ProductSpec`          | `types/product.ts` | The origin and roast details of a coffee, and one row of the specifications table.              |
| `ProductFilters`                        | `types/product.ts` | The search text, category and sort order of the listing page.                                   |
| `CartItem`                              | `types/cart.ts`    | What the store keeps for one cart line: product ID, grind and quantity.                         |
| `CartLine`, `CartSummary`               | `types/cart.ts`    | A cart item joined with its product, and the totals of the order summary.                       |
| `CartState`, `CartActions`, `CartStore` | `types/cart.ts`    | The data and the actions of the Zustand store.                                                  |

### Zustand cart state

The cart is one Zustand store in `src/store/cartStore.ts`. No component keeps cart data in its own state, so the header badge, the product pages and the cart page always show the same cart.

| Action                             | What it does                                                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `addItem(product, options)`        | Adds a product, or raises the quantity if that line is already in the cart. It never adds more than the stock. |
| `updateQuantity(lineId, quantity)` | Sets the quantity of one line, up to the stock. A quantity below 1 removes the line.                           |
| `removeItem(lineId)`               | Removes one line.                                                                                              |
| `clearCart()`                      | Empties the cart.                                                                                              |

- The store keeps only product IDs and quantities. Prices and totals are calculated from the product data when the page renders, so they cannot go out of date.
- The `persist` middleware saves the cart to `localStorage`, so it is still there after a page reload.
- Each grind of the same coffee is its own cart line.

### shadcn/ui components

The interface is built from shadcn/ui components in `src/components/ui/`: Button, Card, Badge, Input, Label, Select, Toggle Group, Breadcrumb, Separator, Progress, Dialog, Alert Dialog, Empty and Sonner (toasts).

| Where           | Components                                                                                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| Header          | Button, Badge                                                                                                       |
| Product Listing | Card, Badge, Button, Toggle Group (category), Input (search), Select (sort), Empty (no results)                     |
| Product Detail  | Breadcrumb, Badge, Card, Select (grind), Label, Button, Separator                                                   |
| Cart            | Card, Button, Progress (free shipping), Separator, Alert Dialog (clear cart), Dialog (checkout), Empty (empty cart) |
| Every page      | Sonner toast after "Add to cart"                                                                                    |

### Responsive design

The layout is built for phones first, and Tailwind's `sm:`, `md:` and `lg:` prefixes add the wider layouts.

- **Product Listing:** one column of cards on phones, up to four on desktop.
- **Product Detail:** the image sits above the details on phones and beside them on desktop.
- **Cart:** the order summary sits under the cart lines on phones and beside them on desktop.

## Setup

You need [Node.js](https://nodejs.org) 22.22 or newer. The project was built and tested with Node.js 24.

Run these commands:

```bash
git clone https://github.com/arjay-abacan/tasa-coffee-shop.git
cd tasa-coffee-shop
npm install
npm run dev
```

Then open <http://localhost:5173>. No API key or `.env` file is needed.

| Command             | What it does                                                     |
| ------------------- | ---------------------------------------------------------------- |
| `npm run dev`       | Starts the app with live reload.                                 |
| `npm run build`     | Checks the types and builds the production version into `dist/`. |
| `npm run preview`   | Serves the production build to test it.                          |
| `npm run lint`      | Checks the code with ESLint.                                     |
| `npm run typecheck` | Checks the types only.                                           |

## Screenshots

### Product Listing (`/`)

![Product listing page with the category filter, search and sort](docs/screenshots/product-listing.png)

### Product Detail (`/products/:productId`)

![Product detail page for Sagada Highlands with grind and quantity](docs/screenshots/product-detail.png)

### Cart (`/cart`)

![Cart page with three lines and the order summary](docs/screenshots/cart.png)

### Mobile

| Product Listing                                                                                      | Product Detail                                                                                     | Cart                                                                           |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| <img src="docs/screenshots/mobile-product-listing.png" alt="Product listing on a phone" width="250"> | <img src="docs/screenshots/mobile-product-detail.png" alt="Product detail on a phone" width="250"> | <img src="docs/screenshots/mobile-cart.png" alt="Cart on a phone" width="250"> |

## Live Demo

The app is deployed on Vercel: <https://tasa-coffee-shop-sand.vercel.app>
