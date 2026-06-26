import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

const API_URL = "http://localhost:5000";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch(() => setMessage("Unable to load products. Please start the backend server."))
      .finally(() => setLoading(false));
  }, []);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  const addToCart = (product) => {
    setMessage("");
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (productId) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          items: cart,
          subtotal
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to place order.");
        return;
      }

      setMessage("Order Placed Successfully!");
      setCart([]);
    } catch (error) {
      setMessage("Unable to place order. Please check the backend server.");
    }
  };

  return (
    <div className="app">
      <Header cartCount={cartCount} />

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">Simple online shopping</p>
            <h1 id="hero-title">Basic E-Commerce Store</h1>
            <p>
              Browse products, add items to your cart, and place a simple order without
              payment or login.
            </p>
          </div>
        </section>

        {message && <p className="status-message">{message}</p>}

        <ProductList products={products} loading={loading} onAddToCart={addToCart} />

        <Cart
          cart={cart}
          subtotal={subtotal}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onCheckout={placeOrder}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
