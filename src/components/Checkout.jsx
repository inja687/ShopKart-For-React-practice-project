import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';
import { ShieldCheck, ShoppingCart, ArrowLeft, QrCode, Lock } from 'lucide-react';

export const Checkout = () => {
  const navigate = useNavigate();

  const {
    cart,
    totalOriginalPrice,
    productSavings,
    discountAmount,
    shippingCost,
    totalAmount,
    totalOverallSavings,
    appliedCoupon,
    placeOrder,
  } = useShop();

  const [step, setStep] = useState(1); // 1: Address, 2: Order Summary, 3: Payment

  // Indian Address Form State
  const [addressData, setAddressData] = useState({
    name: 'Alex Vance',
    phone: '9876543210',
    pincode: '560001',
    locality: 'Koramangala 4th Block',
    address: 'Flat 402, Green Glen Heights',
    city: 'Bengaluru',
    state: 'Karnataka',
    landmark: 'Near Sony World Junction',
    addressType: 'Home',
  });

  // Payment Options
  const [paymentOption, setPaymentOption] = useState('upi'); // 'upi' | 'card' | 'netbanking' | 'cod'
  const [upiApp, setUpiApp] = useState('gpay'); // 'gpay' | 'phonepe' | 'paytm' | 'qr'
  const [upiId, setUpiId] = useState('alex@okaxis');
  const [cardData, setCardData] = useState({
    number: '4532 8901 2345 6789',
    name: 'ALEX VANCE',
    expiry: '08/28',
    cvv: '888',
  });
  const [selectedBank, setSelectedBank] = useState('sbi');
  const [isProcessing, setIsProcessing] = useState(false);

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="site-container">
        <div className="fk-empty-state" style={{ margin: '40px 0' }}>
          <div className="fk-empty-state-icon">
            <ShoppingCart size={40} />
          </div>
          <h2>Your Cart is Empty</h2>
          <p>You need items in your cart to checkout.</p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-fk-blue"
            style={{ padding: '12px 36px' }}
          >
            Back to Shopping
          </button>
        </div>
      </div>
    );
  }

  const handleAddressSubmit = e => {
    e.preventDefault();
    setStep(2);
  };

  const handleFinalPlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      placeOrder({
        ...addressData,
        paymentMethod: paymentOption,
      });
      setIsProcessing(false);
      navigate('/order-confirmation');
    }, 1200);
  };

  return (
    <div className="site-container" style={{ paddingTop: '16px', paddingBottom: '60px' }}>
      <div className="fk-cart-layout">
        {/* Left Column: Flipkart Accordion Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* STEP 1: DELIVERY ADDRESS */}
          <div style={{ background: 'var(--bg-card)', borderRadius: '2px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
            <div
              style={{
                background: step === 1 ? 'var(--fk-blue)' : 'var(--bg-card)',
                color: step === 1 ? '#ffffff' : 'var(--text-primary)',
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '2px',
                  background: step === 1 ? '#ffffff' : 'var(--border-divider)',
                  color: step === 1 ? 'var(--fk-blue)' : '#878787',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '12px',
                }}
              >
                1
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', textTransform: 'uppercase', color: step === 1 ? '#ffffff' : 'var(--text-secondary)' }}>
                DELIVERY ADDRESS
              </h3>
              {step > 1 && (
                <button
                  onClick={() => setStep(1)}
                  style={{ marginLeft: 'auto', color: 'var(--fk-blue)', fontWeight: '700', fontSize: '13px' }}
                >
                  CHANGE
                </button>
              )}
            </div>

            {step === 1 ? (
              <form onSubmit={handleAddressSubmit} style={{ padding: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>Name *</label>
                    <input
                      type="text"
                      value={addressData.name}
                      onChange={e => setAddressData({ ...addressData, name: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>10-digit Mobile Number *</label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={addressData.phone}
                      onChange={e => setAddressData({ ...addressData, phone: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>Pincode (6 digits) *</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={addressData.pincode}
                      onChange={e => setAddressData({ ...addressData, pincode: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>Locality / Area *</label>
                    <input
                      type="text"
                      value={addressData.locality}
                      onChange={e => setAddressData({ ...addressData, locality: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                      required
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>Address (Flat, House No., Building, Street) *</label>
                  <textarea
                    rows={2}
                    value={addressData.address}
                    onChange={e => setAddressData({ ...addressData, address: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>City / District *</label>
                    <input
                      type="text"
                      value={addressData.city}
                      onChange={e => setAddressData({ ...addressData, city: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>State *</label>
                    <select
                      value={addressData.state}
                      onChange={e => setAddressData({ ...addressData, state: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px', background: 'var(--bg-card)' }}
                    >
                      <option value="Karnataka">Karnataka</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="West Bengal">West Bengal</option>
                      <option value="Telangana">Telangana</option>
                      <option value="Gujarat">Gujarat</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '600' }}>Landmark</label>
                    <input
                      type="text"
                      value={addressData.landmark}
                      onChange={e => setAddressData({ ...addressData, landmark: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-fk-orange" style={{ padding: '12px 32px', fontSize: '15px' }}>
                  SAVE AND DELIVER HERE
                </button>
              </form>
            ) : (
              <div style={{ padding: '14px 20px', fontSize: '13px', color: 'var(--text-primary)' }}>
                <strong>{addressData.name}</strong> • {addressData.phone}
                <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {addressData.address}, {addressData.locality}, {addressData.city}, {addressData.state} - <strong>{addressData.pincode}</strong>
                </div>
              </div>
            )}
          </div>

          {/* STEP 2: ORDER SUMMARY */}
          <div style={{ background: 'var(--bg-card)', borderRadius: '2px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
            <div
              style={{
                background: step === 2 ? 'var(--fk-blue)' : 'var(--bg-card)',
                color: step === 2 ? '#ffffff' : 'var(--text-primary)',
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '2px',
                  background: step === 2 ? '#ffffff' : 'var(--border-divider)',
                  color: step === 2 ? 'var(--fk-blue)' : '#878787',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '12px',
                }}
              >
                2
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', textTransform: 'uppercase', color: step === 2 ? '#ffffff' : 'var(--text-secondary)' }}>
                ORDER SUMMARY ({cart.reduce((s, i) => s + i.quantity, 0)} Items)
              </h3>
            </div>

            {step === 2 && (
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                  {cart.map(item => (
                    <div key={item.product.id} style={{ display: 'flex', gap: '14px', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
                      <img src={item.product.images[0]} alt={item.product.name} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>{item.product.name}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Qty: {item.quantity} • Seller: ShopKart Retail</div>
                        <div style={{ fontSize: '14px', fontWeight: '800', marginTop: '2px' }}>{formatINR(item.product.price * item.quantity)}</div>
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Delivery by <strong>Tomorrow, 9 PM</strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button onClick={() => setStep(1)} className="btn btn-ghost">
                    <ArrowLeft size={16} /> Back to Address
                  </button>
                  <button onClick={() => setStep(3)} className="btn btn-fk-orange" style={{ padding: '12px 32px', fontSize: '15px' }}>
                    CONTINUE TO PAYMENT
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* STEP 3: PAYMENT OPTIONS */}
          <div style={{ background: 'var(--bg-card)', borderRadius: '2px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
            <div
              style={{
                background: step === 3 ? 'var(--fk-blue)' : 'var(--bg-card)',
                color: step === 3 ? '#ffffff' : 'var(--text-primary)',
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '2px',
                  background: step === 3 ? '#ffffff' : 'var(--border-divider)',
                  color: step === 3 ? 'var(--fk-blue)' : '#878787',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '800',
                  fontSize: '12px',
                }}
              >
                3
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', textTransform: 'uppercase', color: step === 3 ? '#ffffff' : 'var(--text-secondary)' }}>
                PAYMENT OPTIONS
              </h3>
            </div>

            {step === 3 && (
              <div style={{ padding: '20px' }}>
                {/* Payment Option 1: UPI */}
                <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', marginBottom: '16px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontWeight: '700', fontSize: '14px' }}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentOption === 'upi'}
                      onChange={() => setPaymentOption('upi')}
                    />
                    <span>UPI (Google Pay, PhonePe, Paytm, QR)</span>
                    <span style={{ marginLeft: 'auto', color: 'var(--fk-green)', fontSize: '12px' }}>Fastest Checkout</span>
                  </label>

                  {paymentOption === 'upi' && (
                    <div style={{ marginTop: '14px', marginLeft: '24px', padding: '14px', background: 'var(--bg-tertiary)', borderRadius: '4px' }}>
                      <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                        {[
                          { id: 'gpay', label: 'Google Pay' },
                          { id: 'phonepe', label: 'PhonePe' },
                          { id: 'paytm', label: 'Paytm' },
                          { id: 'qr', label: 'Scan QR Code' },
                        ].map(app => (
                          <button
                            type="button"
                            key={app.id}
                            onClick={() => setUpiApp(app.id)}
                            style={{
                              padding: '8px 14px',
                              borderRadius: '4px',
                              border: `1.5px solid ${upiApp === app.id ? 'var(--fk-blue)' : 'var(--border-divider)'}`,
                              background: upiApp === app.id ? 'var(--fk-blue-light)' : 'var(--bg-card)',
                              fontWeight: upiApp === app.id ? '700' : '500',
                              fontSize: '12px',
                              color: upiApp === app.id ? 'var(--fk-blue)' : 'var(--text-primary)',
                            }}
                          >
                            {app.label}
                          </button>
                        ))}
                      </div>

                      {upiApp === 'qr' ? (
                        <div style={{ textAlign: 'center', padding: '10px' }}>
                          <div style={{ width: '130px', height: '130px', margin: '0 auto 8px', background: '#ffffff', padding: '8px', border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <QrCode size={110} />
                          </div>
                          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Scan using any UPI App to pay {formatINR(totalAmount)}</span>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input
                            type="text"
                            placeholder="Enter your UPI ID (e.g. mobile@upi)"
                            value={upiId}
                            onChange={e => setUpiId(e.target.value)}
                            style={{ flex: 1, padding: '8px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Payment Option 2: Credit / Debit / ATM Card */}
                <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', marginBottom: '16px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontWeight: '700', fontSize: '14px' }}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentOption === 'card'}
                      onChange={() => setPaymentOption('card')}
                    />
                    <span>Credit / Debit / ATM Card (RuPay, Visa, MasterCard)</span>
                  </label>

                  {paymentOption === 'card' && (
                    <div style={{ marginTop: '14px', marginLeft: '24px', padding: '14px', background: 'var(--bg-tertiary)', borderRadius: '4px' }}>
                      <div style={{ marginBottom: '10px' }}>
                        <input
                          type="text"
                          placeholder="Card Number"
                          value={cardData.number}
                          onChange={e => setCardData({ ...cardData, number: e.target.value })}
                          style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '10px' }}>
                        <input
                          type="text"
                          placeholder="Cardholder Name"
                          value={cardData.name}
                          onChange={e => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
                          style={{ padding: '8px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                        />
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardData.expiry}
                          onChange={e => setCardData({ ...cardData, expiry: e.target.value })}
                          style={{ padding: '8px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                        />
                        <input
                          type="password"
                          placeholder="CVV"
                          maxLength={4}
                          value={cardData.cvv}
                          onChange={e => setCardData({ ...cardData, cvv: e.target.value })}
                          style={{ padding: '8px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', fontSize: '13px' }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment Option 3: Net Banking */}
                <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px', marginBottom: '16px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontWeight: '700', fontSize: '14px' }}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentOption === 'netbanking'}
                      onChange={() => setPaymentOption('netbanking')}
                    />
                    <span>Net Banking (SBI, HDFC, ICICI, Axis)</span>
                  </label>
                  {paymentOption === 'netbanking' && (
                    <div style={{ marginTop: '10px', marginLeft: '24px' }}>
                      <select
                        value={selectedBank}
                        onChange={e => setSelectedBank(e.target.value)}
                        style={{ padding: '8px 12px', border: '1px solid var(--border-divider)', borderRadius: '2px', width: '100%', fontSize: '13px', background: 'var(--bg-card)' }}
                      >
                        <option value="sbi">State Bank of India (SBI)</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="axis">Axis Bank</option>
                        <option value="kotak">Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* Payment Option 4: COD */}
                <div style={{ paddingBottom: '16px', marginBottom: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontWeight: '700', fontSize: '14px' }}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentOption === 'cod'}
                      onChange={() => setPaymentOption('cod')}
                    />
                    <span>Cash on Delivery (Pay cash/UPI at doorstep)</span>
                  </label>
                </div>

                {/* Place Order CTA */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                  <button onClick={() => setStep(2)} className="btn btn-ghost">
                    <ArrowLeft size={16} /> Back to Summary
                  </button>
                  <button
                    onClick={handleFinalPlaceOrder}
                    disabled={isProcessing}
                    className="btn btn-fk-orange"
                    style={{ padding: '14px 40px', fontSize: '16px', fontWeight: '800' }}
                  >
                    <Lock size={16} />
                    {isProcessing ? 'CONFIRMING ORDER...' : `PAY ${formatINR(totalAmount)}`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Flipkart Price Details Sidebar */}
        <div>
          <div className="fk-price-details-card">
            <div className="fk-price-details-head">PRICE DETAILS</div>

            <div className="fk-price-details-body">
              <div className="fk-price-line">
                <span>Price ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>{formatINR(totalOriginalPrice)}</span>
              </div>

              {productSavings > 0 && (
                <div className="fk-price-line" style={{ color: 'var(--fk-green)', fontWeight: '600' }}>
                  <span>Discount</span>
                  <span>- {formatINR(productSavings)}</span>
                </div>
              )}

              {discountAmount > 0 && (
                <div className="fk-price-line" style={{ color: 'var(--fk-green)', fontWeight: '600' }}>
                  <span>Coupons ({appliedCoupon?.code})</span>
                  <span>- {formatINR(discountAmount)}</span>
                </div>
              )}

              <div className="fk-price-line">
                <span>Delivery Charges</span>
                <span>
                  {shippingCost === 0 ? (
                    <span style={{ color: 'var(--fk-green)', fontWeight: '700' }}>FREE</span>
                  ) : (
                    formatINR(shippingCost)
                  )}
                </span>
              </div>

              <div className="fk-price-line total">
                <span>Total Payable</span>
                <span>{formatINR(totalAmount)}</span>
              </div>
            </div>

            {totalOverallSavings > 0 && (
              <div className="fk-savings-strip" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                You will save {formatINR(totalOverallSavings)} on this order
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '16px 0', padding: '0 8px', color: '#878787', fontSize: '12px' }}>
            <ShieldCheck size={28} color="#878787" />
            <span>Safe and Secure Payments. 100% Authentic Products.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
