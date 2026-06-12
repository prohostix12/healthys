'use client';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { useState, useEffect } from 'react';

/* ── Star SVG helper ─────────────────────────────────────── */
const StarSvg = ({ color, id }: { color: string; id: string }) => (
  <svg width="46" height="46" viewBox="0 0 24 24" style={{ filter: 'drop-shadow(0px 3px 6px rgba(0,0,0,0.15))' }}>
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity="0.7" />
        <stop offset="100%" stopColor={color} />
      </linearGradient>
    </defs>
    <path fill={`url(#${id})`} d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.209l8.2-1.191L12 .587z" />
  </svg>
);

/* ── Static fallback (shown while DB loads or if empty) ─── */
const staticPlans = [
  { _id: 's1', name: 'Bronze Plan', price: 'FREE', starLabel: 'BRONZE', starColor: '#8C4F1B',
    features: ['Step Counter / Pedometer','Food Tracker / Calorie Counter','Water Intake Tracker','Sleep Tracker','Location Tracker','Heart Rate Monitors','Community Platform'], isActive: true, sortOrder: 0 },
  { _id: 's2', name: 'Silver Plan', price: '$100', starLabel: 'SILVER', starColor: '#6B7280',
    features: ['Personal coach','Community platform','Shopping assistance','Match the people who','are on same journey and','challenges','+ Bronze services'], isActive: true, sortOrder: 1 },
  { _id: 's3', name: 'Platinum Plan', price: '$150', starLabel: 'PLATINUM', starColor: '#788291',
    features: ['Advanced personal coach','Shoe, tshirt and track','In app recipe book','Supplements','+ silver services','+ bronze services'], isActive: true, sortOrder: 2 },
  { _id: 's4', name: 'Gold Plan', price: '$200', starLabel: 'GOLD', starColor: '#D97706',
    features: ['Personal coach','Wearable device','(Smart watch)','Medals and rewards','+ Silver','+ bronze'], isActive: true, sortOrder: 3 },
];

export default function MembershipPage() {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);
  const [plans, setPlans] = useState(staticPlans);

  useEffect(() => {
    fetch('/api/memberships')
      .then(r => r.json())
      .then(d => { if (d.success && d.memberships?.length > 0) setPlans(d.memberships); })
      .catch(() => {/* keep static fallback */});
  }, []);

  return (
    <div style={{ background: '#B5A0C9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Main Lavender Wrapper Section */}
      <section style={{
        flex: 1,
        position: 'relative',
        overflow: 'hidden',
        padding: '140px 24px 80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Backdrop Accents */}
        <div style={{
          position: 'absolute', top: '-15%', left: '10%',
          width: '600px', height: '600px',
          background: 'rgba(255,255,255,0.06)', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 1
        }}></div>
        <div style={{
          position: 'absolute', bottom: '-10%', right: '5%',
          width: '700px', height: '700px',
          background: 'rgba(255,255,255,0.04)', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 1
        }}></div>

        {/* Title Header */}
        <div style={{ textAlign: 'center', marginBottom: '70px', position: 'relative', zIndex: 2 }}>
          <span style={{ position: 'absolute', left: '-50px', top: '15px', color: 'rgba(255,255,255,0.8)', fontSize: '28px', pointerEvents: 'none' }}>✦</span>
          <h2 style={{ color: 'white', margin: 0, lineHeight: '1.1', textAlign: 'center' }}>
            <span style={{
              fontFamily: "'Alex Brush', cursive",
              fontSize: '4.8rem',
              fontWeight: '400',
              display: 'block',
              marginBottom: '-25px'
            }}>We Offers</span>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '3.6rem',
              fontWeight: '300',
              letterSpacing: '1px',
            }}>Our Package</span>
          </h2>
          <span style={{ position: 'absolute', right: '-50px', bottom: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '28px', pointerEvents: 'none' }}>✦</span>
        </div>

        {/* Pricing Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '30px',
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          {plans.map((plan, index) => {
            const isHovered = hoveredPlan === index;
            return (
              <div
                key={plan._id}
                onMouseEnter={() => setHoveredPlan(index)}
                onMouseLeave={() => setHoveredPlan(null)}
                style={{
                  background: '#F1EBE3',
                  borderRadius: '32px',
                  padding: '60px 24px 32px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  boxShadow: isHovered
                    ? '0 30px 60px rgba(0,0,0,0.25), 0 4px 15px rgba(255,255,255,0.1)'
                    : '0 15px 35px rgba(0,0,0,0.15)',
                  minHeight: '650px',
                  justifyContent: 'space-between',
                  transition: 'transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.4s ease',
                  transform: isHovered ? 'translateY(-12px) scale(1.015)' : 'translateY(0)',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}
              >
                {/* Ribbon badge for Free plan */}
                {plan.price === 'FREE' && (
                  <div style={{
                    position: 'absolute', top: '-15px', left: '20px',
                    width: '34px', height: '75px', background: '#8F3E97', color: 'white',
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 86%, 0 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)', zIndex: 10
                  }}>
                    <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: '11px', fontWeight: 800, letterSpacing: '1px', fontFamily: "'Outfit', sans-serif" }}>FREE</span>
                  </div>
                )}

                {/* Price Badge */}
                <div style={{
                  position: 'absolute', top: '-20px',
                  left: plan.price === 'FREE' ? '64px' : '24px',
                  background: '#6C5F57', color: '#F1EBE3',
                  fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', fontWeight: 500,
                  padding: '4px 22px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  minWidth: '85px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>{plan.price !== 'FREE' ? plan.price : ''}</div>

                {/* Plan Name */}
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '32px', fontWeight: '500', color: '#6C5F57', marginTop: '10px', marginBottom: '32px', textAlign: 'center' }}>{plan.name}</h3>

                {/* Features List */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', marginBottom: '24px' }}>
                  {plan.features.map((feature, i) => (
                    <div key={i} style={{ fontFamily: "'Outfit', sans-serif", fontSize: '14.5px', color: '#6C5F57', textAlign: 'center', marginBottom: '16px', fontWeight: '500', lineHeight: '1.4' }}>{feature}</div>
                  ))}
                </div>

                {/* Star & Label */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginTop: 'auto' }}>
                  <StarSvg color={plan.starColor} id={`star-${plan._id}`} />
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', fontWeight: '800', letterSpacing: '2.5px', color: plan.starColor, marginTop: '12px', marginBottom: '24px' }}>{plan.starLabel}</span>

                  {/* CTA Button */}
                  <Link href="/auth/register" style={{ width: '100%', textDecoration: 'none' }}>
                    <button style={{ width: '100%', padding: '12px', background: '#6C5F57', color: '#F1EBE3', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'Outfit', sans-serif", boxShadow: '0 4px 12px rgba(108,95,87,0.2)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                      Get Started
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Floating Robot */}
      <div style={{
        position: 'fixed', bottom: 30, right: 30, width: 72, height: 72,
        background: '#fff', borderRadius: '50%',
        boxShadow: '0 10px 30px rgba(124,58,237,0.2)',
        border: '2px solid rgba(124,58,237,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 100, animation: 'bounce 2s infinite', cursor: 'pointer'
      }}>
        <div style={{ textAlign: 'center', fontSize: 10, fontWeight: 900, color: '#7C3AED', marginTop: 16 }}>🤖<br />HELLO</div>
      </div>

      <Footer />

      <style>{`
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
      `}</style>
    </div>
  );
}
