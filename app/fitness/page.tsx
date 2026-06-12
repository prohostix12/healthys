'use client';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { Dumbbell, Target, Flame, Trophy, Activity, Heart, ArrowRight, CheckCircle, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import PartnerLocations from '@/components/PartnerLocations/PartnerLocations';

const services = [
  {
    icon: Dumbbell, color: '#7C3AED',
    title: 'Personal Training',
    desc: 'One-on-one fitness coaching tailored to your body type, goals, and schedule, led by certified elite trainers.',
    features: ['Custom workout scheduling', 'Form correction feedback', '1-on-1 video check-ins', 'Progressive overload tracking'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
  },
  {
    icon: Target, color: '#EC4899',
    title: 'Strength & Bodybuilding',
    desc: 'Hypertrophy and strength programs built around evidence-based coaching to maximize muscle growth and lifting power.',
    features: ['Powerlifting & bench prep', 'Muscle hypertrophy programs', 'Supplement advice stack', 'Custom macronutrient splits'],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800',
  },
  {
    icon: Flame, color: '#EF4444',
    title: 'HIIT & Fat Loss',
    desc: 'High-intensity interval training designed to kickstart your metabolism, burn fat, and build cardiovascular endurance.',
    features: ['Stamina-building intervals', 'Heart-rate zone workouts', 'Calorie-burn trackers', 'Home or gym modifications'],
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&q=80&w=800',
  },
  {
    icon: Heart, color: '#10B981',
    title: 'Yoga & Flexibility',
    desc: 'Guided meditation, postural correction, and deep flexibility training to balance your mind, body, and nervous system.',
    features: ['Hatha & Vinyasa flows', 'Breathing control sessions', 'Postural alignment tests', 'Mobility & joint health'],
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
  },
  {
    icon: Activity, color: '#06B6D4',
    title: 'Functional Fitness & MMA',
    desc: 'Athletic agility, bodyweight coordination, boxing, and functional training to improve real-world mobility.',
    features: ['Boxing & kickboxing drills', 'Core stabilization routines', 'Agility & reflex training', 'Low-impact modifications'],
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800',
  },
  {
    icon: Trophy, color: '#F59E0B',
    title: 'Zumba & Dance Fitness',
    desc: 'High-energy, rhythm-based aerobic dance workouts that keep cardio fun and exciting while burning maximum calories.',
    features: ['Rhythm & tempo tracking', 'Full-body cardio burns', 'Fun, community challenges', 'Low, medium & high intensity'],
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&q=80&w=800',
  },
];

export default function FitnessPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 50%, #f8ebf3 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* Hero Section */}
      <div className="fit-hero" style={{ display: 'flex', minHeight: '75vh', paddingTop: 80 }}>
        <div className="fit-hero-img" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover', backgroundPosition: 'center',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent, rgba(253,251,251,1))' }} />
        </div>
        <div className="fit-hero-content" style={{ flex: 1.2, padding: '80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(124,58,237,0.07) 0%, rgba(236,72,153,0.1) 100%)' }}>
          <div style={{ display: 'inline-flex', marginBottom: 20, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', padding: '8px 16px', borderRadius: 20, fontWeight: 700, fontSize: 14, width: 'fit-content', border: '1px solid rgba(124,58,237,0.2)' }}>
            Certified Fitness Programs
          </div>
          <h1 style={{ fontFamily: 'cursive', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#1E1B4B', marginBottom: 24, lineHeight: 1.2 }}>
            Train Smarter,<br />Live Stronger
          </h1>
          <p style={{ color: '#6B7280', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', maxWidth: 500, marginBottom: 36, lineHeight: 1.8 }}>
            Premium customized fitness and training plans designed by India&apos;s top certified personal trainers to match your goals.
          </p>
          <div className="fit-hero-btns" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link href="/auth/register">
              <button style={{
                padding: '16px 40px', fontSize: '1.1rem', fontWeight: 700,
                background: 'linear-gradient(135deg, #7C3AED, #EC4899)', color: '#fff',
                border: 'none', borderRadius: 30, cursor: 'pointer',
                boxShadow: '0 10px 25px rgba(124,58,237,0.3)',
                display: 'inline-flex', alignItems: 'center', gap: 10,
                transition: 'transform 0.2s', fontFamily: 'inherit',
              }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                Book a Free Session <ArrowRight size={20} />
              </button>
            </Link>
            <Link href="/trainers">
              <button style={{
                padding: '16px 32px', fontSize: '1rem', fontWeight: 700,
                background: '#fff', color: '#7C3AED',
                border: '2px solid rgba(124,58,237,0.3)', borderRadius: 30, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 8,
                transition: 'all 0.2s', fontFamily: 'inherit',
                boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#7C3AED'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#fff'; (e.currentTarget as HTMLButtonElement).style.color = '#7C3AED'; }}
              >
                Meet Trainers
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Services */}
      <section style={{ padding: '80px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', marginBottom: 16, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', padding: '6px 16px', borderRadius: 20, fontWeight: 700, fontSize: 13, border: '1px solid rgba(124,58,237,0.2)' }}>
            Our Programs
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
            Fitness Services <span style={{ background: 'linear-gradient(135deg,#7C3AED,#EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>We Offer</span>
          </h2>
          <p style={{ color: '#6B7280', fontSize: 17, maxWidth: 500, margin: '0 auto' }}>World-class programs designed to transform your body and mindset</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {services.map((s, index) => {
            const Icon = s.icon;
            const isHovered = hoveredIndex === index;
            const isEven = index % 2 === 0;
            return (
              <div
                key={s.title}
                className="fit-service-row"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  display: 'flex',
                  flexDirection: isEven ? 'row' : 'row-reverse',
                  background: '#fff',
                  borderRadius: 30,
                  overflow: 'hidden',
                  boxShadow: isHovered ? `0 25px 60px ${s.color}20` : '0 10px 30px rgba(0,0,0,0.06)',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  transform: isHovered ? 'scale(1.015)' : 'scale(1)',
                  border: isHovered ? `1px solid ${s.color}40` : '1px solid rgba(124,58,237,0.08)',
                  cursor: 'pointer',
                }}
              >
                {/* Image Side */}
                <div style={{ flex: 1, position: 'relative', minHeight: 280, overflow: 'hidden' }}>
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url("${s.image}")`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    transition: 'transform 0.6s ease',
                    transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                  }} />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: isEven
                      ? 'linear-gradient(to right, transparent, rgba(255,255,255,0.95))'
                      : 'linear-gradient(to left, transparent, rgba(255,255,255,0.95))',
                  }} />
                </div>

                {/* Content Side */}
                <div className="fit-service-content" style={{ flex: 1, padding: '44px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ width: 54, height: 54, borderRadius: 16, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                    <Icon size={26} color={s.color} />
                  </div>
                  <h2 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.85rem)', fontWeight: 800, color: '#1E1B4B', marginBottom: 12 }}>{s.title}</h2>
                  <p style={{ color: '#6B7280', fontSize: '1rem', lineHeight: 1.7, marginBottom: 20 }}>{s.desc}</p>
                  <div className="fit-features-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
                    {s.features.map((f) => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle size={14} color={s.color} />
                        <span style={{ fontSize: '0.9rem', color: '#4B5563', fontWeight: 500 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/trainers" style={{ textDecoration: 'none' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: isHovered ? s.color : '#6B7280', fontSize: '1rem', fontWeight: 700, transition: 'color 0.3s' }}>
                      Choose a Trainer <ArrowRight size={16} style={{ transform: isHovered ? 'translateX(5px)' : 'translateX(0)', transition: 'transform 0.3s' }} />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fitness Centres Section */}
      <PartnerLocations />

      {/* Floating Robot */}
      <div style={{ position: 'fixed', bottom: 30, right: 30, width: 72, height: 72, background: '#fff', borderRadius: '50%', boxShadow: '0 10px 30px rgba(124,58,237,0.2)', border: '2px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, animation: 'bounce 2s infinite', cursor: 'pointer' }}>
        <div style={{ textAlign: 'center', fontSize: 10, fontWeight: 900, color: '#7C3AED' }}>🤖<br />HELLO</div>
      </div>

      <Footer />

      <style>{`
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

        /* Tablet */
        @media (max-width: 1024px) {
          .fit-hero-content  { padding: 50px 36px !important; }
          .fit-service-content { padding: 32px 36px !important; }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .fit-hero { flex-direction: column !important; min-height: unset !important; }
          .fit-hero-img { height: 240px; flex: unset !important; }
          .fit-hero-content { flex: unset !important; padding: 32px 20px !important; }

          .fit-service-row {
            flex-direction: column !important;
          }
          .fit-service-row > div:first-child {
            min-height: 200px !important;
          }
          .fit-service-content { padding: 28px 24px !important; }
          .fit-features-grid { grid-template-columns: 1fr !important; }
        }

        @media (max-width: 480px) {
          .fit-hero-btns { flex-direction: column; }
          .fit-hero-btns a button { width: 100%; justify-content: center; }
        }
      `}</style>
    </div>
  );
}
