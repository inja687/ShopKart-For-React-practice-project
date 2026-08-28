import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';
import { X, Star, ShoppingCart, Heart, ArrowRight, Check } from 'lucide-react';

export const QuickViewModal = () => {
  const navigate = useNavigate();

  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isSaved = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setQuickViewProduct(null);
  };

  const handleViewFullDetails = () => {
    setQuickViewProduct(null);
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="modal-backdrop" onClick={() => setQuickViewProduct(null)}>
      <div className="modal-content-card" onClick={e => e.stopPropagation()} style={{ padding: '24px', maxWidth: '780px' }}>
        <button
          onClick={() => setQuickViewProduct(null)}
          className="modal-close-btn"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px', alignItems: 'center' }}>
          {/* Product Image */}
          <div style={{ width: '100%', height: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-tertiary)', borderRadius: '4px', padding: '16px' }}>
            <img
              src={product.images[0]}
              alt={product.name}
              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            />
          </div>

          {/* Info */}
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>
              {product.brand}
            </div>

            <h2 style={{ fontSize: '16px', fontWeight: '700', lineHeight: '1.4', marginBottom: '8px' }}>
              {product.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <div className="fk-rating-badge">
                <span>{product.rating}</span>
                <Star size={10} fill="#ffffff" color="#ffffff" />
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                ({product.ratingCount.toLocaleString('en-IN')} ratings)
              </span>
              {product.isAssured && (
                <div className="fk-assured-pill">
                  <span>✦</span> Assured
                </div>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '12px' }}>
              <span style={{ fontSize: '22px', fontWeight: '800' }}>{formatINR(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                    {formatINR(product.originalPrice)}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--fk-green)', fontWeight: '700' }}>
                    {product.discountPercent}% off
                  </span>
                </>
              )}
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: '1.5' }}>
              {product.description}
            </p>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
              <button
                onClick={handleAddToCart}
                className="btn btn-fk-yellow"
                style={{ flex: 1, padding: '10px', fontSize: '14px' }}
                disabled={!product.inStock}
              >
                <ShoppingCart size={16} />
                ADD TO CART
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className="btn btn-white"
                style={{ width: '42px', padding: 0 }}
                title="Wishlist"
              >
                <Heart size={18} fill={isSaved ? '#ff4343' : 'none'} color={isSaved ? '#ff4343' : '#878787'} />
              </button>
            </div>

            <button
              onClick={handleViewFullDetails}
              style={{ color: 'var(--fk-blue)', fontWeight: '700', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>View Full Specifications &amp; Bank Offers</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
