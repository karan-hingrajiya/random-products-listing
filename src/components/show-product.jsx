export default function ShowProducts({ products, loadedImages, setLoadedImages }) {
  return (
    <div className="product-grid">
      {products.map((product, index) => {
        const discountedPrice = Math.max(
          0,
          product.price - (product.price * product.discountPercentage) / 100
        ).toFixed(2);

        const fullStars = Math.round(product.rating || 0);
        const stars = "★".repeat(fullStars).padEnd(5, "☆");

        return (
          <article
            key={product.id}
            className="product-card"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="product-image-wrap">
              {!loadedImages[product.id] ? <div className="image-skeleton" /> : null}
              <img
                src={product.thumbnail}
                alt={product.title}
                className={`product-image ${loadedImages[product.id] ? "is-loaded" : ""}`}
                onLoad={() =>
                  setLoadedImages((prev) => ({
                    ...prev,
                    [product.id]: true,
                  }))
                }
                onError={() =>
                  setLoadedImages((prev) => ({
                    ...prev,
                    [product.id]: true,
                  }))
                }
              />
              <span className="discount-badge">-{product.discountPercentage.toFixed(0)}%</span>
            </div>

            <div className="product-content">
              <div className="chip-row">
                <span className="meta-chip">{product.brand || "Unknown Brand"}</span>
                <span className="meta-chip">{product.category || "General"}</span>
              </div>

              <h2 className="product-title">{product.title}</h2>
              <p className="product-description">{product.description}</p>

              <div className="product-footer">
                <div className="price-block">
                  <p className="price">${discountedPrice}</p>
                  <p className="price-old">${product.price}</p>
                </div>
                <div className="stock-rating">
                  <span className="stock">In stock: {product.stock} items</span>
                  <span className="rating" title={`Rating ${product.rating} out of 5`}>
                    <span className="rating-stars">{stars}</span>
                    <span className="rating-value">({product.rating})</span>
                  </span>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
