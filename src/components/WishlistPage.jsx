import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop, formatINR } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { Heart, ShoppingCart, ArrowLeft, Trash2 } from 'lucide-react';

export const WishlistPage = () => {
  const navigate = useNavigate();

  const {
    wishlist,
    products,
    moveAllWishlistToCart,
    clearWishlist,
  } = useShop();

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="site-container">
        <div className="fk-empty-state" style={{ margin: '40px 0' }}>
          <div className="fk-empty-state-icon">
            <Heart size={40} />
          </div>
          <h2>Your Wishlist is Empty</h2>
          <p>Explore our top offers and save products you love.</p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-fk-blue"
            style={{ padding: '12px 36px' }}
          >
            Explore Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="site-container" style={{ paddingTop: '16px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: '800' }}>My Wishlist ({wishlistProducts.length})</h1>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={clearWishlist} className="btn btn-white" style={{ color: '#ff4343' }}>
            <Trash2 size={15} />
            Clear All
          </button>
          <button onClick={moveAllWishlistToCart} className="btn btn-fk-yellow">
            <ShoppingCart size={16} />
            Add All to Cart
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}>
        {wishlistProducts.map(product => (
          <ProductCard key={product.id} product={product} viewMode="grid" />
        ))}
      </div>
    </div>
  );
};
