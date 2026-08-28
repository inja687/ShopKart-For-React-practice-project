import React, { useState } from 'react';
import { useShop, formatINR } from '../context/ShopContext';
import { FlipkartCategoryNav } from './FlipkartCategoryNav';
import { HeroCarousel } from './HeroCarousel';
import { FlipkartDealRail } from './FlipkartDealRail';
import { FilterSidebar } from './FilterSidebar';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, X, RotateCcw, Search } from 'lucide-react';

export const HomeCatalog = () => {
  const {
    filteredProducts,
    searchQuery,
    selectedCategory,
    priceRange,
    minRating,
    assuredOnly,
    minDiscount,
    inStockOnly,
    selectedBrands,
    sortBy,
    setSortBy,
    resetFilters,
    setSelectedCategory,
    setSearchQuery,
    setMinRating,
    setAssuredOnly,
    setMinDiscount,
    toggleBrand,
    setIsMobileFilterOpen,
  } = useShop();

  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (searchQuery ? 1 : 0) +
    (priceRange.max < 250000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (assuredOnly ? 1 : 0) +
    (minDiscount > 0 ? 1 : 0) +
    selectedBrands.length;

  return (
    <div>
      {/* 1. Flipkart Top Category Icon Strip */}
      <FlipkartCategoryNav />

      {/* 2. Edge-to-Edge Banners & Deal Rails */}
      <div className="site-container">
        <HeroCarousel />
        
        {/* Deal Rails */}
        <FlipkartDealRail
          title="Deals of the Day"
          badgeLabel="Limited Stock"
          showTimer={true}
        />

        <FlipkartDealRail
          title="Best of Electronics & Gadgets"
          categoryFilter="electronics"
          badgeLabel="Top Brand Deals"
          showTimer={false}
        />
      </div>

      {/* 3. Main Catalog Section with Left Filter Sidebar & Right Products */}
      <section id="catalog-section" className="site-container" style={{ marginTop: '14px' }}>
        <div className="fk-catalog-layout">
          {/* Left Filter Sidebar */}
          <FilterSidebar />

          {/* Right Product Listing Area */}
          <div>
            {/* Sort Tabs Bar */}
            <div className="fk-sort-bar">
              <span className="fk-sort-label">Sort By</span>
              {[
                { id: 'popularity', label: 'Popularity' },
                { id: 'price-low', label: 'Price -- Low to High' },
                { id: 'price-high', label: 'Price -- High to Low' },
                { id: 'newest', label: 'Newest First' },
                { id: 'discount', label: 'Discount' },
              ].map(tab => (
                <div
                  key={tab.id}
                  onClick={() => setSortBy(tab.id)}
                  className={`fk-sort-tab ${sortBy === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </div>
              ))}

              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="btn btn-white"
                style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', fontSize: '12px' }}
              >
                <SlidersHorizontal size={14} />
                <span>Filters ({activeFiltersCount})</span>
              </button>
            </div>

            {/* Active Filters Pill Bar */}
            {activeFiltersCount > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '12px', background: 'var(--bg-card)', padding: '8px 12px', borderRadius: '4px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>
                  Active Filters:
                </span>

                {selectedCategory !== 'all' && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 8px', background: 'var(--fk-blue-light)', color: 'var(--fk-blue)', borderRadius: '2px', fontSize: '11px', fontWeight: '700' }}>
                    Category: {selectedCategory}
                    <button onClick={() => setSelectedCategory('all')}>
                      <X size={12} />
                    </button>
                  </span>
                )}

                {searchQuery && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 8px', background: 'var(--fk-blue-light)', color: 'var(--fk-blue)', borderRadius: '2px', fontSize: '11px', fontWeight: '700' }}>
                    "{searchQuery}"
                    <button onClick={() => setSearchQuery('')}>
                      <X size={12} />
                    </button>
                  </span>
                )}

                {assuredOnly && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 8px', background: 'var(--fk-blue-light)', color: 'var(--fk-blue)', borderRadius: '2px', fontSize: '11px', fontWeight: '700' }}>
                    ✦ Assured
                    <button onClick={() => setAssuredOnly(false)}>
                      <X size={12} />
                    </button>
                  </span>
                )}

                {minDiscount > 0 && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 8px', background: 'var(--fk-blue-light)', color: 'var(--fk-blue)', borderRadius: '2px', fontSize: '11px', fontWeight: '700' }}>
                    {minDiscount}% or more
                    <button onClick={() => setMinDiscount(0)}>
                      <X size={12} />
                    </button>
                  </span>
                )}

                {selectedBrands.map(b => (
                  <span key={b} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 8px', background: 'var(--fk-blue-light)', color: 'var(--fk-blue)', borderRadius: '2px', fontSize: '11px', fontWeight: '700' }}>
                    {b}
                    <button onClick={() => toggleBrand(b)}>
                      <X size={12} />
                    </button>
                  </span>
                ))}

                <button
                  onClick={resetFilters}
                  style={{ color: '#ff6161', fontSize: '11px', fontWeight: '700', marginLeft: 'auto' }}
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div style={{ background: 'var(--bg-card)', padding: '60px 20px', textAlign: 'center', borderRadius: '4px' }}>
                <Search size={36} color="#878787" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>No matching products found</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  Try changing filters or searching for another keyword.
                </p>
                <button onClick={resetFilters} className="btn btn-fk-blue">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}>
                  {paginatedProducts.map(product => (
                    <ProductCard key={product.id} product={product} viewMode="grid" />
                  ))}
                </div>

                {/* Flipkart Pagination */}
                {totalPages > 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '30px 0', background: 'var(--bg-card)', padding: '12px', borderRadius: '4px' }}>
                    <button
                      onClick={() => {
                        setPage(p => Math.max(1, p - 1));
                        window.scrollTo({ top: 500, behavior: 'smooth' });
                      }}
                      disabled={page === 1}
                      className="btn btn-white"
                      style={{ padding: '6px 16px' }}
                    >
                      PREVIOUS
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => {
                          setPage(i + 1);
                          window.scrollTo({ top: 500, behavior: 'smooth' });
                        }}
                        className={`btn ${page === i + 1 ? 'btn-fk-blue' : 'btn-white'}`}
                        style={{ width: '32px', height: '32px', padding: 0 }}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      onClick={() => {
                        setPage(p => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 500, behavior: 'smooth' });
                      }}
                      disabled={page === totalPages}
                      className="btn btn-white"
                      style={{ padding: '6px 16px' }}
                    >
                      NEXT
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
