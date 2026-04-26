import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col" style={{ gridColumn: 'span 2' }}>
            <div className="logo" style={{ fontSize: '28px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', letterSpacing: '-0.04em' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--secondary)', borderRadius: '50%', position: 'relative' }}>
                 <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'var(--primary)', fontSize: '18px' }}>✿</span>
              </div>
              Olive
            </div>
            <p style={{ color: 'var(--text-muted)', maxWidth: '300px' }}>Keep your family safe with Olive. Effortless food scanning, peace of mind for parents, healthy product recommendations.</p>
          </div>
          
          <div className="footer-col">
            <h4>Explore More Olive Tools</h4>
            <ul className="footer-links">
              <li><a href="/foods">Explore Foods</a></li>
              <li><a href="/allergy-scanner-app">Allergy Scanner App</a></li>
              <li><a href="/gluten-free-scanner">Gluten Free Scanner</a></li>
              <li><a href="/dairy-free-app">Dairy Free App</a></li>
              <li><a href="/food-ingredient-checker">Food Ingredient Checker</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>About</h4>
            <ul className="footer-links">
              <li><a href="/blogs">Blog</a></li>
              <li><a href="/support">Email us</a></li>
              <li><a href="/support">Contact us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom flex justify-between items-center" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: '16px' }}>
          <p>© 2026 Olive Inc.</p>
          <div className="flex gap-4">
            <a href="/terms-of-service" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
            <a href="/privacy-policy" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
            <a href="/refund-policy" style={{ color: 'var(--text-muted)' }}>Refund Policy</a>
            <a href="/medical-consent" style={{ color: 'var(--text-muted)' }}>Medical Consent</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
