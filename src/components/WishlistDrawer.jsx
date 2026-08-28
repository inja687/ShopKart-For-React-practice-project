import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';
import { X, Heart, Trash2, ShoppingCart } from 'lucide-react';

export const WishlistDrawer = () => {
  const navigate = useNavigate();

  const {
    isWishlistDrawerOpen,
    setIsWishlistDrawerOpen,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    moveAllWishlistToCart,
    clearWishlist,
  } = useShop();

  if (!isWishlistDrawerOpen) return null;

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="drawer-backdrop" onClick={() => setIsWishlistDrawerOpen(false)}>
      <div className="drawer-panel" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header" style={{ background: 'var(--fk-blue)', color: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Heart size={20} fill="#ffffff" color="#ffffff" />
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff' }}>
              My Wishlist ({wishlist.length})
            </h3>
          </div>
          <button
            onClick={() => setIsWishlistDrawerOpen(false)}
            style={{ color: '#ffffff' }}
            aria-label="Close wishlist"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="drawer-body" style={{ padding: '16px', background: 'var(--bg-primary)' }}>
          {wishlistProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 16px' }}>
              <Heart size={48} color="#878787" style={{ margin: '0 auto 12px' }} />
              <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Your wishlist is empty</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '6px 0 16px' }}>
                Tap the heart icon on any product to save items.
              </p>
              <button
                onClick={() => {
                  setIsWishlistDrawerOpen(false);
                  navigate('/');
                }}
                className="btn btn-fk-blue"
              >
                Explore Products
              </button>
            </div>
          ) : (
            wishlistProducts.map(product => (
              <div
                key={product.id}
                style={{
                  background: 'var(--bg-card)',
                  padding: '12px',
                  borderRadius: '4px',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  gap: '12px',
                }}
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  style={{ width: '64px', height: '64px', objectFit: 'contain', cursor: 'pointer' }}
                  onClick={() => {
                    setIsWishlistDrawerOpen(false);
                    navigate(`/products/${product.id}`);
                  }}
                />

                <div style={{ flex: 1 }}>
                  <div
                    onClick={() => {
                      setIsWishlistDrawerOpen(false);
                      navigate(`/products/${product.id}`);
                    }}
                    style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '2px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                  >
                    {product.name}
                  </div>

                  <div style={{ fontSize: '14px', fontWeight: '800', margin: '4px 0' }}>
                    {formatINR(product.price)}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        toggleWishlist(product);
                      }}
                      className="btn btn-fk-yellow"
                      style={{ padding: '4px 12px', fontSize: '12px' }}
                    >
                      <ShoppingCart size={13} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => toggleWishlist(product)}
                      style={{ color: '#878787', fontSize: '12px', fontWeight: '700' }}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlistProducts.length > 0 && (
          <div style={{ padding: '16px', background: 'var(--bg-card)', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              onClick={() => {
                moveAllWishlistToCart();
                setIsWishlistDrawerOpen(false);
              }}
              className="btn btn-fk-yellow"
              style={{ width: '100%', padding: '12px', fontSize: '14px', fontWeight: '700' }}
            >
              <ShoppingCart size={16} />
              ADD ALL TO CART
            </button>
            <button
              onClick={clearWishlist}
              style={{ color: '#ff6161', fontSize: '12px', fontWeight: '700', textAlign: 'center', padding: '6px' }}
            >
              Clear Wishlist
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
