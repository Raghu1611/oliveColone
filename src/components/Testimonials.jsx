import React from 'react';

function Testimonials() {
  const testimonials = [
    {
      text: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry.",
      author: "Megan L."
    },
    {
      text: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy.",
      author: "Tina B."
    },
    {
      text: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly.",
      author: "Lila M."
    }
  ];

  return (
    <section className="section testimonials">
      <div className="container">
        <h2 className="section-title">Real Mothers, Real Results</h2>
        <p className="section-subtitle">Join thousands of satisfied parents who trust Olive to help them make healthier choices for their families.</p>
        
        <div className="testimonial-grid">
          {testimonials.map((test, idx) => (
            <div key={idx} className="testimonial-card">
              <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: '#FFD700', fontSize: '20px' }}>★</span>)}
              </div>
              <p className="testimonial-text">"{test.text}"</p>
              <p className="testimonial-author">— {test.author}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center" style={{ marginTop: '48px' }}>
          <a href="#" style={{ color: 'var(--white)', textDecoration: 'underline', fontWeight: '600' }}>Read all 3,147+ reviews</a>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
