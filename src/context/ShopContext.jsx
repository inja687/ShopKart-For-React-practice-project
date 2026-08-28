import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { PRODUCTS, CATEGORIES, COUPONS } from '../data/products';
import confetti from 'canvas-confetti';

const ShopContext = createContext();

const FREE_SHIPPING_THRESHOLD = 499.0;
const STANDARD_SHIPPING_COST = 70.0;
const GST_TAX_RATE = 0.05; // 5% GST

// Format number into standard Indian Rupee notation (e.g. ₹29,990)
export const formatINR = (val) => {
  if (val === undefined || val === null || isNaN(val)) return '₹0';
  const num = Math.round(val);
  return '₹' + num.toLocaleString('en-IN');
};

export const ShopProvider = ({ children }) => {
  // Theme state with localStorage
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('shopkart_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('shopkart_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Products state (clearing stale USD cache if detected)
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('shopkart_products_inr_v2');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem('shopkart_products_inr_v2', JSON.stringify(products));
  }, [products]);

  // Cart state
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('shopkart_cart_inr_v2');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('shopkart_cart_inr_v2', JSON.stringify(cart));
  }, [cart]);

  // Wishlist state (array of product IDs)
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('shopkart_wishlist_inr');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('shopkart_wishlist_inr', JSON.stringify(wishlist));
  }, [wishlist]);

  // Orders History state
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('shopkart_orders_inr');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('shopkart_orders_inr', JSON.stringify(orders));
  }, [orders]);

  const [currentOrder, setCurrentOrder] = useState(null);

  // Active Navigation & View state
  // Removed activeView and currentProductId as they are unused with React Router

  // Modals & Drawers state
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isWishlistDrawerOpen, setIsWishlistDrawerOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Toasts state
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success', duration = 3200) => {
    const id = Date.now() + Math.random().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = id => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Filters and Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 250000 });
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [assuredOnly, setAssuredOnly] = useState(false);
  const [minDiscount, setMinDiscount] = useState(0);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('popularity'); // 'popularity', 'price-low', 'price-high', 'newest', 'discount'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const toggleBrand = brand => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange({ min: 0, max: 250000 });
    setMinRating(0);
    setInStockOnly(false);
    setAssuredOnly(false);
    setMinDiscount(0);
    setSelectedBrands([]);
    setSortBy('popularity');
    addToast('Filters reset to default', 'info');
  };

  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const applyCoupon = code => {
    const cleanCode = code.trim().toUpperCase();
    const found = COUPONS.find(c => c.code === cleanCode);
    if (!found) {
      addToast(`Invalid promo code "${cleanCode}". Try SAVE20 or WELCOME500`, 'warning');
      return false;
    }
    if (subtotal < (found.minSpend || 0)) {
      addToast(`Minimum cart value of ${formatINR(found.minSpend)} required for coupon ${cleanCode}`, 'warning');
      return false;
    }
    setAppliedCoupon(found);
    addToast(`Coupon "${cleanCode}" applied successfully!`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon removed', 'info');
  };

  // Cart operations
  const addToCart = (product, quantity = 1) => {
    if (!product.inStock) {
      addToast('Sorry, this product is currently out of stock', 'warning');
      return;
    }

    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stockCount || 99) }
            : item
        );
      }
      return [...prevCart, { product, quantity: Math.min(quantity, product.stockCount || 99) }];
    });

    addToast(`Added "${product.name.slice(0, 26)}..." to cart`, 'success');
  };

  const removeFromCart = productId => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    addToast('Item removed from cart', 'info');
  };

  const updateQuantity = (productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist operations
  const toggleWishlist = product => {
    const isSaved = wishlist.includes(product.id);
    if (isSaved) {
      setWishlist(prev => prev.filter(id => id !== product.id));
      addToast(`Removed from Wishlist`, 'info');
    } else {
      setWishlist(prev => [...prev, product.id]);
      addToast(`Added "${product.name.slice(0, 26)}..." to Wishlist`, 'success');
    }
  };

  const isInWishlist = productId => wishlist.includes(productId);

  const moveAllWishlistToCart = () => {
    let count = 0;
    wishlist.forEach(id => {
      const item = products.find(p => p.id === id);
      if (item && item.inStock) {
        addToCart(item, 1);
        count++;
      }
    });
    setWishlist([]);
    if (count > 0) {
      addToast(`Moved ${count} item(s) to cart`, 'success');
    }
  };

  const clearWishlist = () => {
    setWishlist([]);
    addToast('Wishlist cleared', 'info');
  };

  // Add Product Review
  const addProductReview = (productId, reviewData) => {
    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          const newReview = {
            id: Date.now(),
            author: reviewData.author || 'Verified Shopper',
            rating: Number(reviewData.rating) || 5,
            date: 'Just now',
            comment: reviewData.comment,
            verified: true,
          };
          const updatedReviews = [newReview, ...(p.reviews || [])];
          const avgRating = (
            updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length
          ).toFixed(1);

          return {
            ...p,
            rating: Number(avgRating),
            ratingCount: p.ratingCount + 1,
            reviews: updatedReviews,
          };
        }
        return p;
      })
    );
    addToast('Thank you! Your review was submitted successfully.', 'success');
  };

  // Calculations in INR
  const cartItemsCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const totalOriginalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.product.originalPrice || item.product.price) * item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const productSavings = useMemo(() => {
    return Math.max(0, totalOriginalPrice - subtotal);
  }, [totalOriginalPrice, subtotal]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountPercent) {
      return (subtotal * appliedCoupon.discountPercent) / 100;
    }
    if (appliedCoupon.discountAmount) {
      return Math.min(appliedCoupon.discountAmount, subtotal);
    }
    return 0;
  }, [appliedCoupon, subtotal]);

  const isFreeShipping = useMemo(() => {
    if (appliedCoupon?.freeShipping) return true;
    return subtotal >= FREE_SHIPPING_THRESHOLD;
  }, [appliedCoupon, subtotal]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    return isFreeShipping ? 0 : STANDARD_SHIPPING_COST;
  }, [cart, isFreeShipping]);

  const taxAmount = useMemo(() => {
    return (subtotal - discountAmount) * GST_TAX_RATE;
  }, [subtotal, discountAmount]);

  const totalAmount = useMemo(() => {
    if (cart.length === 0) return 0;
    return Math.max(0, subtotal - discountAmount + shippingCost + taxAmount);
  }, [subtotal, discountAmount, shippingCost, taxAmount, cart]);

  const totalOverallSavings = useMemo(() => {
    return productSavings + discountAmount + (isFreeShipping && cart.length > 0 ? STANDARD_SHIPPING_COST : 0);
  }, [productSavings, discountAmount, isFreeShipping, cart]);

  const freeShippingRemaining = useMemo(() => {
    return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  }, [subtotal]);

  // Place Order Simulation
  const placeOrder = customerDetails => {
    if (cart.length === 0) {
      addToast('Your cart is empty', 'warning');
      return;
    }

    const newOrder = {
      orderId: `OD${Math.floor(100000000000000 + Math.random() * 900000000000000)}`,
      createdAt: new Date().toISOString(),
      customer: customerDetails,
      items: [...cart],
      totalOriginalPrice,
      subtotal,
      discount: discountAmount,
      productSavings,
      totalOverallSavings,
      shipping: shippingCost,
      tax: taxAmount,
      total: totalAmount,
      appliedCoupon: appliedCoupon ? appliedCoupon.code : null,
      status: 'Order Placed & Confirmed',
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString(
        'en-IN',
        { weekday: 'long', month: 'short', day: 'numeric' }
      ),
    };

    setOrders(prev => [newOrder, ...prev]);
    setCurrentOrder(newOrder);
    clearCart();

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2874f0', '#ffe500', '#fb641b', '#388e3c', '#ff9f00'],
      });
    } catch {
      // Confetti fallback
    }

    addToast('Order placed successfully! 🎉', 'success');
  };

  // Filtered and Sorted Products List
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesTags = product.tags?.some(tag => tag.toLowerCase().includes(query));
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesTags) {
          return false;
        }
      }

      // Price filter
      if (product.price < priceRange.min || product.price > priceRange.max) {
        return false;
      }

      // Rating filter
      if (minRating > 0 && product.rating < minRating) {
        return false;
      }

      // Flipkart Assured filter
      if (assuredOnly && !product.isAssured) {
        return false;
      }

      // Minimum Discount %
      if (minDiscount > 0 && (product.discountPercent || 0) < minDiscount) {
        return false;
      }

      // In-stock filter
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'newest') return b.id - a.id;
      if (sortBy === 'discount') return (b.discountPercent || 0) - (a.discountPercent || 0);
      // Default: popularity
      return b.ratingCount - a.ratingCount;
    });
  }, [
    products,
    selectedCategory,
    searchQuery,
    priceRange,
    minRating,
    assuredOnly,
    minDiscount,
    inStockOnly,
    selectedBrands,
    sortBy,
  ]);

  // All distinct brands for filter options
  const allBrands = useMemo(() => {
    const brandsSet = new Set(products.map(p => p.brand));
    return Array.from(brandsSet).sort();
  }, [products]);

  const value = {
    theme,
    toggleTheme,
    formatINR,
    products,
    categories: CATEGORIES,
    coupons: COUPONS,
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartItemsCount,
    totalOriginalPrice,
    subtotal,
    productSavings,
    discountAmount,
    shippingCost,
    taxAmount,
    totalAmount,
    totalOverallSavings,
    isFreeShipping,
    freeShippingRemaining,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    wishlist,
    toggleWishlist,
    isInWishlist,
    moveAllWishlistToCart,
    clearWishlist,
    orders,
    currentOrder,
    placeOrder,
    addProductReview,
    quickViewProduct,
    setQuickViewProduct,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isWishlistDrawerOpen,
    setIsWishlistDrawerOpen,
    isMobileFilterOpen,
    setIsMobileFilterOpen,
    isLoginModalOpen,
    setIsLoginModalOpen,
    toasts,
    addToast,
    removeToast,
    // Filters & Search
    searchQuery,
    setSearchQuery,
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
    inStockOnly,
    setInStockOnly,
    selectedBrands,
    toggleBrand,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    resetFilters,
    filteredProducts,
    allBrands,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
