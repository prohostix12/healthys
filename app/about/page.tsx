'use client';

import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { Users, Target, Heart, Award, Leaf, CheckCircle } from 'lucide-react';

const team = [
  { name: 'Dr. Priya Sharma', role: 'Chief Nutritionist', exp: '12 yrs', avatar: 'P', color: '#EC4899', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400' },
  { name: 'Rahul Fitness',    role: 'Head Trainer',       exp: '10 yrs', avatar: 'R', color: '#7C3AED', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400' },
  { name: 'Dr. Anand Kumar',  role: 'Medical Advisor',    exp: '15 yrs', avatar: 'A', color: '#10B981', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400' },
  { name: 'Meera Wellness',   role: 'Wellness Coach',     exp: '8 yrs',  avatar: 'M', color: '#F59E0B', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400' },
];

const values = [
  { icon: Heart,  color: '#EC4899', title: 'Personalised Care',  desc: 'Every plan tailored specifically to you.' },
  { icon: Target, color: '#7C3AED', title: 'Science-Backed',     desc: 'Evidence-based nutrition and fitness.' },
  { icon: Award,  color: '#F59E0B', title: 'Expert Guidance',    desc: 'Certified nutritionists and trainers.' },
  { icon: Users,  color: '#10B981', title: 'Community Support',  desc: 'A thriving community of health seekers.' },
];

const stats = [
  { value: '50K+', label: 'Active Users',        color: '#7C3AED' },
  { value: '200+', label: 'Expert Nutritionists', color: '#EC4899' },
  { value: '150+', label: 'Certified Trainers',   color: '#F59E0B' },
  { value: '98%',  label: 'Success Rate',         color: '#10B981' },
];

export default function AboutPage() {
  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 50%, #f8ebf3 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* Hero */}
      <div style={{ paddingTop: 120, textAlign: 'center', padding: '120px 20px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ display: 'inline-flex', marginBottom: 20, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', padding: '8px 20px', borderRadius: 20, fontWeight: 700, fontSize: 14, border: '1px solid rgba(124,58,237,0.2)' }}>
          About Us
        </div>
        <h1 style={{ fontFamily: 'cursive', fontSize: '3.5rem', color: '#1E1B4B', marginBottom: 20 }}>
          About{' '}
          <span style={{ background: 'linear-gradient(135deg, #7C3AED, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            HEALTHIYS.COM
          </span>
        </h1>
        <div style={{ width: 60, height: 4, background: 'linear-gradient(90deg,#7C3AED,#EC4899)', borderRadius: 4, margin: '0 auto 28px' }} />
        <p style={{ color: '#6B7280', fontSize: 17, lineHeight: 1.9, maxWidth: 680, margin: '0 auto' }}>
          A social networking site for sustaining health, Healthiys is a platform for being healthy.
          We concentrate on providing the most time-effective, personalised nutritional consulting
          services while maintaining the highest level of professionalism and safety.
        </p>
      </div>

      {/* Stats Row */}
      <section style={{ padding: '0 20px 60px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
          {stats.map((s) => (
            <div key={s.label} style={{
              background: '#fff', borderRadius: 20, padding: '28px 20px', textAlign: 'center',
              boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
              border: '1px solid rgba(124,58,237,0.08)',
              transition: 'all 0.3s ease',
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${s.color}20`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.07)'; }}
            >
              <div style={{ fontSize: 36, fontWeight: 900, background: `linear-gradient(135deg, ${s.color}, ${s.color}bb)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.value}</div>
              <div style={{ color: '#6B7280', fontSize: 14, fontWeight: 500, marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Hero Image Banner */}
      <div style={{ maxWidth: 1100, margin: '0 auto 80px', padding: '0 20px' }}>
        <div style={{ borderRadius: 30, overflow: 'hidden', height: 380, position: 'relative', boxShadow: '0 20px 60px rgba(124,58,237,0.15)' }}>
          <img src="https://images.unsplash.com/photo-1498837167373-63b7e77a2d04?auto=format&fit=crop&q=80&w=1400" alt="Healthy Living" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(124,58,237,0.75), rgba(236,72,153,0.45))', display: 'flex', alignItems: 'center', padding: '0 60px' }}>
            <div>
              <h2 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#fff', marginBottom: 16, lineHeight: 1.2 }}>Our Goal: A Healthier You</h2>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem', maxWidth: 520, lineHeight: 1.7 }}>
                Uniting all facets of healthy living on one platform — nutrition, fitness, and wellness.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section style={{ padding: '0 20px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          {[
            { icon: Target, color: '#7C3AED', title: 'Our Mission', text: 'To unite all facets of healthy living on one platform, providing customised health experiences and helping users locate nearby exercise and wellness facilities. We aim to make quality nutrition advice accessible to everyone.' },
            { icon: Leaf,   color: '#EC4899', title: 'Our Vision',  text: "To become India's most trusted health and nutrition platform — where every individual, regardless of their background, can access expert nutritional guidance, fitness coaching, and a supportive community of wellness seekers." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} style={{
                background: '#fff', borderRadius: 24, padding: 36,
                boxShadow: '0 10px 30px rgba(0,0,0,0.07)',
                border: '1px solid rgba(124,58,237,0.08)',
                transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'default',
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${item.color}20`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 30px rgba(0,0,0,0.07)'; }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 16, background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <Icon size={26} color={item.color} />
                </div>
                <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 14, color: item.color }}>{item.title}</h2>
                <p style={{ color: '#6B7280', lineHeight: 1.8 }}>{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section style={{ padding: '60px 20px', background: 'rgba(124,58,237,0.03)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
            Our{' '}
            <span style={{ background: 'linear-gradient(135deg, #7C3AED, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Core Values
            </span>
          </h2>
          <p style={{ textAlign: 'center', color: '#6B7280', fontSize: 17, marginBottom: 48 }}>The principles that guide everything we do</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} style={{
                  background: '#fff', padding: 28, borderRadius: 20, textAlign: 'center',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                  border: '1px solid rgba(124,58,237,0.08)',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${v.color}20`; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.06)'; }}
                >
                  <div style={{ width: 70, height: 70, borderRadius: '50%', background: `${v.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <Icon size={32} color={v.color} />
                  </div>
                  <h3 style={{ fontWeight: 700, marginBottom: 10, color: '#1E1B4B', fontSize: 16 }}>{v.title}</h3>
                  <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.7 }}>{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '80px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
          Meet Our{' '}
          <span style={{ background: 'linear-gradient(135deg, #7C3AED, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Expert Team
          </span>
        </h2>
        <p style={{ textAlign: 'center', color: '#6B7280', fontSize: 17, marginBottom: 48 }}>The dedicated professionals behind your health transformation</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
          {team.map((m) => (
            <div key={m.name} style={{
              background: '#fff', borderRadius: 24, overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.07)',
              border: '1px solid rgba(124,58,237,0.08)',
              transition: 'all 0.35s ease', textAlign: 'center',
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${m.color}22`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 10px 30px rgba(0,0,0,0.07)'; }}
            >
              <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                <img src={m.image} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${m.color}55, transparent)` }} />
              </div>
              <div style={{ padding: '20px 16px' }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: '#1E1B4B' }}>{m.name}</h3>
                <div style={{ color: m.color, fontSize: 13, fontWeight: 600, marginBottom: 10 }}>{m.role}</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: `${m.color}15`, color: m.color, padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                  <CheckCircle size={12} /> {m.exp} experience
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Robot */}
      <div style={{ position: 'fixed', bottom: 30, right: 30, width: 72, height: 72, background: '#fff', borderRadius: '50%', boxShadow: '0 10px 30px rgba(124,58,237,0.2)', border: '2px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, animation: 'bounce 2s infinite', cursor: 'pointer' }}>
        <div style={{ textAlign: 'center', fontSize: 10, fontWeight: 900, color: '#7C3AED' }}>🤖<br />HELLO</div>
      </div>

      <Footer />
      <style>{`@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }`}</style>
    </div>
  );
}
