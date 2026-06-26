function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />

      <div className="product-content">
        <p className="category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="description">{product.description}</p>

        <div className="product-footer">
          <strong>₹{product.price}</strong>
          <button type="button" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
