'use client';
import Link from 'next/link';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import {
  Leaf, Star, ArrowRight, CheckCircle, Users, Award, Heart,
  Apple, Dumbbell, ShoppingBag, Calendar, TrendingUp, Shield,
  ChevronRight, Zap
} from 'lucide-react';

const services = [
  { icon: Apple,      color: '#EC4899', title: 'Pregnancy Nutrition',   desc: 'Personalised pre & post pregnancy meal plans from certified nutritionists.', image: '/NutritionBirth.jpg',                                                                                   href: '/nutrition/pregnancy' },
  { icon: Leaf,       color: '#10B981', title: 'Vegan Nutrition',        desc: 'Complete plant-based programs tailored to your health goals.',               image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',           href: '/nutrition/healthy-lifestyle' },
  { icon: TrendingUp, color: '#F59E0B', title: 'Weight Management',      desc: 'Science-backed weight loss & gain programs with expert guidance.',            image: '/WeightLoss.jpg',                                                                                       href: '/nutrition/weightloss' },
  { icon: Dumbbell,   color: '#7C3AED', title: 'Bodybuilding Nutrition', desc: 'High-performance meal plans for serious athletes & bodybuilders.',            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',           href: '/nutrition/bodybuilding' },
  { icon: Heart,      color: '#EF4444', title: 'PCOD / PCOS Care',       desc: 'Hormone-balancing nutrition plans for PCOD & PCOS management.',              image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600',           href: '/nutrition/weightgain' },
  { icon: Shield,     color: '#06B6D4', title: 'Diabetic Nutrition',     desc: 'Blood-sugar friendly meal plans designed for diabetic lifestyles.',           image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600',           href: '/nutrition' },
];

const plans = [
  { name: 'Basic',   price: '₹499',  period: '/month', color: '#7C3AED', features: ['1 Diet Plan / Month', 'Calorie Tracker', 'Community Access', 'Email Support'], cta: 'Get Started' },
  { name: 'Premium', price: '₹999',  period: '/month', color: '#EC4899', popular: true, features: ['3 Diet Plans / Month', 'Personal Nutritionist', 'Fitness Tracking', 'Meal Planner', 'Priority Support'], cta: 'Most Popular' },
  { name: 'Elite',   price: '₹1999', period: '/month', color: '#F59E0B', features: ['Unlimited Plans', 'Personal Trainer', 'Live Sessions', 'Lab Report Analysis', '24/7 Support', 'Razorpay Payments'], cta: 'Go Elite' },
];

const testimonials = [
  { name: 'Priya S.',  role: 'Lost 12 kg',   text: 'Healthiys completely changed my life. The personalised diet plan from my nutritionist was exactly what I needed.',  avatar: 'P', color: '#EC4899' },
  { name: 'Rahul M.',  role: 'Bodybuilder',   text: 'The bodybuilding nutrition plans are next level. My trainer and nutritionist work together on the same platform.', avatar: 'R', color: '#7C3AED' },
  { name: 'Ananya K.', role: 'PCOS Recovery', text: 'After struggling with PCOS for years, the specialised nutrition plan here made a huge difference in just 2 months.',avatar: 'A', color: '#10B981' },
];

const stats = [
  { value: '50K+', label: 'Active Users',          icon: '👥' },
  { value: '200+', label: 'Expert Nutritionists',   icon: '🥗' },
  { value: '150+', label: 'Certified Trainers',     icon: '💪' },
  { value: '98%',  label: 'Success Rate',           icon: '⭐' },
];

const focuses = [
  'Personalised Nutritionist', 'Personal Nutrition for Diabetics',
  'Pre & Post Pregnancy Nutrition', 'PCOD / PCOS Nutrition',
  'Vegan Nutrition', 'Weight Loss',
  'Weight Gain', 'Healthy Lifestyle',
  'Body Building Nutrition', 'Health & Wellness',
];

export default function HomePage() {
  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 50%, #f8ebf3 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        paddingTop: 100, paddingBottom: 60,
        background: 'linear-gradient(135deg, rgba(124,58,237,0.06) 0%, rgba(236,72,153,0.04) 50%, rgba(245,158,11,0.03) 100%), linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="container">
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            {/* Left */}
            <div className="slide-up-anim">
              <div className="badge badge-purple" style={{ marginBottom: 20 }}>
                <Zap size={12} /> Healthy lifestyle in a single platform
              </div>
              <h1 style={{ fontSize: 'clamp(36px,5vw,58px)', fontWeight: 900, color: '#1E1B4B', lineHeight: 1.1, marginBottom: 24 }}>
                <span className="gradient-text">Don&apos;t Stop</span>
                <br />Till You Drop
              </h1>
              <p style={{ color: '#6B7280', fontSize: 18, lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
                A social networking site for sustaining health. We concentrate on providing the most time-effective,
                personalised nutritional consulting while maintaining the highest professionalism and safety.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 48 }}>
                <Link href="/auth/register">
                  <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 32px', fontSize: 16 }}>
                    <span>Start Your Journey</span>
                    <ArrowRight size={16} />
                  </button>
                </Link>
              </div>
              {/* Mini stats */}
              <div style={{ display: 'flex', gap: 32 }}>
                {stats.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <div style={{ fontSize: 28, fontWeight: 800 }} className="gradient-text">{s.value}</div>
                    <div style={{ fontSize: 13, color: '#9CA3AF', fontWeight: 500 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — hero image + floating card */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }} className="slide-right-anim">
              {/* Big image */}
              <div style={{ width: 340, height: 420, borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 80px rgba(124,58,237,0.2)' }} className="float-anim">
                <img
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=700"
                  alt="Healthy food"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating badge top-right */}
              <div style={{
                position: 'absolute', top: 10, right: -10,
                padding: '12px 18px', borderRadius: 14,
                background: 'rgba(255,255,255,0.95)',
                border: '1px solid rgba(16,185,129,0.25)',
                boxShadow: '0 8px 32px rgba(16,185,129,0.15)',
                animation: 'float 3s ease-in-out infinite',
                animationDelay: '0.5s',
              }}>
                <div style={{ fontSize: 13, color: '#059669', fontWeight: 700 }}>✓ Verified Experts</div>
              </div>

              {/* Floating badge bottom-left */}
              <div style={{
                position: 'absolute', bottom: 20, left: -20,
                padding: '12px 18px', borderRadius: 14,
                background: 'rgba(255,255,255,0.95)',
                border: '1px solid rgba(236,72,153,0.2)',
                boxShadow: '0 8px 32px rgba(236,72,153,0.15)',
                animation: 'float 3.5s ease-in-out infinite',
              }}>
                <div style={{ fontSize: 13, color: '#C2185B', fontWeight: 700 }}>🌿 50K+ Happy Users</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section style={{ padding: '36px 0', background: '#fff', borderTop: '1px solid rgba(124,58,237,0.1)', borderBottom: '1px solid rgba(124,58,237,0.1)', boxShadow: '0 4px 24px rgba(124,58,237,0.06)' }}>
        <div className="container">
          <div className="stats-banner-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, textAlign: 'center' }}>
            {stats.map((s) => (
              <div key={s.label} style={{ padding: '8px 0' }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontSize: 34, fontWeight: 900 }} className="gradient-text">{s.value}</div>
                <div style={{ color: '#9CA3AF', fontSize: 14, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT / WE FOCUS ON ── */}
      <section className="section">
        <div className="container">
          <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div className="slide-left-anim">
              <div className="badge badge-pink" style={{ marginBottom: 16 }}>About Healthiys</div>
              <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 800, color: '#1E1B4B', marginBottom: 16 }}>
                Nutrition Tracking <span className="gradient-text">Social Platform</span>
              </h2>
              <p style={{ color: '#6B7280', lineHeight: 1.9, marginBottom: 24, fontSize: 16 }}>
                A social networking site for sustaining health, Healthiys is a platform for being healthy.
                We concentrate on providing the most time-effective, personalised nutritional consulting
                services while maintaining the highest level of professionalism and safety.
              </p>
              <p style={{ color: '#6B7280', lineHeight: 1.9, marginBottom: 32, fontSize: 16 }}>
                By uniting all facets of a healthy living on one platform, Healthiys takes a holistic approach
                to health and nutrition, providing customised health experiences and helping you locate
                nearby exercise and wellness facilities.
              </p>
              <Link href="/about">
                <button className="btn-primary">
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>Learn More <ChevronRight size={16} /></span>
                </button>
              </Link>
            </div>

            {/* Focus list */}
            <div className="slide-right-anim" style={{
              background: '#fff',
              borderRadius: 24, padding: 32,
              boxShadow: '0 10px 40px rgba(124,58,237,0.1)',
              border: '1px solid rgba(124,58,237,0.1)',
            }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#EC4899', marginBottom: 24, letterSpacing: 1 }}>WE FOCUS ON:</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {focuses.map((f) => (
                  <div key={f} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 12px', borderRadius: 10,
                    transition: 'background 0.2s',
                    borderBottom: '1px solid rgba(124,58,237,0.06)',
                  }}
                    onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.background = 'rgba(124,58,237,0.05)'}
                    onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                  >
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED, #EC4899)', flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, fontSize: 14, letterSpacing: 0.3, color: '#374151' }}>{f.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section" style={{ background: 'rgba(124,58,237,0.03)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="badge badge-purple" style={{ marginBottom: 16, display: 'inline-flex' }}>Our Services</div>
            <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 800, color: '#1E1B4B', marginBottom: 12 }}>
              Featured <span className="gradient-text">Nutrition Services</span>
            </h2>
            <p style={{ color: '#6B7280', fontSize: 17, maxWidth: 550, margin: '0 auto' }}>
              Expert-backed programs tailored to your unique health needs
            </p>
          </div>
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Link key={s.title} href={s.href} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: '#fff',
                    borderRadius: 24, overflow: 'hidden',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
                    border: '1px solid rgba(124,58,237,0.08)',
                    cursor: 'pointer', transition: 'all 0.35s ease',
                    animationDelay: `${i * 0.1}s`,
                  }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${s.color}25`;
                      (e.currentTarget as HTMLDivElement).style.borderColor = `${s.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.07)';
                      (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(124,58,237,0.08)';
                    }}
                  >
                    {/* Image */}
                    <div style={{ height: 180, overflow: 'hidden', position: 'relative' }}>
                      <img src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                      />
                      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${s.color}50, transparent)` }} />
                    </div>
                    {/* Content */}
                    <div style={{ padding: 24 }}>
                      <div style={{ width: 46, height: 46, borderRadius: 12, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                        <Icon size={22} color={s.color} />
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#1E1B4B' }}>{s.title}</h3>
                      <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: s.color, fontSize: 13, fontWeight: 700 }}>
                        Learn More <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIP PLANS ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="badge badge-green" style={{ marginBottom: 16, display: 'inline-flex' }}>Membership</div>
            <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 800, color: '#1E1B4B', marginBottom: 12 }}>
              Choose Your <span className="gradient-text">Health Plan</span>
            </h2>
            <p style={{ color: '#6B7280', fontSize: 17, maxWidth: 500, margin: '0 auto' }}>Flexible plans to match your wellness goals and budget</p>
          </div>
          <div className="plans-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28 }}>
            {plans.map((plan) => (
              <div key={plan.name} style={{
                background: plan.popular ? `linear-gradient(135deg, ${plan.color}10, ${plan.color}05)` : '#fff',
                padding: 32, borderRadius: 24, textAlign: 'center', position: 'relative',
                border: plan.popular ? `2px solid ${plan.color}` : '1px solid rgba(124,58,237,0.12)',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                boxShadow: plan.popular ? `0 20px 60px ${plan.color}25` : '0 8px 30px rgba(0,0,0,0.06)',
                transition: 'all 0.3s ease',
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = plan.popular ? 'scale(1.08)' : 'scale(1.03)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = plan.popular ? 'scale(1.05)' : 'scale(1)'; }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                    background: plan.color, color: 'white',
                    padding: '4px 20px', borderRadius: 50, fontSize: 12, fontWeight: 700,
                    boxShadow: `0 4px 14px ${plan.color}50`,
                  }}>⭐ MOST POPULAR</div>
                )}
                <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: '#1E1B4B' }}>{plan.name}</div>
                <div style={{ fontSize: 42, fontWeight: 900, color: plan.color }}>{plan.price}</div>
                <div style={{ color: '#9CA3AF', fontSize: 13, marginBottom: 28 }}>{plan.period}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28, textAlign: 'left' }}>
                  {plan.features.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <CheckCircle size={16} color={plan.color} />
                      <span style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href="/membership">
                  <button className="btn-primary" style={{ width: '100%', background: `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)` }}>
                    <span>{plan.cta}</span>
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FITNESS CENTRES CTA ── */}
      <section className="section" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.03) 0%, rgba(124,58,237,0.03) 100%)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="badge badge-purple" style={{ marginBottom: 16, display: 'inline-flex' }}>Partner Locations</div>
          <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 800, color: '#1E1B4B', marginBottom: 16 }}>
            Looking for a <span style={{ background: 'linear-gradient(135deg,#06B6D4,#7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Fitness Centre?</span>
          </h2>
          <p style={{ color: '#6B7280', fontSize: 17, maxWidth: 600, margin: '0 auto 32px' }}>
            Discover our network of certified partner locations and find the perfect gym near you.
          </p>
          <Link href="/fitness">
            <button className="btn-primary" style={{ padding: '14px 36px', fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Explore Fitness Centres <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ background: 'linear-gradient(135deg, rgba(236,72,153,0.04) 0%, rgba(124,58,237,0.04) 100%)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="badge badge-pink" style={{ marginBottom: 16, display: 'inline-flex' }}>Testimonials</div>
            <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', fontWeight: 800, color: '#1E1B4B', marginBottom: 12 }}>
              Real <span className="gradient-text">Success Stories</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28 }}>
            {testimonials.map((t) => (
              <div key={t.name} style={{
                background: '#fff', padding: 28, borderRadius: 24,
                boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
                border: '1px solid rgba(124,58,237,0.08)',
                transition: 'all 0.3s ease',
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 50px rgba(124,58,237,0.12)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.07)'; }}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} color="#F59E0B" fill="#F59E0B" />)}
                </div>
                <p style={{ color: '#4B5563', lineHeight: 1.8, fontSize: 15, marginBottom: 20, fontStyle: 'italic' }}>
                  &quot;{t.text}&quot;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 18, color: '#fff',
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#1E1B4B' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: '#10B981', fontWeight: 600 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK LINKS ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {[
              { icon: ShoppingBag, color: '#7C3AED', title: 'Health Shop',          desc: 'Supplements, equipment & nutrition products',             href: '/shop',          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600' },
              { icon: Users,       color: '#EC4899', title: 'Expert Trainers',       desc: 'Book sessions with certified personal trainers',          href: '/trainers',      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600' },
              { icon: Calendar,    color: '#10B981', title: 'Book Consultation',     desc: 'Connect with nutritionists & get your diet plan',         href: '/nutritionists', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600' },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.title} href={card.href} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: '#fff', borderRadius: 24, overflow: 'hidden',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
                    border: '1px solid rgba(124,58,237,0.08)',
                    cursor: 'pointer', transition: 'all 0.35s ease',
                  }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${card.color}20`; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.07)'; }}
                  >
                    <div style={{ height: 160, overflow: 'hidden', position: 'relative' }}>
                      <img src={card.image} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                      />
                      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${card.color}60, transparent)` }} />
                    </div>
                    <div style={{ padding: 24, textAlign: 'center' }}>
                      <div style={{ width: 56, height: 56, borderRadius: '50%', background: `${card.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                        <Icon size={26} color={card.color} />
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#1E1B4B' }}>{card.title}</h3>
                      <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.6, marginBottom: 14 }}>{card.desc}</p>
                      <div style={{ color: card.color, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontWeight: 700, fontSize: 14 }}>
                        Explore <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section">
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 60%, #F59E0B 100%)',
            borderRadius: 32, padding: '70px 40px', textAlign: 'center',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(124,58,237,0.3)',
          }}>
            <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: -60, left: -60, width: 250, height: 250, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20, background: 'rgba(255,255,255,0.2)', color: 'white', padding: '6px 16px', borderRadius: 50, fontSize: 13, fontWeight: 700 }}>
              <Award size={14} /> Join 50,000+ Health Enthusiasts
            </div>
            <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
              Ready to Start Your Health Journey?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, marginBottom: 36, maxWidth: 520, margin: '0 auto 36px' }}>
              Get personalised diet plans, workout programs, and expert consultations — all in one platform.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
              <Link href="/auth/register">
                <button style={{ padding: '14px 36px', fontSize: 16, fontWeight: 700, background: '#fff', color: '#7C3AED', border: 'none', borderRadius: 50, cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 25px rgba(0,0,0,0.15)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 12px 35px rgba(0,0,0,0.2)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)'; }}
                >
                  Get Started Free <ArrowRight size={18} />
                </button>
              </Link>
              <Link href="/membership">
                <button style={{ padding: '14px 36px', fontSize: 16, fontWeight: 700, background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.7)', borderRadius: 50, cursor: 'pointer', transition: 'all 0.3s', fontFamily: 'inherit' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.15)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                >View Plans</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
