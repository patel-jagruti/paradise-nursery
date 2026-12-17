# Paradise Nursery — Online Plant Shop

**Paradise Nursery** is a dynamic React + Redux Toolkit shopping cart web application for an online houseplant shop. Users can explore the landing page, learn about the company, browse curated houseplants grouped by category, add plants to their shopping cart, and manage cart quantities and totals in real time.

## Features

- **Landing Page (`src/App.jsx`, `src/App.css`, `src/AboutUs.jsx`)**:
  - Full-screen botanical greenhouse background image with company branding (*Paradise Nursery — Where Green Meets Serenity*), an *About Us* overview, and a **Get Started** button that opens the plant catalog.
- **Product Listing Page (`src/ProductList.jsx`)**:
  - Displays 18 unique houseplants grouped into 3 categories (*Air Purifying Plants*, *Aromatic Fragrant Plants*, and *Low Maintenance & Succulents*), with 6 plants per category.
  - Each plant card displays a thumbnail, name, price, description, and an **Add to Cart** button that adds the item to Redux state, disables once added, and updates the cart badge count.
  - Includes a sticky navigation bar with **Home**, **Plants**, and **Cart** links plus a dynamic cart item counter visible across both the Product Listing and Cart pages.
- **Shopping Cart Page (`src/CartItem.jsx`, `src/CartSlice.jsx`)**:
  - Displays the total cart amount, total plant count, and per-item subtotal.
  - Shows each plant's thumbnail, name, and unit price, along with **+** / **-** quantity controls and a **Delete** button.
  - Includes a **Continue Shopping** button to return to the plant catalog and a **Checkout** button displaying a *Coming Soon* message.

## Tech Stack

- **React 19**
- **Redux Toolkit & React Redux**
- **Vite**
- **CSS3**

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
