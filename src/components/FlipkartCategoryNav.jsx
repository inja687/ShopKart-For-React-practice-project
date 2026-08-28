import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const FlipkartCategoryNav = () => {
  const navigate = useNavigate();
  const { categories, selectedCategory, setSelectedCategory } = useShop();

  const handleCategorySelect = catId => {
    setSelectedCategory(catId);
    navigate('/');
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fk-category-bar">
      <div className="site-container">
        <div className="fk-category-bar-inner">
          {categories.map(cat => {
            const isActive = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`fk-category-item ${isActive ? 'active' : ''}`}
              >
                <div className="fk-category-icon-wrap">
                  <img src={cat.icon} alt={cat.name} />
                </div>
                <div className="fk-category-title">{cat.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
