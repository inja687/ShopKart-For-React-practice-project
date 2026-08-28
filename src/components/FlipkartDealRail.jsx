import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';
import { Clock, ChevronRight, Zap } from 'lucide-react';

export const FlipkartDealRail = ({ title, categoryFilter, badgeLabel = 'Grab Now', showTimer = false }) => {
  const navigate = useNavigate();
  const { products, setSelectedCategory } = useShop();

  // Ticking countdown clock
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 32,
    seconds: 48,
  });

  useEffect(() => {
    if (!showTimer) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [showTimer]);

  const railProducts = products
    .filter(p => (categoryFilter ? p.category === categoryFilter : p.isFlashDeal || p.isFeatured))
    .slice(0, 6);

  const handleViewAll = () => {
    if (categoryFilter) {
      setSelectedCategory(categoryFilter);
    } else {
      setSelectedCategory('all');
    }
    navigate('/');
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fk-deal-rail">
      <div className="fk-deal-rail-header">
        <div className="fk-deal-rail-title">
          <h2>{title}</h2>
          {showTimer && (
            <div className="fk-timer-pill">
              <Clock size={16} color="var(--fk-blue)" />
              <span>
                {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s Left
              </span>
            </div>
          )}
        </div>

        <button onClick={handleViewAll} className="btn btn-fk-blue" style={{ padding: '6px 16px', fontSize: '13px' }}>
          VIEW ALL
        </button>
      </div>

      <div className="fk-rail-products-grid">
        {railProducts.map(product => (
          <div
            key={product.id}
            className="fk-rail-card"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            <img src={product.images[0]} alt={product.name} className="fk-rail-img" loading="lazy" />
            <div className="fk-rail-card-title">{product.name}</div>
            <div className="fk-rail-card-price">{formatINR(product.price)}</div>
            <div className="fk-rail-card-discount">
              Up to {product.discountPercent}% Off • <span style={{ opacity: 0.8 }}>{badgeLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
