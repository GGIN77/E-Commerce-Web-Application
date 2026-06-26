import CartItem from "./CartItem";

function Cart({ cart, subtotal, onIncrease, onDecrease, onRemove, onCheckout }) {
  return (
    <section className="section cart-section" id="cart" aria-labelledby="cart-title">
      <div className="section-heading">
        <p className="eyebrow">Your selection</p>
        <h2 id="cart-title">Shopping Cart</h2>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="empty-text">Your cart is empty. Add a product to get started.</p>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))
          )}
        </div>

        <aside className="cart-summary" aria-label="Cart summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>₹{subtotal}</strong>
          </div>
          <button type="button" className="checkout-button" onClick={onCheckout}>
            Checkout
          </button>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
