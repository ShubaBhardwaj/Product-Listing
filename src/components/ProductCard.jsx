import React from 'react';

const ProductCard = ({ product }) => {
  const {
    title,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    category,
    thumbnail
  } = product;

  // Calculate original price based on discount
  const originalPrice = discountPercentage 
    ? (price / (1 - discountPercentage / 100)).toFixed(2) 
    : price;

  return (
    <div className="product-card">
      <div className="product-image-container">
        {discountPercentage > 0 && (
          <div className="discount-badge">-{Math.round(discountPercentage)}%</div>
        )}
        <div className={`stock-badge ${stock < 10 ? 'low-stock' : ''}`}>
          {stock < 10 ? `Only ${stock} left!` : 'In Stock'}
        </div>
        <img src={thumbnail} alt={title} className="product-image" loading="lazy" />
      </div>
      
      <div className="product-content">
        <div className="product-meta">
          <span className="product-brand">{brand}</span>
          <div className="product-rating">
            <svg className="star-icon" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {rating}
          </div>
        </div>
        
        <h3 className="product-title">{title}</h3>
        <p className="product-description">{description}</p>
        
        <span className="category-tag">{category}</span>

        <div className="product-footer">
          <div className="price-container">
            {discountPercentage > 0 && (
              <span className="original-price">${originalPrice}</span>
            )}
            <span className="current-price">${price}</span>
          </div>
          <button className="add-button" aria-label={`Add ${title} to cart`}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
