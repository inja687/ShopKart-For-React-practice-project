import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';

import {
  Search,
  ShoppingCart,
  Heart,
  X,
  Moon,
  Sun,
  User,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const Navbar = () => {
  const navigate = useNavigate();

  const {
    theme,
    toggleTheme,
    cartItemsCount,
    wishlist,
    orders,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    products,
    setIsCartDrawerOpen,
    setIsWishlistDrawerOpen,
  } = useShop();

  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const searchContainerRef = useRef(null);

  // Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Search suggestions
  const searchSuggestions = React.useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();

    return products
      .filter(
        product =>
          product.name.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      )
      .slice(0, 5);
  }, [searchQuery, products]);

  // Product suggestion navigation
  const handleSuggestionClick = product => {
    setIsSearchFocused(false);

    navigate(`/products/${product.id}`);
  };

  // Home navigation
  const handleLogoClick = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    navigate('/');
  };

  // Orders navigation
  const handleOrdersClick = () => {
    navigate('/track-order');
  };

  return (
    <header className="fk-header">
      <div className="site-container">
        <div className="fk-header-inner">

          {/* Logo */}
          <div
            onClick={handleLogoClick}
            style={{ cursor: 'pointer' }}
            className="fk-brand"
          >
            <div className="fk-brand-name">
              Shop
              <span style={{ color: 'var(--fk-yellow)' }}>
                Kart
              </span>
            </div>

            <div className="fk-brand-sub">
              Explore{' '}
              <span>Plus</span>{' '}
              <Sparkles
                size={11}
                color="var(--fk-yellow)"
              />
            </div>
          </div>

          {/* Search */}
          <div
            className="fk-search-box"
            ref={searchContainerRef}
          >
            <div className="fk-search-input-wrap">

              <input
                type="text"
                placeholder="Search for Products, Brands and More"
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);

                  // Search should work from any route
                  if (window.location.pathname !== '/') {
                    navigate('/');
                  }
                }}
                onFocus={() => setIsSearchFocused(true)}
                className="fk-search-input"
              />

              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{
                    color: '#878787',
                    padding: '4px',
                  }}
                >
                  <X size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="fk-search-btn"
                  aria-label="Search"
                >
                  <Search size={18} />
                </button>
              )}

            </div>

            {/* Search Suggestions */}
            {isSearchFocused &&
              searchSuggestions.length > 0 && (
                <div className="fk-suggestions-popover">

                  <div
                    style={{
                      padding: '6px 12px',
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#878787',
                      textTransform: 'uppercase',
                    }}
                  >
                    Matching Items in Catalog
                  </div>

                  {searchSuggestions.map(item => (
                    <div
                      key={item.id}
                      className="fk-suggestion-row"
                      onClick={() =>
                        handleSuggestionClick(item)
                      }
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                      />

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
                            color: 'var(--text-primary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.name}
                        </div>

                        <div
                          style={{
                            fontSize: '12px',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          in{' '}
                          <span
                            style={{
                              color: 'var(--fk-blue)',
                              fontWeight: '600',
                            }}
                          >
                            {item.category}
                          </span>{' '}
                          •{' '}
                          <strong
                            style={{
                              color: '#212121',
                            }}
                          >
                            {formatINR(item.price)}
                          </strong>
                        </div>
                      </div>

                      <ArrowRight
                        size={14}
                        color="#878787"
                      />
                    </div>
                  ))}

                </div>
              )}
          </div>

          {/* Actions */}
          <div className="fk-header-actions">

            {/* Orders */}
            <div
              className="fk-nav-link"
              onClick={handleOrdersClick}
              title="My Orders"
            >
              <User size={18} />

              <span>Orders</span>

              {orders.length > 0 && (
                <span className="fk-badge-count">
                  {orders.length}
                </span>
              )}
            </div>

            {/* Wishlist */}
            <div
              className="fk-nav-link"
              onClick={() =>
                setIsWishlistDrawerOpen(true)
              }
              title="Wishlist"
            >
              <Heart
                size={18}
                fill={
                  wishlist.length > 0
                    ? '#ff6161'
                    : 'none'
                }
                color={
                  wishlist.length > 0
                    ? '#ff6161'
                    : '#ffffff'
                }
              />

              <span>Wishlist</span>

              {wishlist.length > 0 && (
                <span className="fk-badge-count">
                  {wishlist.length}
                </span>
              )}
            </div>

            {/* Cart */}
            <div
              className="fk-nav-link"
              onClick={() =>
                setIsCartDrawerOpen(true)
              }
              title="Shopping Cart"
            >
              <ShoppingCart size={20} />

              <span>Cart</span>

              {cartItemsCount > 0 && (
                <span className="fk-badge-count">
                  {cartItemsCount}
                </span>
              )}
            </div>

            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="btn-icon"
              style={{ color: '#ffffff' }}
              title={`Switch to ${
                theme === 'light'
                  ? 'Dark'
                  : 'Light'
              } Mode`}
            >
              {theme === 'light' ? (
                <Moon size={18} />
              ) : (
                <Sun
                  size={18}
                  color="var(--fk-yellow)"
                />
              )}
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};