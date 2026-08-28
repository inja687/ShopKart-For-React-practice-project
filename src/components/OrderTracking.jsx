import React from 'react';
import { useNavigate } from 'react-router-dom';

import {
  useShop,
  formatINR,
} from '../context/ShopContext';

import {
  Package,
  Truck,
  Calendar,
  RotateCcw,
} from 'lucide-react';

export const OrderTracking = () => {
  const navigate = useNavigate();

  const {
    orders,
    addToCart,
    addToast,
  } = useShop();

  // Re-order all items
  const handleReorder = order => {
    order.items.forEach(item => {
      addToCart(
        item.product,
        item.quantity
      );
    });

    addToast(
      `Re-added ${order.items.length} item(s) to cart`,
      'success'
    );

    navigate('/cart');
  };

  // No orders
  if (orders.length === 0) {
    return (
      <div className="site-container">
        <div className="fk-empty-state" style={{ margin: '40px 0' }}>
          <div className="fk-empty-state-icon">
            <Package size={40} />
          </div>
          <h2>No Orders Found</h2>
          <p>Looks like you haven't placed an order yet.</p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-fk-blue"
            style={{ padding: '12px 36px' }}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="site-container"
      style={{
        paddingTop: '16px',
        paddingBottom: '60px',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <h1
          style={{
            fontSize: '20px',
            fontWeight: '800',
          }}
        >
          My Orders ({orders.length})
        </h1>

        <button
          onClick={() => navigate('/')}
          className="btn btn-white"
        >
          Continue Shopping
        </button>
      </div>

      {/* Orders */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        {orders.map(order => (
          <div
            key={order.orderId}
            style={{
              background: 'var(--bg-card)',
              borderRadius: '2px',
              border:
                '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
              padding: '20px',
            }}
          >

            {/* Order Header */}
            <div
              style={{
                display: 'flex',
                justifyContent:
                  'space-between',
                alignItems: 'center',
                borderBottom:
                  '1px solid var(--border-subtle)',
                paddingBottom: '14px',
                marginBottom: '16px',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: '800',
                  }}
                >
                  Order #{order.orderId}
                </div>

                <div
                  style={{
                    fontSize: '12px',
                    color:
                      'var(--text-secondary)',
                    marginTop: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Calendar size={13} />

                  Placed on{' '}
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString(
                    'en-IN',
                    {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    }
                  )}
                </div>
              </div>

              {/* Total */}
              <div
                style={{
                  textAlign: 'right',
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    color:
                      'var(--text-secondary)',
                    textTransform:
                      'uppercase',
                  }}
                >
                  Total Amount
                </div>

                <strong
                  style={{
                    fontSize: '16px',
                    color:
                      'var(--text-primary)',
                  }}
                >
                  {formatINR(order.total)}
                </strong>
              </div>
            </div>

            {/* Delivery Status */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                background:
                  'var(--fk-green-bg)',
                borderRadius: '4px',
                marginBottom: '16px',
                fontSize: '13px',
                color: 'var(--fk-green)',
                fontWeight: '700',
              }}
            >
              <Truck size={16} />

              <span>
                {order.status ||
                  'Order Placed'}{' '}
                • Expected Delivery by{' '}
                {order.estimatedDelivery} to{' '}
                {order.customer?.city ||
                  'Bangalore'}
              </span>
            </div>

            {/* Items */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '12px',
                marginBottom: '16px',
              }}
            >
              {order.items?.map(item => (
                <div
                  key={item.product.id}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center',
                    padding: '10px',
                    background:
                      'var(--bg-tertiary)',
                    borderRadius: '4px',
                  }}
                >
                  {/* Product Image */}
                  <img
                    src={
                      item.product.images[0]
                    }
                    alt={item.product.name}
                    style={{
                      width: '48px',
                      height: '48px',
                      objectFit: 'contain',
                    }}
                  />

                  {/* Product Info */}
                  <div
                    style={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        whiteSpace:
                          'nowrap',
                        overflow: 'hidden',
                        textOverflow:
                          'ellipsis',
                      }}
                    >
                      {item.product.name}
                    </div>

                    <div
                      style={{
                        fontSize: '12px',
                        color:
                          'var(--text-secondary)',
                      }}
                    >
                      Qty: {item.quantity} •{' '}
                      {formatINR(
                        item.product.price
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reorder */}
            <div
              style={{
                display: 'flex',
                justifyContent:
                  'flex-end',
                borderTop:
                  '1px solid var(--border-subtle)',
                paddingTop: '14px',
              }}
            >
              <button
                onClick={() =>
                  handleReorder(order)
                }
                className="btn btn-fk-yellow"
                style={{
                  padding: '8px 20px',
                  fontSize: '13px',
                }}
              >
                <RotateCcw size={14} />
                Re-order All Items
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};