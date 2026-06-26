import ProductCard from "./ProductCard";

function ProductList({ products, loading, onAddToCart }) {
  return (
    <section className="section products-section" aria-labelledby="products-title">
      <div className="section-heading">
        <p className="eyebrow">Featured products</p>
        <h2 id="products-title">Shop Products</h2>
      </div>

      {loading ? (
        <p className="empty-text">Loading products...</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
