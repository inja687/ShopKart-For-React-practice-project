import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';
import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Truck,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export const CartDrawer = () => {
  const navigate = useNavigate();

  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalAmount,
    totalOverallSavings,
    isFreeShipping,
    freeShippingRemaining,
  } = useShop();

  if (!isCartDrawerOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    navigate('/checkout');
  };

  const freeShippingProgress = Math.min(100, Math.round((subtotal / 499.0) * 100));

  return (
    <div className="drawer-backdrop" onClick={() => setIsCartDrawerOpen(false)}>
      <div className="drawer-panel" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-header" style={{ background: 'var(--fk-blue)', color: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingCart size={20} />
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff' }}>
              My Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            style={{ color: '#ffffff' }}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="drawer-body" style={{ padding: '16px', background: 'var(--bg-primary)' }}>
          {/* Free Shipping Goal Banner */}
          <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '700', marginBottom: '6px' }}>
              <Truck size={16} color="var(--fk-blue)" />
              {isFreeShipping ? (
                <span style={{ color: 'var(--fk-green)' }}>
                  🎉 You unlocked FREE Express Delivery on this order!
                </span>
              ) : (
                <span>
                  Add <strong>{formatINR(freeShippingRemaining)}</strong> more for <strong>FREE Delivery</strong>
                </span>
              )}
            </div>
            <div style={{ width: '100%', height: '6px', background: '#e0e0e0', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${freeShippingProgress}%`, background: 'var(--fk-green)', transition: 'width 0.3s ease' }} />
            </div>
          </div>

          {/* Cart Items */}
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 16px' }}>
              <ShoppingCart size={48} color="#878787" style={{ margin: '0 auto 12px' }} />
              <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Your cart is empty</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '6px 0 16px' }}>
                Add items from our catalog to get started.
              </p>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/');
                }}
                className="btn btn-fk-blue"
              >
                Shop Now
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.product.id}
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
                  src={item.product.images[0]}
                  alt={item.product.name}
                  style={{ width: '64px', height: '64px', objectFit: 'contain', cursor: 'pointer' }}
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate(`/products/${item.product.id}`);
                  }}
                />

                <div style={{ flex: 1 }}>
                  <div
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigate(`/products/${item.product.id}`);
                    }}
                    style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '2px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                  >
                    {item.product.name}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', margin: '4px 0' }}>
                    <strong style={{ fontSize: '14px' }}>{formatINR(item.product.price * item.quantity)}</strong>
                    {item.product.originalPrice && (
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                        {formatINR(item.product.originalPrice * item.quantity)}
                      </span>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        style={{ width: '22px', height: '22px', border: '1px solid #c2c2c2', borderRadius: '50%', fontSize: '12px', fontWeight: '700' }}
                      >
                        -
                      </button>
                      <span style={{ minWidth: '24px', textAlign: 'center', fontSize: '12px', fontWeight: '700' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        style={{ width: '22px', height: '22px', border: '1px solid #c2c2c2', borderRadius: '50%', fontSize: '12px', fontWeight: '700' }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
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
        {cart.length > 0 && (
          <div style={{ padding: '16px', background: 'var(--bg-card)', borderTop: '1px solid var(--border-subtle)', boxShadow: '0 -2px 10px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Total Amount</span>
              <strong style={{ fontSize: '16px', color: 'var(--text-primary)' }}>{formatINR(totalAmount)}</strong>
            </div>

            {totalOverallSavings > 0 && (
              <div style={{ fontSize: '12px', color: 'var(--fk-green)', fontWeight: '700', marginBottom: '12px' }}>
                You will save {formatINR(totalOverallSavings)} on this order
              </div>
            )}

            <button
              onClick={handleProceedToCheckout}
              className="btn btn-fk-orange"
              style={{ width: '100%', padding: '12px', fontSize: '15px', fontWeight: '800' }}
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
