function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>₹{item.price} each</p>
      </div>

      <div className="quantity-controls" aria-label={`Change quantity for ${item.name}`}>
        <button type="button" onClick={() => onDecrease(item.id)} aria-label="Decrease quantity">
          -
        </button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => onIncrease(item.id)} aria-label="Increase quantity">
          +
        </button>
      </div>

      <strong className="item-total">₹{item.price * item.quantity}</strong>

      <button type="button" className="remove-button" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </article>
  );
}

export default CartItem;
