import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Flame, Clock, Truck, ShieldCheck, Headphones, RotateCcw, ArrowRight } from 'lucide-react';

export const ValueProps = () => {
  const PROPS = [
    {
      icon: <Truck size={24} />,
      title: 'Free Express Shipping',
      desc: 'On all orders above $75.00',
    },
    {
      icon: <ShieldCheck size={24} />,
      title: '100% Secure Checkout',
      desc: '256-bit encrypted SSL payment',
    },
    {
      icon: <RotateCcw size={24} />,
      title: '30-Day Easy Returns',
      desc: 'Hassle-free instant refunds',
    },
    {
      icon: <Headphones size={24} />,
      title: '24/7 Dedicated Support',
      desc: 'Expert live chat & assistance',
    },
  ];

  return (
    <div className="value-props-grid">
      {PROPS.map((p, idx) => (
        <div key={idx} className="value-prop-card">
          <div className="value-prop-icon">{p.icon}</div>
          <div className="value-prop-text">
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export const FlashDeals = () => {
  const { products, addToCart, setQuickViewProduct } = useShop();

  // Simulated countdown timer: 8 hours from now
  const [timeLeft, setTimeLeft] = useState({
    hours: 7,
    minutes: 42,
    seconds: 19,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashItems = products.filter(p => p.isFlashDeal).slice(0, 4);

  return (
    <div className="flash-deals-section" style={{ margin: '3rem 0 2.5rem 0' }}>
      <div className="flash-deals-banner">
        <div className="flash-title-wrap">
          <div style={{ background: 'rgba(255,255,255,0.25)', padding: '0.6rem', borderRadius: '12px', display: 'flex' }}>
            <Flame size={28} color="#ffffff" />
          </div>
          <div>
            <h3>Flash Sale Deals</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>
              Limited stock remaining on top trending items. Grab yours before the timer expires!
            </p>
          </div>
        </div>

        <div className="countdown-clock">
          <Clock size={20} style={{ marginRight: '0.4rem' }} />
          <div className="countdown-box">
            <div className="countdown-val">{String(timeLeft.hours).padStart(2, '0')}</div>
            <div className="countdown-label">Hours</div>
          </div>
          <span style={{ fontWeight: '800', fontSize: '1.2rem' }}>:</span>
          <div className="countdown-box">
            <div className="countdown-val">{String(timeLeft.minutes).padStart(2, '0')}</div>
            <div className="countdown-label">Mins</div>
          </div>
          <span style={{ fontWeight: '800', fontSize: '1.2rem' }}>:</span>
          <div className="countdown-box">
            <div className="countdown-val">{String(timeLeft.seconds).padStart(2, '0')}</div>
            <div className="countdown-label">Secs</div>
          </div>
        </div>
      </div>
    </div>
  );
};
