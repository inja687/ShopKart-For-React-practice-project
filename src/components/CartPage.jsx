import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  useShop,
  formatINR,
} from '../context/ShopContext';

import {
  ShoppingCart,
  Minus,
  ShieldCheck,
  MapPin,
  Plus,
} from 'lucide-react';

export const CartPage = () => {
  const navigate = useNavigate();

  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalOriginalPrice,
    productSavings,
    discountAmount,
    shippingCost,
    totalAmount,
    totalOverallSavings,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useShop();

  const [couponCode, setCouponCode] = useState('');

  // Apply Coupon
  const handleApplyCoupon = e => {
    e.preventDefault();

    if (!couponCode.trim()) return;

    if (applyCoupon(couponCode)) {
      setCouponCode('');
    }
  };

  // Empty Cart
  if (cart.length === 0) {
    return (
      <div className="site-container">
        <div className="fk-empty-state" style={{ margin: '40px 0' }}>
          <div className="fk-empty-state-icon">
            <ShoppingCart size={40} />
          </div>
          <h2>Your Cart is empty!</h2>
          <p>Explore our top categories and add items to your cart.</p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-fk-blue"
            style={{ padding: '12px 36px' }}
          >
            Shop Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="site-container"
      style={{
        paddingTop: '14px',
        paddingBottom: '50px',
      }}
    >
      <div className="fk-cart-layout">

        {/* =========================
            LEFT COLUMN
        ========================== */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >

          {/* Deliver To Address */}
          <div
            style={{
              background: 'var(--bg-card)',
              padding: '14px 20px',
              borderRadius: '2px',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
              }}
            >
              <MapPin
                size={16}
                color="var(--fk-blue)"
              />

              <span>
                Deliver to:{' '}
                <strong>
                  Alex Vance, 560001
                </strong>{' '}
                - Bangalore, Karnataka
              </span>
            </div>

            <button
              onClick={() =>
                navigate('/checkout')
              }
              style={{
                color: 'var(--fk-blue)',
                fontWeight: '700',
                fontSize: '13px',
              }}
            >
              Change
            </button>
          </div>

          {/* Cart Items */}
          <div
            style={{
              background: 'var(--bg-card)',
              borderRadius: '2px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {cart.map(item => (
              <div
                key={item.product.id}
                style={{
                  padding: '20px',
                  borderBottom:
                    '1px solid var(--border-subtle)',
                  display: 'flex',
                  gap: '20px',
                }}
              >

                {/* Image + Quantity */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                  }}
                >
                  <img
                    src={
                      item.product.images[0]
                    }
                    alt={item.product.name}
                    style={{
                      width: '100px',
                      height: '100px',
                      objectFit: 'contain',
                      cursor: 'pointer',
                    }}
                    onClick={() =>
                      navigate(
                        `/products/${item.product.id}`
                      )
                    }
                  />

                  {/* Quantity Stepper */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.quantity - 1
                        )
                      }
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border:
                          '1px solid #c2c2c2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent:
                          'center',
                        fontWeight: '700',
                      }}
                    >
                      <Minus size={14} />
                    </button>

                    <span
                      style={{
                        minWidth: '32px',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '14px',
                      }}
                    >
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.quantity + 1
                        )
                      }
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border:
                          '1px solid #c2c2c2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent:
                          'center',
                        fontWeight: '700',
                      }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div
                  style={{
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent:
                        'space-between',
                      alignItems:
                        'flex-start',
                    }}
                  >
                    <div>
                      <h3
                        onClick={() =>
                          navigate(
                            `/products/${item.product.id}`
                          )
                        }
                        style={{
                          fontSize: '15px',
                          fontWeight: '600',
                          color:
                            'var(--text-primary)',
                          marginBottom: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        {item.product.name}
                      </h3>

                      <div
                        style={{
                          fontSize: '12px',
                          color:
                            'var(--text-secondary)',
                          marginBottom: '8px',
                        }}
                      >
                        Seller: ShopKart Retail •
                        7 Days Replacement Policy
                      </div>
                    </div>

                    <div
                      style={{
                        fontSize: '12px',
                        color:
                          'var(--text-secondary)',
                      }}
                    >
                      Delivery by{' '}
                      <strong>
                        Tomorrow, 9 PM
                      </strong>{' '}
                      |{' '}
                      <span
                        style={{
                          color:
                            'var(--fk-green)',
                          fontWeight: '700',
                        }}
                      >
                        Free ₹70
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems:
                        'baseline',
                      gap: '10px',
                      margin: '10px 0',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '18px',
                        fontWeight: '800',
                      }}
                    >
                      {formatINR(
                        item.product.price *
                          item.quantity
                      )}
                    </span>

                    {item.product
                      .originalPrice && (
                      <>
                        <span
                          style={{
                            fontSize: '13px',
                            color:
                              'var(--text-muted)',
                            textDecoration:
                              'line-through',
                          }}
                        >
                          {formatINR(
                            item.product
                              .originalPrice *
                              item.quantity
                          )}
                        </span>

                        <span
                          style={{
                            fontSize: '13px',
                            color:
                              'var(--fk-green)',
                            fontWeight: '700',
                          }}
                        >
                          {
                            item.product
                              .discountPercent
                          }
                          % Off
                        </span>
                      </>
                    )}
                  </div>

                  {/* Remove */}
                  <div
                    style={{
                      display: 'flex',
                      gap: '20px',
                      marginTop: '16px',
                    }}
                  >
                    <button
                      onClick={() =>
                        removeFromCart(
                          item.product.id
                        )
                      }
                      style={{
                        fontSize: '14px',
                        fontWeight: '700',
                        color:
                          'var(--text-primary)',
                        textTransform:
                          'uppercase',
                      }}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Place Order */}
            <div
              style={{
                padding: '16px 24px',
                display: 'flex',
                justifyContent:
                  'flex-end',
                background:
                  'var(--bg-card)',
                boxShadow:
                  '0 -2px 10px 0 rgba(0,0,0,.1)',
              }}
            >
              <button
                onClick={() =>
                  navigate('/checkout')
                }
                className="btn btn-fk-orange"
                style={{
                  padding: '14px 40px',
                  fontSize: '16px',
                  fontWeight: '800',
                }}
              >
                PLACE ORDER
              </button>
            </div>
          </div>
        </div>

        {/* =========================
            RIGHT COLUMN
        ========================== */}
        <div>

          {/* Price Details */}
          <div className="fk-price-details-card">

            <div className="fk-price-details-head">
              PRICE DETAILS
            </div>

            <div className="fk-price-details-body">

              {/* Original Price */}
              <div className="fk-price-line">
                <span>
                  Price (
                  {cart.reduce(
                    (sum, item) =>
                      sum + item.quantity,
                    0
                  )}{' '}
                  items)
                </span>

                <span>
                  {formatINR(
                    totalOriginalPrice
                  )}
                </span>
              </div>

              {/* Product Savings */}
              {productSavings > 0 && (
                <div
                  className="fk-price-line"
                  style={{
                    color:
                      'var(--fk-green)',
                    fontWeight: '600',
                  }}
                >
                  <span>Discount</span>

                  <span>
                    -{' '}
                    {formatINR(
                      productSavings
                    )}
                  </span>
                </div>
              )}

              {/* Coupon Discount */}
              {discountAmount > 0 && (
                <div
                  className="fk-price-line"
                  style={{
                    color:
                      'var(--fk-green)',
                    fontWeight: '600',
                  }}
                >
                  <span>
                    Coupons For You (
                    {appliedCoupon?.code}
                    )
                  </span>

                  <span>
                    -{' '}
                    {formatINR(
                      discountAmount
                    )}
                  </span>
                </div>
              )}

              {/* Delivery */}
              <div className="fk-price-line">
                <span>
                  Delivery Charges
                </span>

                <span>
                  {shippingCost === 0 ? (
                    <span
                      style={{
                        color:
                          'var(--fk-green)',
                        fontWeight: '700',
                      }}
                    >
                      <span
                        style={{
                          textDecoration:
                            'line-through',
                          color: '#878787',
                          marginRight: '4px',
                        }}
                      >
                        ₹70
                      </span>

                      FREE
                    </span>
                  ) : (
                    formatINR(
                      shippingCost
                    )
                  )}
                </span>
              </div>

              {/* Total */}
              <div className="fk-price-line total">
                <span>
                  Total Amount
                </span>

                <span>
                  {formatINR(totalAmount)}
                </span>
              </div>

            </div>

            {/* Savings */}
            {totalOverallSavings > 0 && (
              <div
                className="fk-savings-strip"
                style={{
                  borderTop:
                    '1px solid var(--border-subtle)',
                }}
              >
                You will save{' '}
                {formatINR(
                  totalOverallSavings
                )}{' '}
                on this order
              </div>
            )}
          </div>

          {/* Coupon */}
          <div
            style={{
              background:
                'var(--bg-card)',
              padding: '16px 20px',
              borderRadius: '2px',
              marginTop: '10px',
              boxShadow:
                'var(--shadow-sm)',
            }}
          >
            <div
              style={{
                fontSize: '13px',
                fontWeight: '700',
                marginBottom: '8px',
              }}
            >
              Have a Promo Coupon?
            </div>

            {appliedCoupon ? (
              <div
                style={{
                  display: 'flex',
                  justifyContent:
                    'space-between',
                  alignItems: 'center',
                  background:
                    'var(--fk-green-bg)',
                  padding: '8px 12px',
                  borderRadius: '4px',
                }}
              >
                <span
                  style={{
                    color:
                      'var(--fk-green)',
                    fontWeight: '700',
                    fontSize: '12px',
                  }}
                >
                  ✓{' '}
                  {appliedCoupon.code}{' '}
                  applied (
                  {formatINR(
                    discountAmount
                  )}{' '}
                  off)
                </span>

                <button
                  onClick={removeCoupon}
                  style={{
                    color: '#ff6161',
                    fontSize: '12px',
                    fontWeight: '700',
                  }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleApplyCoupon}
                style={{
                  display: 'flex',
                  gap: '8px',
                }}
              >
                <input
                  type="text"
                  placeholder="Enter code (SAVE20, WELCOME500)"
                  value={couponCode}
                  onChange={e =>
                    setCouponCode(
                      e.target.value
                    )
                  }
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    border:
                      '1px solid var(--border-divider)',
                    borderRadius: '2px',
                    textTransform:
                      'uppercase',
                    fontSize: '13px',
                  }}
                />

                <button
                  type="submit"
                  className="btn btn-fk-blue"
                  style={{
                    padding: '8px 16px',
                    fontSize: '13px',
                  }}
                >
                  APPLY
                </button>
              </form>
            )}
          </div>

          {/* Security */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              margin: '16px 0',
              padding: '0 8px',
              color: '#878787',
              fontSize: '12px',
            }}
          >
            <ShieldCheck
              size={28}
              color="#878787"
            />

            <span>
              Safe and Secure Payments. Easy
              returns. 100% Authentic products.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};