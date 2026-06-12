'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { Star, Award, Calendar, ArrowRight } from 'lucide-react';

const DEFAULT_TRAINERS = [
  { name: 'Rahul Fitness',  specialty: 'Strength & Conditioning',  exp: '10 years', rating: 4.9, clients: 48,  color: '#7C3AED', avatar: 'R', tags: ['Weight Training','HIIT','Powerlifting'],     image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400' },
  { name: 'Vikram Sharma',  specialty: 'Yoga & Flexibility',       exp: '8 years',  rating: 4.8, clients: 35,  color: '#EC4899', avatar: 'V', tags: ['Hatha Yoga','Pilates','Meditation'],          image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400' },
  { name: 'Anjali Kapoor',  specialty: 'Cardio & Endurance',       exp: '6 years',  rating: 4.9, clients: 52,  color: '#10B981', avatar: 'A', tags: ['Running','Cycling','CrossFit'],               image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400' },
  { name: 'Dev Malhotra',   specialty: 'Bodybuilding & Nutrition',  exp: '12 years', rating: 5.0, clients: 60,  color: '#F59E0B', avatar: 'D', tags: ['Hypertrophy','Cutting','Bulking'],            image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400' },
  { name: 'Pooja Mehta',    specialty: 'Zumba & Dance Fitness',    exp: '5 years',  rating: 4.7, clients: 40,  color: '#EF4444', avatar: 'P', tags: ['Zumba','Aerobics','Dance'],                   image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&q=80&w=400' },
  { name: 'Arjun Singh',    specialty: 'MMA & Functional Fitness', exp: '9 years',  rating: 4.8, clients: 30,  color: '#06B6D4', avatar: 'A', tags: ['MMA','Boxing','Functional'],                  image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=400' },
];

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/trainers')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.trainers && data.trainers.length > 0) {
          const formatted = data.trainers.map((t: any) => ({
            ...t,
            avatar: t.name ? t.name.charAt(0).toUpperCase() : 'T'
          }));
          setTrainers([...formatted, ...DEFAULT_TRAINERS]);
        } else {
          setTrainers(DEFAULT_TRAINERS);
        }
      })
      .catch((err) => {
        console.error('Error fetching trainers:', err);
        setTrainers(DEFAULT_TRAINERS);
      });
  }, []);
  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 50%, #f8ebf3 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* Hero */}
      <div className="tr-hero" style={{ display: 'flex', minHeight: '55vh', paddingTop: 80 }}>
        <div className="tr-hero-img" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover', backgroundPosition: 'center',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent, rgba(253,251,251,1))' }} />
        </div>
        <div className="tr-hero-content" style={{ flex: 1.2, padding: '80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(124,58,237,0.06) 0%, rgba(236,72,153,0.08) 100%)' }}>
          <div style={{ display: 'inline-flex', marginBottom: 20, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', padding: '8px 16px', borderRadius: 20, fontWeight: 700, fontSize: 14, width: 'fit-content', border: '1px solid rgba(124,58,237,0.2)' }}>
            Our Certified Trainers
          </div>
          <h1 style={{ fontFamily: 'cursive', fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#1E1B4B', marginBottom: 20, lineHeight: 1.2 }}>
            Train with<br />India&apos;s Best
          </h1>
          <p style={{ color: '#6B7280', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', maxWidth: 480, marginBottom: 36, lineHeight: 1.8 }}>
            Train with India&apos;s best certified fitness professionals — in-person or online. Reach your peak with expert guidance.
          </p>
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
              Book a Session <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </div>

      {/* Trainers Grid */}
      <section style={{ padding: '80px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
            Meet Our <span style={{ background: 'linear-gradient(135deg, #7C3AED, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Expert Trainers</span>
          </h2>
          <p style={{ color: '#6B7280', fontSize: 17, maxWidth: 500, margin: '0 auto' }}>Certified professionals dedicated to your fitness transformation</p>
        </div>
        <div style={{ maxHeight: '925px', overflowY: 'auto', scrollBehavior: 'smooth', paddingRight: '10px', paddingBottom: '20px' }}>
          <div className="tr-grid">
            {trainers.map((t: any) => (
              <div key={t.name} style={{
                background: '#fff', borderRadius: 24, overflow: 'hidden',
                boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
                border: '1px solid rgba(124,58,237,0.08)',
                transition: 'all 0.35s ease',
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${t.color}22`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.07)'; }}
              >
                <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                  <img src={t.image} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${t.color}60, transparent)` }} />
                </div>
                <div style={{ padding: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                    <div style={{ width: 52, height: 52, borderRadius: '50%', background: `linear-gradient(135deg,${t.color},${t.color}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: '#fff', flexShrink: 0 }}>{t.avatar}</div>
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 3, color: '#1E1B4B' }}>{t.name}</h3>
                      <div style={{ fontSize: 13, color: t.color, fontWeight: 600 }}>{t.specialty}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 16, marginBottom: 14, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Star size={14} color="#F59E0B" fill="#F59E0B" />
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#1E1B4B' }}>{t.rating}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Award size={14} color="#9CA3AF" />
                      <span style={{ fontSize: 13, color: '#6B7280' }}>{t.exp}</span>
                    </div>
                    <div style={{ fontSize: 13, color: '#6B7280' }}>{t.clients} clients</div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                    {t.tags.map((tag: string) => (
                      <span key={tag} style={{ padding: '4px 12px', background: `${t.color}15`, color: t.color, borderRadius: 50, fontSize: 11, fontWeight: 700, border: `1px solid ${t.color}30` }}>{tag}</span>
                    ))}
                  </div>
                  <Link href="/auth/register">
                    <button style={{ width: '100%', padding: '12px', borderRadius: 12, border: 'none', cursor: 'pointer', background: `linear-gradient(135deg,${t.color},${t.color}cc)`, color: 'white', fontWeight: 700, fontSize: 13, fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'opacity 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                    >
                      <Calendar size={14} /> Book Session
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        /* Trainers grid */
        .tr-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 28px;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .tr-hero-content { padding: 50px 36px !important; }
          .tr-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .tr-hero { flex-direction: column !important; min-height: unset !important; }
          .tr-hero-img  { height: 220px; flex: unset !important; }
          .tr-hero-content { flex: unset !important; padding: 32px 20px !important; }
          .tr-grid { grid-template-columns: 1fr; gap: 16px; }
        }
      `}</style>
    </div>
  );
}
