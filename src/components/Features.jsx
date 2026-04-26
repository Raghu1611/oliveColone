import React from 'react';
import { Scan, ShieldCheck, PieChart, HeartPulse } from 'lucide-react';

function Features() {
  const features = [
    {
      icon: <Scan size={32} />,
      title: 'Scan & Detect',
      desc: 'When you open Olive simply scan the barcode to instantly detect product ingredients. Quickly see which items contain harmful substances.'
    },
    {
      icon: <ShieldCheck size={32} />,
      title: 'Data Analysis & Validation',
      desc: 'Our app compares product data with an up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients.'
    },
    {
      icon: <PieChart size={32} />,
      title: 'Actionable Insights',
      desc: 'Olive provides tailored insights and healthier product suggestions. We proactively flag harmful ingredients and offer personalized recommendations.'
    },
    {
      icon: <HeartPulse size={32} />,
      title: 'Achieve Nutritional Clarity',
      desc: 'We score products out of 100 based on additives, seedoils, processing level, and detected toxins. Designed by registered holistic health experts.'
    }
  ];

  return (
    <section id="features" className="section" style={{ backgroundColor: 'var(--white)' }}>
      <div className="container">
        <h2 className="section-title">Keep your family safe with Olive</h2>
        <p className="section-subtitle">Effortless food scanning, peace of mind for parents, and healthy product recommendations.</p>
        
        <div className="features-grid" style={{ marginBottom: '80px' }}>
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon" style={{ backgroundColor: 'var(--bg-color)', color: 'var(--primary)' }}>
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '60px', marginTop: '60px' }}>
          <div style={{ flex: 1 }}>
            <img src="/data_analysis_ui.png" alt="Data Analysis Dashboard" style={{ width: '100%', borderRadius: 'var(--radius-lg)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '40px', marginBottom: '24px', letterSpacing: '-0.02em', color: 'var(--text-main)' }}>Proactive Ingredient Filtering</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', gap: '16px' }}>
                <ShieldCheck color="var(--secondary)" size={28} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '18px' }}>Olive flags harmful additives and controversial ingredients before they become mainstream concerns.</span>
              </li>
              <li style={{ display: 'flex', gap: '16px' }}>
                <ShieldCheck color="var(--secondary)" size={28} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '18px' }}>Keeps you ahead of potential food safety concerns.</span>
              </li>
              <li style={{ display: 'flex', gap: '16px' }}>
                <ShieldCheck color="var(--secondary)" size={28} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '18px' }}>Gives busy parents the confidence to make safer food choices every time.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
