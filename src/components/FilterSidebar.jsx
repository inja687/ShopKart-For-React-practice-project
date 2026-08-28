import React from 'react';
import { useShop, formatINR } from '../context/ShopContext';
import { Star, RotateCcw, X } from 'lucide-react';

export const FilterSidebar = () => {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    minRating,
    setMinRating,
    assuredOnly,
    setAssuredOnly,
    minDiscount,
    setMinDiscount,
    selectedBrands,
    toggleBrand,
    allBrands,
    resetFilters,
    isMobileFilterOpen,
    setIsMobileFilterOpen,
  } = useShop();

  const filterContent = (
    <div className="fk-filter-sidebar-inner">
      <div className="fk-filter-head">
        <h3>Filters</h3>
        <button
          onClick={resetFilters}
          className="btn-ghost"
          style={{ fontSize: '12px', fontWeight: '700', color: 'var(--fk-blue)', padding: 0 }}
        >
          CLEAR ALL
        </button>
      </div>

      {/* Categories */}
      <div className="fk-filter-section">
        <div className="fk-filter-section-title">CATEGORIES</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {categories.map(cat => (
            <label
              key={cat.id}
              className="fk-checkbox-label"
              style={{
                fontWeight: selectedCategory === cat.id ? '700' : '500',
                color: selectedCategory === cat.id ? 'var(--fk-blue)' : 'var(--text-primary)',
              }}
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat.id}
                onChange={() => setSelectedCategory(cat.id)}
              />
              <span>{cat.name}</span>
              <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'var(--text-muted)' }}>
                ({cat.count})
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Flipkart Assured Filter */}
      <div className="fk-filter-section">
        <label className="fk-checkbox-label" style={{ fontWeight: '700' }}>
          <input
            type="checkbox"
            checked={assuredOnly}
            onChange={e => setAssuredOnly(e.target.checked)}
          />
          <div className="fk-assured-pill" style={{ padding: '2px 6px' }}>
            <span>✦</span> Assured Only
          </div>
        </label>
      </div>

      {/* Price Slider in INR */}
      <div className="fk-filter-section">
        <div className="fk-filter-section-title">PRICE</div>
        <input
          type="range"
          min="0"
          max="250000"
          step="1000"
          value={priceRange.max}
          onChange={e => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
          style={{ width: '100%', accentColor: 'var(--fk-blue)', cursor: 'pointer', marginBottom: '8px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '700', color: 'var(--text-primary)' }}>
          <span>₹0</span>
          <span style={{ color: 'var(--fk-blue)' }}>Up to {formatINR(priceRange.max)}</span>
        </div>
      </div>

      {/* Customer Ratings */}
      <div className="fk-filter-section">
        <div className="fk-filter-section-title">CUSTOMER RATINGS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            { label: '4★ & above', value: 4.0 },
            { label: '4.5★ & above', value: 4.5 },
            { label: '4.8★ & above', value: 4.8 },
            { label: 'All Ratings', value: 0 },
          ].map(r => (
            <label
              key={r.value}
              className="fk-checkbox-label"
              style={{
                color: minRating === r.value ? 'var(--fk-blue)' : 'var(--text-primary)',
                fontWeight: minRating === r.value ? '700' : '500',
              }}
            >
              <input
                type="radio"
                name="minRating"
                checked={minRating === r.value}
                onChange={() => setMinRating(r.value)}
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Discount % */}
      <div className="fk-filter-section">
        <div className="fk-filter-section-title">DISCOUNT</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            { label: '30% or more', value: 30 },
            { label: '20% or more', value: 20 },
            { label: '10% or more', value: 10 },
            { label: 'All Discounts', value: 0 },
          ].map(d => (
            <label
              key={d.value}
              className="fk-checkbox-label"
              style={{
                color: minDiscount === d.value ? 'var(--fk-blue)' : 'var(--text-primary)',
                fontWeight: minDiscount === d.value ? '700' : '500',
              }}
            >
              <input
                type="radio"
                name="minDiscount"
                checked={minDiscount === d.value}
                onChange={() => setMinDiscount(d.value)}
              />
              <span>{d.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand Selection */}
      <div className="fk-filter-section" style={{ borderBottom: 'none' }}>
        <div className="fk-filter-section-title">BRAND</div>
        <div style={{ maxHeight: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {allBrands.map(brand => (
            <label key={brand} className="fk-checkbox-label">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="fk-filter-sidebar">{filterContent}</aside>

      {/* Mobile Drawer */}
      {isMobileFilterOpen && (
        <div className="drawer-backdrop" onClick={() => setIsMobileFilterOpen(false)}>
          <div className="drawer-panel" onClick={e => e.stopPropagation()} style={{ maxWidth: '320px' }}>
            <div className="drawer-header">
              <span style={{ fontWeight: '700', fontSize: '16px' }}>Filters</span>
              <button onClick={() => setIsMobileFilterOpen(false)} className="btn-icon">
                <X size={20} />
              </button>
            </div>
            <div className="drawer-body" style={{ padding: 0 }}>
              {filterContent}
            </div>
            <div className="drawer-footer">
              <button onClick={() => setIsMobileFilterOpen(false)} className="btn btn-fk-blue" style={{ width: '100%' }}>
                APPLY FILTERS
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
