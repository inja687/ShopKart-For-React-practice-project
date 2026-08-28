import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import {
  ShoppingBag,
  HelpCircle,
  Award,
  CreditCard,
  Gift,
  HelpCircle as Help,
  Briefcase,
  Star,
} from 'lucide-react';

export const Footer = () => {
  const navigate = useNavigate();
  const { setSelectedCategory, addToast } = useShop();

  const handleCategoryClick = catId => {
    setSelectedCategory(catId);
    navigate('/');
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="fk-footer">
      <div className="site-container">
        <div className="fk-footer-grid">
          {/* ABOUT */}
          <div className="fk-footer-col">
            <h4>ABOUT</h4>
            <ul className="fk-footer-links">
              <li><a href="#about" onClick={e => { e.preventDefault(); addToast('ShopKart — India’s leading shopping experience', 'info'); }}>About Us</a></li>
              <li><a href="#contact" onClick={e => { e.preventDefault(); addToast('Contact us at support@shopkart.in', 'info'); }}>Contact Us</a></li>
              <li><a href="#careers" onClick={e => { e.preventDefault(); addToast('Careers portal coming soon', 'info'); }}>Careers</a></li>
              <li><a href="#stories" onClick={e => { e.preventDefault(); addToast('ShopKart Stories & Tech Blog', 'info'); }}>ShopKart Stories</a></li>
              <li><a href="#corporate" onClick={e => { e.preventDefault(); addToast('Corporate Information', 'info'); }}>Corporate Information</a></li>
            </ul>
          </div>

          {/* HELP */}
          <div className="fk-footer-col">
            <h4>HELP</h4>
            <ul className="fk-footer-links">
              <li><a href="#payments" onClick={e => { e.preventDefault(); addToast('We accept UPI, Cards, NetBanking & COD', 'info'); }}>Payments</a></li>
              <li><a href="#shipping" onClick={e => { e.preventDefault(); addToast('Free delivery on orders above ₹499', 'info'); }}>Shipping</a></li>
              <li><a href="#returns" onClick={e => { e.preventDefault(); addToast('7-day easy replacement policy', 'info'); }}>Cancellation &amp; Returns</a></li>
              <li><a href="#faq" onClick={e => { e.preventDefault(); addToast('FAQ & Customer Concierge active 24/7', 'info'); }}>FAQ</a></li>
            </ul>
          </div>

          {/* CONSUMER POLICY */}
          <div className="fk-footer-col">
            <h4>CONSUMER POLICY</h4>
            <ul className="fk-footer-links">
              <li><a href="#cancellation" onClick={e => { e.preventDefault(); addToast('No questions asked returns', 'info'); }}>Cancellation &amp; Returns</a></li>
              <li><a href="#terms" onClick={e => { e.preventDefault(); addToast('Terms of Use', 'info'); }}>Terms Of Use</a></li>
              <li><a href="#security" onClick={e => { e.preventDefault(); addToast('256-bit SSL encrypted transactions', 'info'); }}>Security</a></li>
              <li><a href="#privacy" onClick={e => { e.preventDefault(); addToast('Privacy Policy', 'info'); }}>Privacy</a></li>
              <li><a href="#sitemap" onClick={e => { e.preventDefault(); addToast('Sitemap', 'info'); }}>Sitemap</a></li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="fk-footer-col">
            <h4>SOCIAL</h4>
            <ul className="fk-footer-links">
              <li><a href="#fb" onClick={e => e.preventDefault()}>Facebook</a></li>
              <li><a href="#tw" onClick={e => e.preventDefault()}>Twitter / X</a></li>
              <li><a href="#yt" onClick={e => e.preventDefault()}>YouTube</a></li>
              <li><a href="#ig" onClick={e => e.preventDefault()}>Instagram</a></li>
            </ul>
          </div>

          {/* Mail Us / Office */}
          <div className="fk-footer-col" style={{ borderLeft: '1px solid #454d5e', paddingLeft: '24px' }}>
            <h4>Mail Us:</h4>
            <p style={{ color: '#ffffff', lineHeight: '1.6', fontSize: '12px' }}>
              ShopKart Internet Private Limited,<br />
              Buildings Alyssa, Begonia &amp; Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli Village,<br />
              Bengaluru, 560103, Karnataka, India<br />
              CIN: U51109KA2012PTC066107
            </p>
          </div>
        </div>

        {/* Bottom Feature Strip */}
        <div className="fk-footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--fk-yellow)', fontWeight: '700', fontSize: '13px' }}>
            <Briefcase size={16} />
            <span>Become a Seller</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--fk-yellow)', fontWeight: '700', fontSize: '13px' }}>
            <Star size={16} />
            <span>Advertise</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--fk-yellow)', fontWeight: '700', fontSize: '13px' }}>
            <Gift size={16} />
            <span>Gift Cards</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--fk-yellow)', fontWeight: '700', fontSize: '13px' }}>
            <Help size={16} />
            <span>Help Center</span>
          </div>

          <div style={{ color: '#878787', fontSize: '12px' }}>
            © 2026 ShopKart.com
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.85 }}>
            <span style={{ fontSize: '11px', color: '#878787' }}>Accepted Payments:</span>
            <span style={{ background: '#ffffff', color: '#172337', padding: '2px 6px', borderRadius: '2px', fontWeight: '800', fontSize: '10px' }}>RuPay</span>
            <span style={{ background: '#ffffff', color: '#172337', padding: '2px 6px', borderRadius: '2px', fontWeight: '800', fontSize: '10px' }}>UPI</span>
            <span style={{ background: '#ffffff', color: '#172337', padding: '2px 6px', borderRadius: '2px', fontWeight: '800', fontSize: '10px' }}>VISA</span>
            <span style={{ background: '#ffffff', color: '#172337', padding: '2px 6px', borderRadius: '2px', fontWeight: '800', fontSize: '10px' }}>MasterCard</span>
            <span style={{ background: '#ffffff', color: '#172337', padding: '2px 6px', borderRadius: '2px', fontWeight: '800', fontSize: '10px' }}>COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
