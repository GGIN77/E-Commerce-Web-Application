# Basic E-Commerce Web Application

A simple, beginner-friendly e-commerce web application built using React with Vite for the frontend and Node.js with Express for the backend. Products, cart data, and orders are handled with simple in-memory arrays and React state.

## Features

- Dark themed responsive online store
- Product listing with images, price, category, and description
- Add to cart functionality
- Increase, decrease, and remove cart items
- Cart subtotal calculation
- Simple checkout that sends an order to the backend
- Success message after placing an order
- In-memory products and orders
- No database, authentication, payment gateway, Redux, Bootstrap, or Tailwind

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Node.js
- Express
- CORS

## Folder Structure

```text
E-Commerce-Web-Application/
|
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── App.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── routes/
│       ├── productRoutes.js
│       └── orderRoutes.js
│
└── README.md
```

## Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

## Running the Project

Start the backend server:

```bash
cd backend
npm start
```

Backend runs on:

```text
http://localhost:5000
```

Start the frontend development server:

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

The frontend fetches products from:

```text
http://localhost:5000/products
```

## API Endpoints

```text
GET  /products
GET  /products/:id
POST /orders
GET  /orders
```

## Notes

- This project stores products and orders in memory.
- Data will reset whenever the backend server restarts.
- Checkout is only a simple order submission and does not include online payment.
