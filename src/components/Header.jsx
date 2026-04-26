import React from 'react';

function Header() {
  return (
    <header style={{ padding: '24px 0', backgroundColor: 'var(--bg-color)' }}>
      <div className="container flex justify-between items-center">
        <div className="logo" style={{ fontSize: '28px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.04em' }}>
          <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--secondary)', borderRadius: '50%', position: 'relative' }}>
             <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'var(--primary)', fontSize: '18px' }}>✿</span>
          </div>
          Olive
        </div>
        <nav className="flex items-center" style={{ gap: '32px' }}>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <a href="#solutions" style={{ fontWeight: '500', color: 'var(--text-main)' }}>Solutions</a>
            <a href="#features" style={{ fontWeight: '500', color: 'var(--text-main)' }}>Features</a>
            <a href="#pricing" style={{ fontWeight: '500', color: 'var(--text-main)' }}>Pricing</a>
            <a href="/restaurants" style={{ fontWeight: '500', color: 'var(--text-main)' }}>Restaurants</a>
            <a href="/foods" style={{ fontWeight: '500', color: 'var(--text-main)' }}>Food</a>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <a href="#" className="btn btn-outline" style={{ padding: '8px 24px' }}>Sign in</a>
            <a href="#" className="btn btn-primary" style={{ padding: '8px 24px' }}>Get Olive</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
