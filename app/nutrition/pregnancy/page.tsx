'use client';
import Link from 'next/link';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { ArrowLeft, CheckCircle, Heart, Apple, Sun, AlertCircle, Star } from 'lucide-react';

const trimesters = [
  {
    label: '1st Trimester',
    weeks: 'Weeks 1–12',
    color: '#EC4899',
    bg: 'rgba(236,72,153,0.08)',
    border: 'rgba(236,72,153,0.2)',
    icon: '🌱',
    focus: 'Foundation & Folate',
    tips: [
      'Take 400–800 mcg of folic acid daily to prevent neural tube defects',
      'Eat small, frequent meals to manage morning sickness',
      'Stay hydrated — aim for 8–10 glasses of water daily',
      'Include iron-rich foods: lentils, spinach, fortified cereals',
    ],
    foods: ['Leafy greens', 'Beans & lentils', 'Citrus fruits', 'Whole grains', 'Eggs'],
  },
  {
    label: '2nd Trimester',
    weeks: 'Weeks 13–26',
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.08)',
    border: 'rgba(124,58,237,0.2)',
    icon: '🌸',
    focus: 'Growth & Calcium',
    tips: [
      "Increase calcium intake to 1000 mg/day for baby's bone development",
      'Add 300–350 extra calories daily from nutrient-dense sources',
      "Eat omega-3 rich foods for baby's brain and eye development",
      'Include vitamin D sources: fortified milk, fatty fish, sunlight',
    ],
    foods: ['Dairy products', 'Salmon & sardines', 'Tofu & soy', 'Almonds', 'Broccoli'],
  },
  {
    label: '3rd Trimester',
    weeks: 'Weeks 27–40',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.2)',
    icon: '🌻',
    focus: 'Energy & Iron',
    tips: [
      'Boost iron intake to support increased blood volume',
      'Eat smaller meals more frequently as baby crowds the stomach',
      'Increase fiber intake to prevent constipation',
      'Avoid raw/undercooked foods — food safety is critical now',
    ],
    foods: ['Lean red meat', 'Pumpkin seeds', 'Dried fruits', 'Sweet potatoes', 'Brown rice'],
  },
];

const nutrients = [
  { name: 'Folic Acid', amount: '600 mcg/day', icon: '🍃', color: '#10B981', benefit: 'Prevents neural tube defects',  sources: 'Dark leafy greens, legumes, fortified cereals' },
  { name: 'Iron',       amount: '27 mg/day',      icon: '💪', color: '#EF4444', benefit: 'Supports blood production',   sources: 'Red meat, spinach, lentils, tofu' },
  { name: 'Calcium',    amount: '1000 mg/day',     icon: '🦴', color: '#7C3AED', benefit: "Baby's bones & teeth",        sources: 'Milk, yogurt, cheese, almonds' },
  { name: 'Omega-3',    amount: '200 mg DHA/day',  icon: '🐟', color: '#06B6D4', benefit: 'Brain & eye development',    sources: 'Salmon, sardines, walnuts, flaxseed' },
  { name: 'Vitamin D',  amount: '600 IU/day',      icon: '☀️', color: '#F59E0B', benefit: 'Bone strength & immunity',   sources: 'Fortified milk, eggs, sunlight' },
  { name: 'Protein',    amount: '71 g/day',         icon: '🥚', color: '#EC4899', benefit: 'Tissue & organ growth',      sources: 'Eggs, chicken, legumes, dairy' },
];

const doEat = [
  'Colourful fruits and vegetables (aim for 5 portions a day)',
  'Whole grains: oats, brown rice, whole-wheat bread',
  'Lean proteins: chicken, fish (low-mercury), eggs, legumes',
  'Dairy or fortified alternatives for calcium',
  'Healthy fats: avocado, nuts, seeds, olive oil',
  'Plenty of water and herbal teas (ginger for nausea)',
];

const avoid = [
  'Raw or undercooked meat, eggs, and seafood',
  'High-mercury fish: shark, swordfish, king mackerel',
  'Unpasteurised dairy products and soft cheeses',
  'Alcohol — no safe amount during pregnancy',
  'Excess caffeine (limit to under 200 mg/day)',
  'Processed junk food high in sugar and sodium',
];

export default function PregnancyNutritionPage() {
  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f9f0f5 50%, #f0ebf8 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ paddingTop: 80, minHeight: '92vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -120, right: -120, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px', width: '100%' }}>
          <Link href="/nutrition" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#7C3AED', textDecoration: 'none', fontWeight: 600, fontSize: 14, marginBottom: 32, opacity: 0.8 }}>
            <ArrowLeft size={16} /> Back to Nutrition Services
          </Link>

          <div className="preg-hero-grid">
            {/* Left copy */}
            <div className="fade-in-anim">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(236,72,153,0.1)', color: '#C2185B', padding: '6px 16px', borderRadius: 50, fontWeight: 700, fontSize: 13, border: '1px solid rgba(236,72,153,0.2)', marginBottom: 24 }}>
                <Heart size={13} fill="#C2185B" /> Personalised Nutrition Program
              </div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900, color: '#1E1B4B', lineHeight: 1.1, marginBottom: 24 }}>
                Pregnancy<br />
                <span style={{ background: 'linear-gradient(135deg, #EC4899, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Nutrition Care
                </span>
              </h1>
              <p style={{ color: '#6B7280', fontSize: 'clamp(1rem, 2vw, 1.15rem)', lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
                Personalised, trimester-by-trimester meal plans crafted by certified nutritionists to nourish both mother and baby throughout every stage of pregnancy.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <Link href="/nutrition/assessment">
                  <button style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #EC4899, #7C3AED)', color: '#fff', border: 'none', borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 24px rgba(236,72,153,0.35)', transition: 'transform 0.2s', fontFamily: 'inherit' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <Apple size={16} /> Start Free Assessment
                  </button>
                </Link>
                <Link href="/nutritionists">
                  <button style={{ padding: '14px 28px', background: '#fff', color: '#7C3AED', border: '2px solid rgba(124,58,237,0.3)', borderRadius: 50, fontWeight: 700, fontSize: 15, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#7C3AED'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#fff'; (e.currentTarget as HTMLButtonElement).style.color = '#7C3AED'; }}
                  >
                    Meet Nutritionists
                  </button>
                </Link>
              </div>
              <div style={{ display: 'flex', gap: 32, marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(124,58,237,0.1)', flexWrap: 'wrap' }}>
                {[{ value: '500+', label: 'Mothers Helped' }, { value: '3', label: 'Trimester Plans' }, { value: '100%', label: 'Certified Experts' }].map((s) => (
                  <div key={s.label}>
                    <div style={{ fontSize: 28, fontWeight: 900, background: 'linear-gradient(135deg, #EC4899, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 600, marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right image */}
            <div className="preg-hero-img slide-right-anim" style={{ position: 'relative' }}>
              <div style={{ borderRadius: 32, overflow: 'hidden', boxShadow: '0 30px 80px rgba(236,72,153,0.2)', aspectRatio: '4/5' }}>
                <img src="/NutritionBirth.jpg" alt="Healthy pregnancy nutrition" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="float-anim" style={{ position: 'absolute', top: 24, left: -24, background: '#fff', borderRadius: 16, padding: '14px 18px', boxShadow: '0 8px 30px rgba(236,72,153,0.18)', border: '1px solid rgba(236,72,153,0.12)' }}>
                <div style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 600, marginBottom: 4 }}>Daily folate</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: '#EC4899' }}>600 mcg</div>
              </div>
              <div className="float-anim" style={{ position: 'absolute', bottom: 32, right: -20, background: '#fff', borderRadius: 16, padding: '14px 18px', boxShadow: '0 8px 30px rgba(124,58,237,0.18)', border: '1px solid rgba(124,58,237,0.12)', animationDelay: '0.8s' }}>
                <div style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 600, marginBottom: 4 }}>Certified plans</div>
                <div style={{ display: 'flex', gap: 2 }}>
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} color="#F59E0B" fill="#F59E0B" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', marginBottom: 20, background: 'rgba(236,72,153,0.08)', color: '#C2185B', padding: '6px 18px', borderRadius: 50, fontWeight: 700, fontSize: 13, border: '1px solid rgba(236,72,153,0.18)' }}>
            Why Nutrition Matters
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: '#1E1B4B', marginBottom: 24 }}>
            Feed two lives, <span style={{ background: 'linear-gradient(135deg, #EC4899, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>nourish one journey</span>
          </h2>
          <p style={{ color: '#6B7280', fontSize: 'clamp(1rem, 2vw, 1.2rem)', lineHeight: 1.9, marginBottom: 24 }}>
            Making healthy food choices every day gives your baby the nutrients needed to develop a healthy brain, heart, and immune system. It also helps you gain the right amount of weight, manage energy levels, and reduce the risk of complications like gestational diabetes and pre-eclampsia.
          </p>
          <p style={{ color: '#6B7280', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', lineHeight: 1.9 }}>
            Our certified nutritionists create personalised plans tailored to your medical history, food preferences, cultural background, and trimester — because no two pregnancies are the same.
          </p>
        </div>
      </section>

      {/* ── KEY NUTRIENTS ── */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, rgba(236,72,153,0.04) 0%, rgba(124,58,237,0.04) 100%)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{ display: 'inline-flex', marginBottom: 16, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', padding: '6px 18px', borderRadius: 50, fontWeight: 700, fontSize: 13, border: '1px solid rgba(124,58,237,0.2)' }}>
              Essential Nutrients
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
              What your body <span style={{ background: 'linear-gradient(135deg, #EC4899, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>needs most</span>
            </h2>
            <p style={{ color: '#6B7280', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>Daily recommended amounts during pregnancy</p>
          </div>
          <div className="preg-nutrients-grid">
            {nutrients.map((n) => (
              <div key={n.name} style={{ background: '#fff', borderRadius: 20, padding: 28, boxShadow: '0 6px 24px rgba(0,0,0,0.06)', border: `1px solid ${n.color}20`, transition: 'all 0.3s ease' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${n.color}22`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 24px rgba(0,0,0,0.06)'; }}
              >
                <div style={{ fontSize: 32, marginBottom: 12 }}>{n.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#1E1B4B', marginBottom: 4 }}>{n.name}</h3>
                <div style={{ fontSize: 13, fontWeight: 700, color: n.color, marginBottom: 10, background: `${n.color}12`, display: 'inline-block', padding: '3px 10px', borderRadius: 50 }}>{n.amount}</div>
                <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.6, marginBottom: 10 }}><strong style={{ color: '#374151' }}>Why:</strong> {n.benefit}</p>
                <p style={{ color: '#9CA3AF', fontSize: 12, lineHeight: 1.6 }}><strong>Sources:</strong> {n.sources}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRIMESTER PLANS ── */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{ display: 'inline-flex', marginBottom: 16, background: 'rgba(236,72,153,0.1)', color: '#C2185B', padding: '6px 18px', borderRadius: 50, fontWeight: 700, fontSize: 13, border: '1px solid rgba(236,72,153,0.18)' }}>
              Trimester Plans
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
              Nutrition for <span style={{ background: 'linear-gradient(135deg, #EC4899, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>every stage</span>
            </h2>
            <p style={{ color: '#6B7280', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>Tailored guidance as your body and baby&apos;s needs evolve</p>
          </div>
          <div className="preg-trimesters">
            {trimesters.map((t, idx) => (
              <div key={t.label} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 24, padding: 32, position: 'relative', overflow: 'hidden', animation: `fadeInUp 0.5s ease ${idx * 0.15}s both` }}>
                <div style={{ position: 'absolute', top: 20, right: 20, fontSize: 40, opacity: 0.15 }}>{t.icon}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ fontSize: 28 }}>{t.icon}</span>
                  <div>
                    <div style={{ fontSize: 12, color: t.color, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{t.weeks}</div>
                    <h3 style={{ fontSize: 20, fontWeight: 800, color: '#1E1B4B', margin: 0 }}>{t.label}</h3>
                  </div>
                </div>
                <div style={{ display: 'inline-block', background: t.color, color: '#fff', padding: '4px 14px', borderRadius: 50, fontSize: 12, fontWeight: 700, marginBottom: 20 }}>Focus: {t.focus}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {t.tips.map((tip) => (
                    <li key={tip} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.5 }}>
                      <CheckCircle size={15} color={t.color} style={{ flexShrink: 0, marginTop: 2 }} />
                      {tip}
                    </li>
                  ))}
                </ul>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: t.color, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8 }}>Key Foods</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {t.foods.map((f) => (
                      <span key={f} style={{ padding: '4px 12px', background: '#fff', borderRadius: 50, fontSize: 12, fontWeight: 600, color: t.color, border: `1px solid ${t.border}` }}>{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EAT & AVOID ── */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #fdf0f5 0%, #f5f0fd 100%)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
              Foods to <span style={{ color: '#10B981' }}>Eat</span> &amp; <span style={{ color: '#EF4444' }}>Avoid</span>
            </h2>
            <p style={{ color: '#6B7280', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>Simple guidance to keep you and your baby safe and well-nourished</p>
          </div>
          <div className="preg-eat-grid">
            <div style={{ background: '#fff', borderRadius: 24, padding: 36, border: '1px solid rgba(16,185,129,0.15)', boxShadow: '0 8px 30px rgba(16,185,129,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(16,185,129,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sun size={22} color="#10B981" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: '#10B981', margin: 0 }}>Eat These Foods</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {doEat.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, color: '#374151', lineHeight: 1.5 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(16,185,129,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <CheckCircle size={13} color="#10B981" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ background: '#fff', borderRadius: 24, padding: 36, border: '1px solid rgba(239,68,68,0.15)', boxShadow: '0 8px 30px rgba(239,68,68,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AlertCircle size={22} color="#EF4444" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: '#EF4444', margin: 0 }}>Foods to Avoid</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {avoid.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, color: '#374151', lineHeight: 1.5 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <span style={{ fontSize: 12, color: '#EF4444', fontWeight: 900 }}>✕</span>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, rgba(236,72,153,0.08), rgba(124,58,237,0.1))', borderTop: '1px solid rgba(236,72,153,0.15)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🤱</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, color: '#1E1B4B', marginBottom: 16 }}>
            Ready to start your pregnancy nutrition plan?
          </h2>
          <p style={{ color: '#6B7280', fontSize: 16, lineHeight: 1.8, marginBottom: 36 }}>
            Take our free nutritional assessment and get connected with a certified prenatal nutritionist who will create a personalised plan just for you.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/nutrition/assessment">
              <button style={{ padding: '16px 40px', background: 'linear-gradient(135deg, #EC4899, #7C3AED)', color: '#fff', border: 'none', borderRadius: 50, fontWeight: 700, fontSize: 16, cursor: 'pointer', boxShadow: '0 10px 30px rgba(236,72,153,0.35)', transition: 'transform 0.2s', fontFamily: 'inherit' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                Take Free Assessment 🍎
              </button>
            </Link>
            <Link href="/nutrition">
              <button style={{ padding: '16px 32px', background: '#fff', color: '#7C3AED', border: '2px solid rgba(124,58,237,0.3)', borderRadius: 50, fontWeight: 700, fontSize: 16, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#7C3AED'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#fff'; (e.currentTarget as HTMLButtonElement).style.color = '#7C3AED'; }}
              >
                View All Services
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .preg-hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .preg-nutrients-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .preg-trimesters {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .preg-eat-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }
        @media (max-width: 1024px) {
          .preg-nutrients-grid { grid-template-columns: repeat(2, 1fr); }
          .preg-trimesters     { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .preg-hero-grid      { grid-template-columns: 1fr; gap: 32px; }
          .preg-hero-img       { display: none; }
          .preg-nutrients-grid { grid-template-columns: 1fr; gap: 16px; }
          .preg-trimesters     { grid-template-columns: 1fr; }
          .preg-eat-grid       { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
