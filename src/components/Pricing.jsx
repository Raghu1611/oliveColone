import React from 'react';
import { Check } from 'lucide-react';

function Pricing() {
  return (
    <section id="pricing" className="section" style={{ backgroundColor: 'var(--bg-color)' }}>
      <div className="container">
        <h2 className="section-title">Healthy Choices Honest Pricing</h2>
        <p className="section-subtitle">100% Independent. Always. We never monetize through brand deals, affiliate links, or ads.</p>
        
        <div className="pricing-grid">
          {/* Monthly */}
          <div className="pricing-card">
            <div className="pricing-header">
              <h3 className="pricing-title">Monthly</h3>
              <div className="pricing-price">$4.99<span style={{ fontSize: '18px', color: 'var(--text-muted)', fontWeight: '500', letterSpacing: '0' }}>/mo</span></div>
            </div>
            <ul className="pricing-features">
              <li><Check size={20} color="var(--primary)" /> Unlimited Scans</li>
              <li><Check size={20} color="var(--primary)" /> Unlimited Database Searches</li>
              <li><Check size={20} color="var(--primary)" /> Comprehensive Lab-Testing Data</li>
            </ul>
            <button className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--primary)', borderWidth: '2px', color: 'var(--primary)', fontWeight: '700' }}>Subscribe</button>
          </div>

          {/* Yearly */}
          <div className="pricing-card popular">
            <div className="popular-badge">SAVE 60%</div>
            <div className="pricing-header">
              <h3 className="pricing-title">Yearly</h3>
              <div className="pricing-price">$24.99<span style={{ fontSize: '18px', color: 'var(--text-muted)', fontWeight: '500', letterSpacing: '0' }}>/yr</span></div>
            </div>
            <ul className="pricing-features">
              <li><Check size={20} color="var(--primary)" /> Everything in monthly plan</li>
              <li><Check size={20} color="var(--primary)" /> Get 7 months free</li>
              <li><Check size={20} color="var(--primary)" /> 60% Savings</li>
            </ul>
            <button className="btn btn-primary" style={{ width: '100%', fontWeight: '700' }}>Subscribe</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
