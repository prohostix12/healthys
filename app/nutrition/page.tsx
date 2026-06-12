'use client';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const services = [
  { 
    title: 'Pregnancy Nutrition',       
    desc: 'Pre & post pregnancy personalised meal plans crafted by certified nutritionists to support mother and child health.', 
    features: ['Trimester-wise meal plans', 'Iron & Folate tracking', 'Weight monitoring', 'Lactation diet'], 
    href: '/nutrition/pregnancy',
    image: 'https://images.unsplash.com/photo-1558231221-12c4ea5a1908?auto=format&fit=crop&q=80&w=800'
  },
  { 
    title: 'Diabetic Nutrition',        
    desc: 'Blood-sugar friendly meal plans designed for diabetic lifestyles to help manage glucose levels naturally.', 
    features: ['Glycemic index meals', 'Carb counting tools', 'Doctor collaboration', 'Lab report analysis'], 
    href: '/nutrition/assessment',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800'
  },
  { 
    title: 'PCOD / PCOS Nutrition',     
    desc: 'Hormone-balancing nutrition plans and lifestyle guidance for women with PCOD and PCOS conditions.', 
    features: ['Hormone-balancing foods', 'Anti-inflammatory diet', 'Cycle tracking', 'Stress management'], 
    href: '/nutrition/assessment',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },
  { 
    title: 'Vegan Nutrition',           
    desc: 'Complete plant-based programs tailored to ensure you get all essential nutrients on a vegan lifestyle.', 
    features: ['B12 & protein tracking', 'Plant protein sources', 'Supplement guidance', 'Ethical eating'], 
    href: '/nutrition/healthy-lifestyle',
    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=800'
  },
  { 
    title: 'Bodybuilding Nutrition',    
    desc: 'High-performance meal plans for serious athletes and bodybuilders to maximise muscle gain and performance.', 
    features: ['Macro split plans', 'Pre/post workout meals', 'Supplement stack', 'Recovery nutrition'], 
    href: '/nutrition/bodybuilding',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
  },
  { 
    title: 'Weight Management',         
    desc: 'Science-backed weight loss and weight gain programs with sustainable, lifestyle-based approaches.', 
    features: ['Calorie deficit planning', 'Metabolic rate analysis', 'Progress tracking', 'Cheat meal strategy'], 
    href: '/nutrition/weightloss',
    image: 'https://images.unsplash.com/photo-1498837167373-63b7e77a2d04?auto=format&fit=crop&q=80&w=800'
  },
];

export default function NutritionPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Navbar />

      {/* Hero Section */}
      <div className="nut-hero" style={{ display: 'flex', minHeight: '80vh', paddingTop: 80 }}>
        <div className="nut-hero-img" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover', backgroundPosition: 'left',
          }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 60, background: 'linear-gradient(to right, transparent, rgba(253,251,251,1))' }} />
        </div>

        <div className="nut-hero-content" style={{ flex: 1.2, padding: '80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(211,164,185,0.1) 0%, rgba(174,180,210,0.3) 100%)' }}>
          <div className="badge" style={{ display: 'inline-flex', marginBottom: 20, background: '#fff', color: '#7C3AED', padding: '8px 16px', borderRadius: 20, fontWeight: 700, fontSize: 14, boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            Expert Nutrition Services
          </div>
          <h1 style={{ fontFamily: 'cursive', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#333', marginBottom: '24px', lineHeight: 1.2 }}>
            You are looking for---
          </h1>
          <p style={{ color: '#555', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', maxWidth: 600, marginBottom: '40px', lineHeight: 1.8 }}>
            Personalised nutrition consulting by certified experts — tailored to your unique health conditions and goals.
          </p>
          <Link href="/nutrition/assessment">
            <button style={{
              padding: '16px 40px', fontSize: '1.1rem', fontWeight: 700,
              background: 'linear-gradient(135deg, #7C3AED, #EC4899)', color: '#fff',
              border: 'none', borderRadius: 30, cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(236,72,153,0.3)',
              display: 'inline-flex', alignItems: 'center', gap: 10,
              transition: 'transform 0.2s'
            }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Take Free Assessment <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </div>

      {/* Services List Section */}
      <section style={{ padding: '80px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {services.map((s, index) => {
            const isHovered = hoveredIndex === index;
            const isEven = index % 2 === 0;
            return (
              <div
                key={s.title}
                className="nut-service-row"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  display: 'flex',
                  flexDirection: isEven ? 'row' : 'row-reverse',
                  background: '#fff',
                  borderRadius: 30,
                  overflow: 'hidden',
                  boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.1)' : '0 10px 30px rgba(0,0,0,0.05)',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                  cursor: 'pointer',
                }}
              >
                {/* Image Side */}
                <div style={{ flex: 1, position: 'relative', minHeight: 300, overflow: 'hidden' }}>
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url("${s.image}")`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    transition: 'transform 0.6s ease',
                    transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                  }} />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: isEven
                      ? 'linear-gradient(to right, transparent, rgba(255,255,255,1))'
                      : 'linear-gradient(to left, transparent, rgba(255,255,255,1))',
                  }} />
                </div>

                {/* Content Side */}
                <div className="nut-service-content" style={{ flex: 1, padding: '40px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h2 style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)', fontWeight: 800, color: '#333', marginBottom: 16 }}>
                    {s.title}
                  </h2>
                  <p style={{ color: '#666', fontSize: '1rem', lineHeight: 1.7, marginBottom: 24 }}>{s.desc}</p>
                  <div className="nut-features-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: 32 }}>
                    {s.features.map((f, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle size={16} color="#7C3AED" />
                        <span style={{ fontSize: '0.95rem', color: '#444', fontWeight: 500 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link href={s.href} style={{ textDecoration: 'none' }}>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      color: isHovered ? '#EC4899' : '#7C3AED',
                      fontSize: '1.1rem', fontWeight: 700, transition: 'color 0.3s',
                    }}>
                      Learn More <ArrowRight size={18} style={{ transform: isHovered ? 'translateX(5px)' : 'translateX(0)', transition: 'transform 0.3s' }} />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Floating Robot Icon */}
      <div style={{ position: 'fixed', bottom: 30, right: 30, width: 80, height: 80, background: '#fff', borderRadius: '50%', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, animation: 'bounce 2s infinite' }}>
        <div style={{ textAlign: 'center', fontSize: 10, fontWeight: 900, color: '#333' }}>🤖<br />HELLO</div>
      </div>

      <Footer />

      <style>{`
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

        /* Tablet */
        @media (max-width: 1024px) {
          .nut-hero-content   { padding: 50px 36px !important; }
          .nut-service-content { padding: 32px 36px !important; }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .nut-hero { flex-direction: column !important; min-height: unset !important; }
          .nut-hero-img { height: 240px; flex: unset !important; }
          .nut-hero-content { flex: unset !important; padding: 32px 20px !important; }

          .nut-service-row { flex-direction: column !important; }
          .nut-service-row > div:first-child { min-height: 200px !important; }
          .nut-service-content { padding: 28px 24px !important; }
          .nut-features-grid { grid-template-columns: 1fr !important; gap: 8px !important; }
        }
      `}</style>
    </div>
  );
}
