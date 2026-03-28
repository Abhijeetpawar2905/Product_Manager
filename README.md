# Product Explorer

An e-commerce product browsing app built with React and Vite.

## Features
- Browse products from FakeStore API
- Search products with debounce
- Filter by category
- Pagination (8 products per page)
- Product detail page
- Global cart with Context API
- Add/remove items, update quantity
- Cart persisted in localStorage
- Checkout form with order success screen
- Custom hooks: useFetch, useDebounce, useProducts, useCartTotal

## How to Run

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Project Structure

```
src/
  context/     - CartContext (global cart state + useCart hook)
  hooks/       - Custom hooks (useFetch, useDebounce, useProducts, useCartTotal)
  components/  - Navbar, ProductCard
  pages/       - HomePage, ProductsPage, ProductDetailPage, CartPage, CheckoutPage
  App.jsx      - Routes setup
  main.jsx     - Entry point
```

## Tech Used
- React 18
- React Router v6
- Vite
- FakeStore API (https://fakestoreapi.com/products)
