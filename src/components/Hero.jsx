import React from 'react';
import { ArrowRight } from 'lucide-react';

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '8px', 
          backgroundColor: 'var(--white)', 
          color: 'var(--primary)', 
          padding: '8px 20px', 
          borderRadius: 'var(--radius-full)', 
          fontWeight: '600', 
          fontSize: '14px',
          marginBottom: '32px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <span style={{ color: 'var(--secondary)' }}>✿</span> Instantly Eliminate Harmful Ingredients
        </div>
        
        <h1>Your family's nutrition ally and powerful food scanner app</h1>
        
        <p>Join a supportive community of over 200,000 users, get expert-backed insights, and simplify food choices. Olive's database consists of over 1 million products, 10,000 healthy-fats restaurants, and independently lab-tested foods.</p>
        
        <div className="flex justify-center gap-4">
          <a href="#" className="btn btn-primary" style={{ padding: '16px 36px', fontSize: '18px' }}>
            Download for iOS <ArrowRight size={20} style={{ marginLeft: '8px' }} />
          </a>
        </div>
        
        <div className="hero-image">
          <img src="/hero_scanner_app.png" alt="Olive Scanner App Interface" style={{ borderRadius: '40px' }} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
