import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const FLIPKART_BANNERS = [
  {
    id: 1,
    category: 'electronics',
    title: 'Grand Electronics Fest',
    subtitle: 'Noise Cancelling Headphones, 4K Drones & Smartwatches',
    discountTag: 'Up to 70% OFF + Extra 10% on Bank Cards',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=85',
    ctaText: 'Shop Electronics',
  },
  {
    id: 2,
    category: 'fashion',
    title: 'Mega Fashion End of Season Sale',
    subtitle: 'Italian Leather Jackets, Sneakers, Hoodies & Sunglasses',
    discountTag: 'Min 50% - 80% OFF',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85',
    ctaText: 'Explore Fashion',
  },
  {
    id: 3,
    category: 'home',
    title: 'Home & Kitchen Bonanza',
    subtitle: 'Aroma Diffusers, Ambient Lighting, Ergonomic Chairs & Cookware',
    discountTag: 'Starting From ₹1,499 | Free Express Delivery',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    ctaText: 'Discover Home',
  },
];

export const HeroCarousel = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setSelectedCategory } = useShop();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % FLIPKART_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % FLIPKART_BANNERS.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + FLIPKART_BANNERS.length) % FLIPKART_BANNERS.length);
  };

  const slide = FLIPKART_BANNERS[currentSlide];

  const handleBannerClick = catId => {
    setSelectedCategory(catId);
    navigate('/');
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', marginBottom: '14px', borderRadius: '4px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
      <div
        onClick={() => handleBannerClick(slide.category)}
        style={{
          minHeight: '280px',
          backgroundImage: `linear-gradient(90deg, rgba(23, 35, 55, 0.92) 0%, rgba(23, 35, 55, 0.6) 50%, rgba(23, 35, 55, 0.1) 100%), url(${slide.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '30px 40px',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 229, 0, 0.2)', border: '1px solid var(--fk-yellow)', color: 'var(--fk-yellow)', padding: '3px 10px', borderRadius: '2px', fontSize: '11px', fontWeight: '800', width: 'fit-content', textTransform: 'uppercase', marginBottom: '12px' }}>
          <Sparkles size={12} />
          <span>{slide.discountTag}</span>
        </div>

        <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#ffffff', marginBottom: '8px', lineHeight: '1.2' }}>
          {slide.title}
        </h1>

        <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.85)', maxWidth: '500px', marginBottom: '20px' }}>
          {slide.subtitle}
        </p>

        <div>
          <button
            onClick={e => {
              e.stopPropagation();
              handleBannerClick(slide.category);
            }}
            className="btn btn-fk-yellow"
            style={{ padding: '8px 24px', fontSize: '14px' }}
          >
            {slide.ctaText}
          </button>
        </div>
      </div>

      {/* Nav Arrows */}
      <button
        onClick={e => {
          e.stopPropagation();
          prevSlide();
        }}
        className="btn-icon"
        style={{
          position: 'absolute',
          top: '50%',
          left: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(255, 255, 255, 0.9)',
          color: '#212121',
          width: '36px',
          height: '70px',
          borderRadius: '0 4px 4px 0',
        }}
        aria-label="Previous"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={e => {
          e.stopPropagation();
          nextSlide();
        }}
        className="btn-icon"
        style={{
          position: 'absolute',
          top: '50%',
          right: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(255, 255, 255, 0.9)',
          color: '#212121',
          width: '36px',
          height: '70px',
          borderRadius: '4px 0 0 4px',
        }}
        aria-label="Next"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
        {FLIPKART_BANNERS.map((_, idx) => (
          <div
            key={idx}
            onClick={e => {
              e.stopPropagation();
              setCurrentSlide(idx);
            }}
            style={{
              width: currentSlide === idx ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: currentSlide === idx ? '#ffffff' : 'rgba(255, 255, 255, 0.4)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
};
