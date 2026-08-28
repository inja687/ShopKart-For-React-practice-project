import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';

import {
  Star,
  Heart,
  Eye,
  ShoppingCart,
} from 'lucide-react';

export const ProductCard = ({
  product,
}) => {
  const navigate = useNavigate();

  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
    cart,
  } = useShop();

  const isSaved = isInWishlist(product.id);

  const inCartItem = cart.find(
    item => item.product.id === product.id
  );

  // Navigate to Product Details
  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  // Add to Cart
  const handleAddToCart = e => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  // Wishlist
  const handleWishlist = e => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  // Quick View
  const handleQuickView = e => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div className="fk-product-card">

      {/* Wishlist Heart */}
      <button
        onClick={handleWishlist}
        className={`fk-wish-btn ${
          isSaved ? 'active' : ''
        }`}
        title={
          isSaved
            ? 'Remove from Wishlist'
            : 'Add to Wishlist'
        }
        aria-label="Wishlist"
      >
        <Heart
          size={18}
          fill={
            isSaved
              ? '#ff4343'
              : 'none'
          }
          color={
            isSaved
              ? '#ff4343'
              : 'currentColor'
          }
        />
      </button>

      {/* Product Image */}
      <div
        className="fk-card-img-wrap"
        onClick={handleCardClick}
        style={{ cursor: 'pointer' }}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="fk-card-img"
          loading="lazy"
        />
      </div>

      {/* Brand & Category */}
      <div
        style={{
          fontSize: '11px',
          color: 'var(--text-secondary)',
          fontWeight: '700',
          textTransform: 'uppercase',
          marginBottom: '2px',
        }}
      >
        {product.brand}
      </div>

      {/* Title */}
      <h3
        className="fk-card-title"
        onClick={handleCardClick}
        title={product.name}
        style={{ cursor: 'pointer' }}
      >
        {product.name}
      </h3>

      {/* Rating & Assured Badge */}
      <div className="fk-card-rating-row">

        <div className="fk-rating-badge">
          <span>{product.rating}</span>

          <Star
            size={10}
            fill="#ffffff"
            color="#ffffff"
          />
        </div>

        <span className="fk-card-rating-count">
          (
          {product.ratingCount.toLocaleString(
            'en-IN'
          )}
          )
        </span>

        {product.isAssured && (
          <div
            className="fk-assured-pill"
            style={{
              marginLeft: 'auto',
            }}
          >
            <span>✦</span> Assured
          </div>
        )}
      </div>

      {/* Price */}
      <div className="fk-price-row">

        <span className="fk-price-main">
          {formatINR(product.price)}
        </span>

        {product.originalPrice && (
          <>
            <span className="fk-price-strike">
              {formatINR(
                product.originalPrice
              )}
            </span>

            <span className="fk-price-off">
              {product.discountPercent}% off
            </span>
          </>
        )}

      </div>

      {/* Delivery */}
      <div className="fk-free-delivery-tag">
        <strong>Free delivery</strong>{' '}
        by Tomorrow, 9 PM
      </div>

      {/* Actions */}
      <div className="fk-card-actions">

        {/* Quick View */}
        <button
          onClick={handleQuickView}
          className="btn btn-white"
          style={{
            flex: '0 0 36px',
            padding: '6px',
          }}
          title="Quick View"
          aria-label="Quick View"
        >
          <Eye size={16} />
        </button>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="btn btn-fk-yellow"
          style={{
            flex: 1,
            padding: '7px 10px',
            fontSize: '13px',
          }}
          disabled={!product.inStock}
        >
          <ShoppingCart size={15} />

          <span>
            {inCartItem
              ? `In Cart (${inCartItem.quantity})`
              : 'Add to Cart'}
          </span>
        </button>

      </div>
    </div>
  );
};