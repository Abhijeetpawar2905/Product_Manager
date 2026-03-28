<img width="1918" height="406" alt="Screenshot 2026-03-29 004259" src="https://github.com/user-attachments/assets/c80da3b3-9365-48ca-a40c-6ee67e1fb591" />
<img width="1915" height="853" alt="Screenshot 2026-03-29 004145" src="https://github.com/user-attachments/assets/f5586521-d718-47f2-85ad-74744f327834" />
<img width="1918" height="868" alt="Screenshot 2026-03-29 004108" src="https://github.com/user-attachments/assets/ba47bd7f-f06e-4115-8891-8a8d26b4bd0f" />
<img width="1893" height="857" alt="Screenshot 2026-03-29 004015" src="https://github.com/user-attachments/assets/c473e3bb-c1e5-4f1f-b600-242895891b89" />
<img width="1898" height="872" alt="Screenshot 2026-03-29 003911" src="https://github.com/user-attachments/assets/e85baa18-8153-47ce-91c9-cfa03563cbc1" />
<img width="1918" height="861" alt="Screenshot 2026-03-29 003805" src="https://github.com/user-attachments/assets/cbd0b40b-7fcb-47e0-b734-ba6d2cd98f81" />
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
