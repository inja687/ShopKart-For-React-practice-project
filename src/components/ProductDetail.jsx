import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { useShop, formatINR } from '../context/ShopContext';
import { ProductCard } from './ProductCard';

import {
  Star,
  Heart,
  ShoppingCart,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Tag,
  MapPin,
  Send,
} from 'lucide-react';

export const ProductDetail = () => {
  // React Router
  const { id } = useParams();
  const navigate = useNavigate();

  // Shop Context
  const {
    products,
    addToCart,
    toggleWishlist,
    isInWishlist,
    addProductReview,
    addToast,
  } = useShop();

  // Find product from URL id
  const product = products.find(
    p => p.id === Number(id)
  );

  // Image gallery
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Pincode
  const [pincode, setPincode] = useState('560001');

  const [pincodeStatus, setPincodeStatus] = useState(
    'Delivery by Tomorrow, 9 PM | Free ₹70'
  );

  // Review form
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Product not found
  if (!product) {
    return (
      <div
        className="site-container"
        style={{
          padding: '80px 20px',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontSize: '28px',
            fontWeight: '700',
            marginBottom: '10px',
          }}
        >
          Product Not Found
        </h2>

        <p
          style={{
            color: 'var(--text-secondary)',
            marginBottom: '20px',
          }}
        >
          The product you're looking for doesn't exist.
        </p>

        <button
          onClick={() => navigate('/')}
          className="btn btn-fk-blue"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const isSaved = isInWishlist(product.id);

  // Related products
  const relatedProducts = products
    .filter(
      p =>
        p.category === product.category &&
        p.id !== product.id
    )
    .slice(0, 4);

  // Pincode check
  const handlePincodeCheck = e => {
    e.preventDefault();

    if (
      !pincode.trim() ||
      pincode.trim().length !== 6
    ) {
      addToast(
        'Please enter a valid 6-digit Indian Pincode',
        'warning'
      );

      return;
    }

    setPincodeStatus(
      `Delivery available to ${pincode} by Tomorrow, 9 PM | Free Shipping`
    );

    addToast(
      `Pincode ${pincode} is serviceable for Express Delivery!`,
      'success'
    );
  };

  // Add to cart
  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  // Buy now
  const handleBuyNow = () => {
    addToCart(product, 1);
    navigate('/checkout');
  };

  // Submit review
  const handleReviewSubmit = e => {
    e.preventDefault();

    if (!reviewComment.trim()) return;

    addProductReview(product.id, {
      author:
        reviewAuthor.trim() ||
        'Verified Flipkart Buyer',

      rating: reviewRating,

      comment: reviewComment.trim(),
    });

    setReviewAuthor('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div
      className="site-container"
      style={{ paddingTop: '14px' }}
    >
      {/* Breadcrumb */}
      <div
        style={{
          fontSize: '12px',
          color: 'var(--text-secondary)',
          marginBottom: '10px',
          display: 'flex',
          gap: '4px',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <span
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        >
          Home
        </span>

        <span>&gt;</span>

        <span
          onClick={() => navigate('/')}
          style={{
            cursor: 'pointer',
            textTransform: 'capitalize',
          }}
        >
          {product.category}
        </span>

        <span>&gt;</span>

        <span
          style={{
            color: 'var(--text-primary)',
            fontWeight: '600',
          }}
        >
          {product.name}
        </span>
      </div>

      <div className="fk-detail-container">
        <div className="fk-detail-grid">

          {/* LEFT: Image Gallery */}
          <div className="fk-detail-left-sticky">

            <div className="fk-detail-gallery-row">

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="fk-detail-thumbs-col">
                  {product.images.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        setActiveImageIdx(idx)
                      }
                      className={`fk-thumb-box ${
                        activeImageIdx === idx
                          ? 'active'
                          : ''
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumb ${idx + 1}`}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Main Image */}
              <div className="fk-main-img-box">
                <img
                  src={
                    product.images[activeImageIdx] ||
                    product.images[0]
                  }
                  alt={product.name}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="fk-detail-action-btns">

              <button
                onClick={handleAddToCart}
                className="btn btn-fk-yellow"
                disabled={!product.inStock}
              >
                <ShoppingCart size={18} />
                ADD TO CART
              </button>

              <button
                onClick={handleBuyNow}
                className="btn btn-fk-orange"
                disabled={!product.inStock}
              >
                <Zap size={18} />
                BUY NOW
              </button>

            </div>
          </div>

          {/* RIGHT: Product Details */}
          <div>

            {/* Brand + Product Name */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '15px',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                  }}
                >
                  {product.brand}
                </span>

                <h1 className="fk-detail-title">
                  {product.name}
                </h1>
              </div>

              {/* Wishlist */}
              <button
                onClick={() =>
                  toggleWishlist(product)
                }
                className={`btn-icon ${
                  isSaved ? 'active' : ''
                }`}
                style={{
                  color: isSaved
                    ? '#ff4343'
                    : '#c2c2c2',
                }}
                title="Wishlist"
              >
                <Heart
                  size={22}
                  fill={
                    isSaved
                      ? '#ff4343'
                      : 'none'
                  }
                />
              </button>
            </div>

            {/* Rating */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div
                className="fk-rating-badge"
                style={{
                  padding: '3px 8px',
                  fontSize: '13px',
                }}
              >
                <span>{product.rating}</span>

                <Star
                  size={11}
                  fill="#ffffff"
                  color="#ffffff"
                />
              </div>

              <span
                style={{
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  fontWeight: '600',
                }}
              >
                {product.ratingCount.toLocaleString(
                  'en-IN'
                )}{' '}
                Ratings &amp;{' '}
                {(product.reviews?.length || 0) +
                  120}{' '}
                Reviews
              </span>

              {product.isAssured && (
                <div
                  className="fk-assured-pill"
                  style={{ marginLeft: '6px' }}
                >
                  <span>✦</span> Assured
                </div>
              )}
            </div>

            {/* Price */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '12px',
                margin: '14px 0',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  color: 'var(--text-primary)',
                }}
              >
                {formatINR(product.price)}
              </span>

              {product.originalPrice && (
                <>
                  <span
                    style={{
                      fontSize: '16px',
                      color: 'var(--text-muted)',
                      textDecoration:
                        'line-through',
                    }}
                  >
                    {formatINR(
                      product.originalPrice
                    )}
                  </span>

                  <span
                    style={{
                      fontSize: '16px',
                      color: 'var(--fk-green)',
                      fontWeight: '700',
                    }}
                  >
                    {product.discountPercent}% off
                  </span>
                </>
              )}
            </div>

            {/* Offers */}
            <div className="fk-offers-card">

              <div
                style={{
                  fontWeight: '700',
                  fontSize: '14px',
                  marginBottom: '8px',
                  color: 'var(--text-primary)',
                }}
              >
                Available Bank &amp; Partner Offers:
              </div>

              <div className="fk-offer-row">
                <Tag
                  size={15}
                  className="fk-offer-icon"
                />

                <span>
                  <strong>Bank Offer:</strong>{' '}
                  5% Unlimited Cashback on Flipkart
                  Axis Bank Credit Card{' '}
                  <a
                    href="#tnc"
                    style={{
                      color: 'var(--fk-blue)',
                      fontWeight: '600',
                    }}
                  >
                    T&amp;C
                  </a>
                </span>
              </div>

              <div className="fk-offer-row">
                <Tag
                  size={15}
                  className="fk-offer-icon"
                />

                <span>
                  <strong>Special Price:</strong>{' '}
                  Get extra ₹1,000 off on exchange
                  or prepaid checkout{' '}
                  <a
                    href="#tnc"
                    style={{
                      color: 'var(--fk-blue)',
                      fontWeight: '600',
                    }}
                  >
                    T&amp;C
                  </a>
                </span>
              </div>

              <div className="fk-offer-row">
                <Tag
                  size={15}
                  className="fk-offer-icon"
                />

                <span>
                  <strong>Partner Offer:</strong>{' '}
                  Sign up for ShopKart Pay Later &
                  get ₹500 shopping voucher{' '}
                  <a
                    href="#tnc"
                    style={{
                      color: 'var(--fk-blue)',
                      fontWeight: '600',
                    }}
                  >
                    T&amp;C
                  </a>
                </span>
              </div>

            </div>

            {/* Delivery */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                margin: '20px 0',
                borderBottom:
                  '1px solid var(--border-subtle)',
                paddingBottom: '16px',
                flexWrap: 'wrap',
              }}
            >
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  color: 'var(--text-secondary)',
                  minWidth: '70px',
                }}
              >
                Delivery
              </div>

              <form
                onSubmit={handlePincodeCheck}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    borderBottom:
                      '2px solid var(--fk-blue)',
                    padding: '2px 4px',
                  }}
                >
                  <MapPin
                    size={14}
                    color="var(--fk-blue)"
                  />

                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={e =>
                      setPincode(e.target.value)
                    }
                    style={{
                      width: '80px',
                      border: 'none',
                      fontWeight: '700',
                      fontSize: '13px',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    color: 'var(--fk-blue)',
                    fontWeight: '700',
                    fontSize: '13px',
                  }}
                >
                  Check
                </button>
              </form>

              <div
                style={{
                  fontSize: '13px',
                  color: 'var(--text-primary)',
                  fontWeight: '600',
                }}
              >
                {pincodeStatus}
              </div>
            </div>

            {/* Services */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(3, 1fr)',
                gap: '10px',
                margin: '20px 0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  color:
                    'var(--text-secondary)',
                }}
              >
                <RotateCcw
                  size={18}
                  color="var(--fk-blue)"
                />

                <span>
                  7 Days Replacement Policy
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  color:
                    'var(--text-secondary)',
                }}
              >
                <Truck
                  size={18}
                  color="var(--fk-green)"
                />

                <span>
                  Cash on Delivery Available
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  color:
                    'var(--text-secondary)',
                }}
              >
                <ShieldCheck
                  size={18}
                  color="var(--fk-yellow-btn)"
                />

                <span>
                  ShopKart Assured Guarantee
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div style={{ margin: '24px 0' }}>
              <h3
                style={{
                  fontSize: '15px',
                  fontWeight: '700',
                  marginBottom: '10px',
                }}
              >
                Product Highlights:
              </h3>

              <ul
                style={{
                  listStyle: 'disc',
                  paddingLeft: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '13px',
                  color:
                    'var(--text-secondary)',
                }}
              >
                {product.features?.map(
                  (feat, idx) => (
                    <li key={idx}>
                      <span
                        style={{
                          color:
                            'var(--text-primary)',
                        }}
                      >
                        {feat}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Specifications */}
            <div
              style={{
                margin: '24px 0',
                borderTop:
                  '1px solid var(--border-subtle)',
                paddingTop: '16px',
              }}
            >
              <h3
                style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  marginBottom: '12px',
                }}
              >
                Specifications
              </h3>

              <table
                style={{
                  width: '100%',
                  borderCollapse:
                    'collapse',
                  fontSize: '13px',
                }}
              >
                <tbody>
                  {Object.entries(
                    product.specs || {}
                  ).map(([key, val]) => (
                    <tr
                      key={key}
                      style={{
                        borderBottom:
                          '1px solid var(--border-subtle)',
                      }}
                    >
                      <td
                        style={{
                          padding:
                            '8px 12px',
                          color:
                            'var(--text-secondary)',
                          width: '35%',
                        }}
                      >
                        {key}
                      </td>

                      <td
                        style={{
                          padding:
                            '8px 12px',
                          fontWeight: '600',
                          color:
                            'var(--text-primary)',
                        }}
                      >
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Reviews */}
            <div
              style={{
                margin: '30px 0',
                borderTop:
                  '1px solid var(--border-subtle)',
                paddingTop: '20px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent:
                    'space-between',
                  alignItems: 'center',
                  marginBottom: '16px',
                }}
              >
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: '700',
                  }}
                >
                  Ratings &amp; Reviews
                </h3>

                <div
                  className="fk-rating-badge"
                  style={{
                    padding: '4px 10px',
                    fontSize: '14px',
                  }}
                >
                  <span>
                    {product.rating} ★
                  </span>
                </div>
              </div>

              {/* Existing Reviews */}
              <div
                style={{
                  display: 'flex',
                  flexDirection:
                    'column',
                  gap: '12px',
                  marginBottom: '24px',
                }}
              >
                {product.reviews?.map(
                  rev => (
                    <div
                      key={rev.id}
                      style={{
                        padding: '12px',
                        background:
                          'var(--bg-tertiary)',
                        borderRadius: '4px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems:
                            'center',
                          gap: '8px',
                          marginBottom:
                            '4px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div
                          className="fk-rating-badge"
                          style={{
                            padding:
                              '1px 5px',
                            fontSize:
                              '11px',
                          }}
                        >
                          <span>
                            {rev.rating} ★
                          </span>
                        </div>

                        <strong
                          style={{
                            fontSize:
                              '13px',
                          }}
                        >
                          {rev.author}
                        </strong>

                        {rev.verified && (
                          <span
                            style={{
                              fontSize:
                                '11px',
                              color:
                                'var(--fk-green)',
                              fontWeight:
                                '700',
                            }}
                          >
                            ✓ Certified Buyer
                          </span>
                        )}

                        <span
                          style={{
                            fontSize:
                              '11px',
                            color:
                              'var(--text-muted)',
                            marginLeft:
                              'auto',
                          }}
                        >
                          {rev.date}
                        </span>
                      </div>

                      <p
                        style={{
                          fontSize:
                            '13px',
                          color:
                            'var(--text-secondary)',
                          marginTop:
                            '4px',
                        }}
                      >
                        "{rev.comment}"
                      </p>
                    </div>
                  )
                )}
              </div>

              {/* Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                style={{
                  background:
                    'var(--bg-tertiary)',
                  padding: '16px',
                  borderRadius: '4px',
                }}
              >
                <h4
                  style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    marginBottom:
                      '10px',
                  }}
                >
                  Rate &amp; Review this
                  product
                </h4>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      '1fr 1fr',
                    gap: '12px',
                    marginBottom:
                      '10px',
                  }}
                >
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={reviewAuthor}
                    onChange={e =>
                      setReviewAuthor(
                        e.target.value
                      )
                    }
                    style={{
                      padding:
                        '8px 12px',
                      border:
                        '1px solid var(--border-divider)',
                      borderRadius: '2px',
                      background:
                        'var(--bg-card)',
                      fontSize:
                        '13px',
                    }}
                    required
                  />

                  <select
                    value={reviewRating}
                    onChange={e =>
                      setReviewRating(
                        Number(
                          e.target.value
                        )
                      )
                    }
                    style={{
                      padding:
                        '8px 12px',
                      border:
                        '1px solid var(--border-divider)',
                      borderRadius: '2px',
                      background:
                        'var(--bg-card)',
                      fontSize:
                        '13px',
                    }}
                  >
                    <option value={5}>
                      5 Stars (Excellent)
                    </option>

                    <option value={4}>
                      4 Stars (Very Good)
                    </option>

                    <option value={3}>
                      3 Stars (Good)
                    </option>

                    <option value={2}>
                      2 Stars (Fair)
                    </option>

                    <option value={1}>
                      1 Star (Poor)
                    </option>
                  </select>
                </div>

                <textarea
                  rows={3}
                  placeholder="Share details of your experience with this item..."
                  value={reviewComment}
                  onChange={e =>
                    setReviewComment(
                      e.target.value
                    )
                  }
                  style={{
                    width: '100%',
                    padding:
                      '8px 12px',
                    border:
                      '1px solid var(--border-divider)',
                    borderRadius: '2px',
                    background:
                      'var(--bg-card)',
                    fontSize:
                      '13px',
                    marginBottom:
                      '10px',
                  }}
                  required
                />

                <button
                  type="submit"
                  className="btn btn-fk-blue"
                  style={{
                    width: '100%',
                  }}
                >
                  <Send size={14} />
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      {relatedProducts.length > 0 && (
        <div
          style={{
            marginBottom: '40px',
          }}
        >
          <h2
            style={{
              fontSize: '18px',
              fontWeight: '700',
              marginBottom: '14px',
            }}
          >
            Similar Products
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '10px',
            }}
          >
            {relatedProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                viewMode="grid"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};