import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';

import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Printer,
  ShoppingBag,
} from 'lucide-react';

export const OrderConfirmation = () => {
  const navigate = useNavigate();

  const {
    currentOrder,
    orders,
  } = useShop();

  // Get current order
  const order = currentOrder || orders[0];

  // If no order exists
  if (!order) {
    return (
      <div className="site-container">
        <div className="fk-empty-state" style={{ margin: '40px 0' }}>
          <div className="fk-empty-state-icon">
            <Package size={40} />
          </div>
          <h2>No recent order found</h2>
          <p>You haven't placed any orders recently.</p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-fk-blue"
            style={{ padding: '12px 36px' }}
          >
            Back to Store
          </button>
        </div>
      </div>
    );
  }

  // Print receipt
  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="site-container"
      style={{
        paddingTop: '20px',
        paddingBottom: '60px',
      }}
    >
      <div
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          background: 'var(--bg-card)',
          padding: '32px',
          borderRadius: '4px',
          boxShadow: 'var(--shadow-md)',
          textAlign: 'center',
        }}
      >

        {/* Success Icon */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--fk-green-bg)',
            color: 'var(--fk-green)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}
        >
          <CheckCircle2 size={36} />
        </div>

        {/* Order Confirmed Badge */}
        <span
          style={{
            display: 'inline-block',
            background: 'var(--fk-green-bg)',
            color: 'var(--fk-green)',
            padding: '3px 12px',
            borderRadius: '2px',
            fontWeight: '800',
            fontSize: '12px',
            marginBottom: '12px',
          }}
        >
          Order Confirmed 🎉
        </span>

        {/* Heading */}
        <h1
          style={{
            fontSize: '24px',
            fontWeight: '800',
            marginBottom: '6px',
          }}
        >
          Thank you for your order!
        </h1>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '14px',
            marginBottom: '24px',
          }}
        >
          Your order{' '}
          <strong>#{order.orderId}</strong>{' '}
          has been confirmed. A confirmation SMS
          and email has been sent.
        </p>

        {/* =========================
            ORDER TRACKING TIMELINE
        ========================== */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            position: 'relative',
            margin: '30px 0',
            borderBottom:
              '1px solid var(--border-subtle)',
            paddingBottom: '30px',
          }}
        >

          {/* Order Placed */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--fk-green)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CheckCircle2 size={16} />
            </div>

            <strong style={{ fontSize: '12px' }}>
              Order Placed
            </strong>

            <span
              style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
              }}
            >
              Just now
            </span>
          </div>

          {/* Packing */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--fk-blue)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Package size={16} />
            </div>

            <strong style={{ fontSize: '12px' }}>
              Packing
            </strong>

            <span
              style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
              }}
            >
              In progress
            </span>
          </div>

          {/* Shipped */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: '#e0e0e0',
                color: '#878787',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Truck size={16} />
            </div>

            <strong style={{ fontSize: '12px' }}>
              Shipped
            </strong>

            <span
              style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
              }}
            >
              Tomorrow
            </span>
          </div>

          {/* Delivery */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: '#e0e0e0',
                color: '#878787',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MapPin size={16} />
            </div>

            <strong style={{ fontSize: '12px' }}>
              Delivery
            </strong>

            <span
              style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
              }}
            >
              {order.estimatedDelivery}
            </span>
          </div>

        </div>

        {/* =========================
            INVOICE SUMMARY
        ========================== */}
        <div
          style={{
            textAlign: 'left',
            background: 'var(--bg-tertiary)',
            padding: '20px',
            borderRadius: '4px',
            marginBottom: '24px',
          }}
        >

          {/* Invoice Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
              borderBottom:
                '1px solid var(--border-subtle)',
              paddingBottom: '10px',
            }}
          >
            <strong style={{ fontSize: '14px' }}>
              Order Invoice Breakdown
            </strong>

            <button
              onClick={handlePrint}
              className="btn-ghost"
              style={{
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Printer size={14} />
              Print Receipt
            </button>
          </div>

          {/* Order Items */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              marginBottom: '14px',
            }}
          >
            {order.items?.map(item => (
              <div
                key={item.product.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '13px',
                  gap: '12px',
                }}
              >
                <span>
                  {item.product.name} ×{' '}
                  {item.quantity}
                </span>

                <strong>
                  {formatINR(
                    item.product.price *
                      item.quantity
                  )}
                </strong>
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <div
            style={{
              borderTop:
                '1px solid var(--border-subtle)',
              paddingTop: '10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              fontSize: '13px',
            }}
          >

            {/* Subtotal */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>Subtotal:</span>

              <span>
                {formatINR(order.subtotal)}
              </span>
            </div>

            {/* Discount */}
            {order.discount > 0 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: 'var(--fk-green)',
                  fontWeight: '700',
                }}
              >
                <span>Coupon Discount:</span>

                <span>
                  - {formatINR(order.discount)}
                </span>
              </div>
            )}

            {/* Shipping */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>Delivery:</span>

              <span
                style={{
                  color: 'var(--fk-green)',
                  fontWeight: '700',
                }}
              >
                {order.shipping === 0
                  ? 'FREE'
                  : formatINR(order.shipping)}
              </span>
            </div>

            {/* Total */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '16px',
                fontWeight: '800',
                borderTop:
                  '1px dashed var(--border-divider)',
                paddingTop: '8px',
                marginTop: '6px',
              }}
            >
              <span>Total Paid:</span>

              <span
                style={{
                  color: 'var(--fk-blue)',
                }}
              >
                {formatINR(order.total)}
              </span>
            </div>

          </div>
        </div>

        {/* =========================
            ACTION BUTTONS
        ========================== */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >

          {/* View Order History */}
          <button
            onClick={() =>
              navigate('/track-order')
            }
            className="btn btn-white"
            style={{
              padding: '10px 24px',
            }}
          >
            <Package size={16} />
            View Order History
          </button>

          {/* Continue Shopping */}
          <button
            onClick={() => navigate('/')}
            className="btn btn-fk-blue"
            style={{
              padding: '10px 28px',
            }}
          >
            <ShoppingBag size={16} />
            Continue Shopping
          </button>

        </div>

      </div>
    </div>
  );
};