'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Zap, Shield, Heart, Star, Moon,
  TrendingUp, Dumbbell, CheckCircle, ChevronRight,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const stats = [
  { value: '1.6–2.2g', label: 'protein per kg bodyweight daily for muscle growth',   icon: <Shield size={22} /> },
  { value: '300–500',  label: 'extra kcal/day surplus needed for lean muscle gain',   icon: <Zap size={22} /> },
  { value: '3–5×',     label: 'weekly training sessions for optimal hypertrophy',     icon: <Dumbbell size={22} /> },
  { value: '8–9h',     label: 'of sleep for peak growth hormone release',             icon: <Moon size={22} /> },
];

const nutritionPillars = [
  {
    icon: <Shield size={26} />, color: '#a29bfe',
    title: 'Protein — The Builder',
    desc: 'Protein provides the amino acids needed to repair and grow muscle fibres torn during training. Distribute intake evenly across 4–5 meals.',
    tip: 'Sources: chicken, eggs, whey, Greek yoghurt, lentils, tofu.',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Zap size={26} />, color: '#fdcb6e',
    title: 'Carbohydrates — The Fuel',
    desc: 'Carbs replenish muscle glycogen — your primary energy source during intense training. Time them around workouts for maximum performance.',
    tip: 'Sources: oats, brown rice, sweet potato, banana, whole wheat.',
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Heart size={26} />, color: '#fd79a8',
    title: 'Healthy Fats — The Hormones',
    desc: 'Dietary fats support testosterone and growth hormone production — both critical for muscle development and recovery.',
    tip: 'Sources: avocado, olive oil, nuts, seeds, fatty fish.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <TrendingUp size={26} />, color: '#74b9ff',
    title: 'Calorie Surplus — The Signal',
    desc: 'You cannot build muscle in a significant caloric deficit. A controlled 300–500 kcal surplus directs energy toward lean tissue synthesis.',
    tip: 'Track with an app and adjust every 2 weeks based on progress.',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Moon size={26} />, color: '#81ecec',
    title: 'Sleep — The Repair Window',
    desc: 'Up to 70% of daily growth hormone is released during deep sleep. Skimping on rest actively reverses your gym gains.',
    tip: 'Aim for 8–9 hours. Keep a consistent sleep/wake schedule.',
    img: 'https://images.unsplash.com/photo-1455642305367-68834a9fe2b3?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Star size={26} />, color: '#e8a87c',
    title: 'Hydration — The Catalyst',
    desc: 'Even 2% dehydration reduces strength by up to 20%. Water supports nutrient transport, joint lubrication, and cellular protein synthesis.',
    tip: 'Drink 3–4 litres daily. Add electrolytes on heavy training days.',
    img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=600',
  },
];

const mealPlan = [
  {
    meal: '🌅 Breakfast',
    kcal: '~700 kcal',
    items: ['4 scrambled eggs + 2 egg whites', 'Oat porridge with banana & honey', 'Full-fat milk or whey shake'],
  },
  {
    meal: '🥤 Mid-Morning',
    kcal: '~400 kcal',
    items: ['Greek yoghurt with granola & berries', 'Handful of mixed nuts & dried fruit'],
  },
  {
    meal: '🍗 Lunch',
    kcal: '~800 kcal',
    items: ['200g chicken breast or beef mince', 'Large portion brown rice or pasta', 'Steamed broccoli + avocado'],
  },
  {
    meal: '💪 Pre-Workout',
    kcal: '~350 kcal',
    items: ['Rice cakes with peanut butter', 'Banana for fast carbs', 'Creatine + caffeine (optional)'],
  },
  {
    meal: '🥩 Post-Workout',
    kcal: '~500 kcal',
    items: ['Whey protein shake', 'White rice or baked potato (fast carbs)', 'Splash of fruit juice'],
  },
  {
    meal: '🌙 Dinner',
    kcal: '~700 kcal',
    items: ['Salmon or red meat (200g)', 'Sweet potato mash', 'Large mixed salad with olive oil'],
  },
  {
    meal: '🌛 Before Bed',
    kcal: '~300 kcal',
    items: ['Casein protein shake or cottage cheese', 'Warm whole milk', 'Small handful of walnuts'],
  },
];

const supplements = [
  { name: 'Creatine Monohydrate', rating: 5, desc: 'The most researched supplement in sports science. Increases ATP availability for explosive strength and promotes cell volumisation.', dose: '3–5 g daily' },
  { name: 'Whey Protein',         rating: 5, desc: 'Fast-digesting complete protein ideal post-workout. Delivers all essential amino acids quickly to muscle cells.', dose: '25–50 g post-workout' },
  { name: 'Casein Protein',       rating: 4, desc: 'Slow-release protein that feeds muscles throughout the night. Reduces muscle catabolism during fasting periods.', dose: '30–40 g before bed' },
  { name: 'Beta-Alanine',         rating: 4, desc: 'Buffers lactic acid build-up, allowing more reps before fatigue. Best for high-rep hypertrophy training.', dose: '3.2–6.4 g daily' },
  { name: 'Omega-3 Fish Oil',     rating: 4, desc: 'Reduces exercise-induced inflammation, supports joint health, and may enhance muscle protein synthesis.', dose: '2–3 g EPA+DHA daily' },
  { name: 'Vitamin D3 + K2',      rating: 4, desc: 'Supports testosterone production, bone density, and immune function — all critical for consistent hard training.', dose: '2000–5000 IU D3 daily' },
];

const trainingPrinciples = [
  { step: '01', title: 'Progressive Overload', desc: 'Gradually increase weight, reps, or volume each week. Without progressive overload, muscles have no reason to grow.' },
  { step: '02', title: 'Compound Movements First', desc: 'Squats, deadlifts, bench press, and rows release the most anabolic hormones. Lead every session with compounds.' },
  { step: '03', title: 'Train Each Muscle 2× Weekly', desc: 'Research shows muscles grow best when stimulated twice per week. Upper/lower or push/pull/legs splits work well.' },
  { step: '04', title: 'Time Under Tension', desc: 'Slow the eccentric (lowering) phase to 3–4 seconds. More time under tension = more micro-damage = more growth.' },
  { step: '05', title: 'Periodisation', desc: 'Alternate hypertrophy blocks (8–12 reps) with strength blocks (3–6 reps) to continually shock the muscles.' },
  { step: '06', title: 'Deload Every 6–8 Weeks', desc: 'Reduce volume by 40–50% for one week. Deloads prevent overtraining and allow connective tissue to recover.' },
];

const mythBusters = [
  { myth: '"More protein always means more muscle"',
    fact: 'Beyond ~2.2 g/kg bodyweight, extra protein is oxidised as energy — not muscle. Quality and timing matter more than excess.' },
  { myth: '"You must train every day for maximum gains"',
    fact: 'Overtraining breaks muscle down faster than rest builds it back. Rest days are where growth actually happens.' },
  { myth: '"Supplements are essential to bodybuilding"',
    fact: 'Whole food nutrition is the foundation. Supplements are small percentage improvements on an already solid diet and training plan.' },
  { myth: '"Bodybuilders need to avoid carbs"',
    fact: 'Carbohydrates are the primary fuel for intense training. Low-carb approaches significantly impair performance and muscle growth.' },
];

const benefits = [
  { icon: '💪', title: 'Muscle Strength',    desc: 'Regular resistance training increases neuromuscular efficiency and max strength, improving quality of life at every age.' },
  { icon: '🔥', title: 'Higher Metabolism',  desc: 'Each kg of muscle burns ~13 kcal at rest daily. More muscle = higher TDEE, making fat loss easier long-term.' },
  { icon: '🦴', title: 'Bone Density',       desc: 'Weight-bearing exercise increases bone mineral density, significantly reducing osteoporosis and fracture risk.' },
  { icon: '❤️', title: 'Heart Health',       desc: 'Resistance training lowers resting blood pressure, improves lipid profiles, and reduces cardiovascular disease risk.' },
  { icon: '🧠', title: 'Mental Health',      desc: 'Training releases endorphins and BDNF, reducing anxiety, depression, and brain fog while boosting confidence.' },
  { icon: '⚡', title: 'Energy & Vitality',  desc: 'Stronger muscles and improved insulin sensitivity result in consistently higher energy levels throughout the day.' },
];

/* ─────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────── */
export default function BodybuildingNutritionPage() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: false, mirror: true, offset: 60 });
    AOS.refresh();
  }, []);

  return (
    <>
      <Navbar />
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #c9b8e8 0%, #b8a5d4 40%, #d4a5bc 80%, #c9a5c0 100%)',
        fontFamily: 'sans-serif',
        paddingTop: 80,
        paddingBottom: 80,
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 20px' }}>

          {/* Back */}
          <Link href="/nutrition" style={{ color: '#4B4540', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 30, fontWeight: 600 }}>
            <ArrowLeft size={18} /> Back to Nutrition
          </Link>

          {/* ══ HERO BADGE ══ */}
          <div data-aos="fade-down">
            <div style={{
              background: '#fff', padding: '18px 32px', display: 'inline-block',
              clipPath: 'polygon(0 0, 95% 0, 100% 40%, 98% 100%, 2% 100%, 0 60%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: -1,
            }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#111', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>
                🏋️ Body Building Nutrition
              </h1>
            </div>
          </div>

          {/* ══ HERO CARD ══ */}
          <div data-aos="fade-up" style={{
            background: '#c4b0d8', borderRadius: '0 20px 20px 20px', padding: 40,
            display: 'flex', gap: 20, alignItems: 'stretch', marginBottom: 60,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)', flexWrap: 'wrap',
          }}>
            <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={{ fontSize: '1.3rem', color: '#222', lineHeight: 1.8, fontWeight: 500, margin: '0 0 16px' }}>
                For bodybuilders — or those looking to get into bodybuilding — nutrition plays a <strong>vital role</strong> in success.
              </p>
              <p style={{ fontSize: '0.97rem', color: '#444', lineHeight: 1.75, margin: 0 }}>
                What you eat determines how much muscle you build, how fast you recover, and how you perform under the bar. Our specialists build personalised plans calibrated to your training phase, body composition, and goals.
              </p>
            </div>
            <div style={{ flex: '1 1 220px' }}>
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600"
                alt="Bodybuilder training"
                style={{ width: '100%', height: '100%', minHeight: 220, borderRadius: 14, objectFit: 'cover', boxShadow: '0 6px 24px rgba(0,0,0,0.18)', display: 'block' }} />
            </div>
          </div>

          {/* ══ STATS ══ */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 60 }}>
            {stats.map((s, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 100} style={{
                background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)',
                borderRadius: 16, padding: '22px 18px', textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{ color: '#6c5ce7', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#222', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: '#555', marginTop: 8, lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* ══ NUTRITION PILLARS ══ */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>🧱 The 6 Pillars of Bodybuilding Nutrition</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>Master these and results become inevitable</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 22, marginBottom: 60 }}>
            {nutritionPillars.map((p, i) => (
              <div key={i} data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'} data-aos-delay={i * 70}
                style={{
                  background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(14px)',
                  borderRadius: 20, overflow: 'hidden',
                  boxShadow: '0 6px 24px rgba(0,0,0,0.09)',
                  transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 40px rgba(0,0,0,0.14)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 24px rgba(0,0,0,0.09)'; }}
              >
                <div style={{ position: 'relative', height: 170 }}>
                  <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', top: 12, left: 12, background: p.color, borderRadius: 12, padding: '8px 10px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                    {p.icon}
                  </div>
                </div>
                <div style={{ padding: '18px 20px 22px' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#222', margin: '0 0 8px' }}>{p.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: '#555', lineHeight: 1.6, margin: '0 0 10px' }}>{p.desc}</p>
                  <div style={{ background: `${p.color}22`, borderRadius: 8, padding: '7px 11px', fontSize: '0.78rem', color: '#333', fontWeight: 600 }}>
                    💡 {p.tip}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ══ MEAL PLAN ══ */}
          <div data-aos="fade-up" style={{
            background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '34px 30px', marginBottom: 60,
            boxShadow: '0 6px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>
              🍗 Sample Bodybuilder Day Plan
            </h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>
              ~3,000–3,500 kcal · 220g+ protein · timed around training
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              {mealPlan.map((m, i) => (
                <div key={i} data-aos="fade-up" data-aos-delay={i * 70}
                  style={{
                    background: 'rgba(255,255,255,0.82)', borderRadius: 14, padding: '16px 18px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', transition: 'transform 0.2s',
                    borderLeft: '3px solid #a29bfe',
                  }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(5px)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(0)'}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontWeight: 800, fontSize: '0.88rem', color: '#333' }}>{m.meal}</span>
                    <span style={{ fontSize: '0.72rem', background: '#a29bfe22', color: '#6c5ce7', padding: '3px 8px', borderRadius: 20, fontWeight: 700 }}>{m.kcal}</span>
                  </div>
                  {m.items.map((item, j) => (
                    <div key={j} style={{ fontSize: '0.82rem', color: '#555', marginBottom: 4, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <CheckCircle size={12} color="#a29bfe" style={{ marginTop: 2, flexShrink: 0 }} />{item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* ══ TRAINING PRINCIPLES ══ */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>🏋️ Core Training Principles</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>The science-backed rules every serious bodybuilder follows</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, marginBottom: 60 }}>
            {trainingPrinciples.map((t, i) => (
              <div key={i} data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'} data-aos-delay={i * 80}
                style={{
                  background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(12px)',
                  borderRadius: 18, padding: '22px 20px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
                  display: 'flex', gap: 16, alignItems: 'flex-start',
                  transition: 'transform 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'}
              >
                <div style={{
                  background: 'linear-gradient(135deg, #a29bfe, #fd79a8)',
                  color: '#fff', borderRadius: 10, padding: '6px 10px',
                  fontWeight: 900, fontSize: '0.8rem', minWidth: 36,
                  textAlign: 'center', flexShrink: 0,
                }}>
                  {t.step}
                </div>
                <div>
                  <h3 style={{ fontSize: '0.93rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>{t.title}</h3>
                  <p style={{ fontSize: '0.83rem', color: '#555', lineHeight: 1.55, margin: 0 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ══ SUPPLEMENTS ══ */}
          <div data-aos="fade-up" style={{
            background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '34px 30px', marginBottom: 60,
            boxShadow: '0 6px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>
              💊 Evidence-Based Supplements
            </h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>What the research actually supports — ranked by evidence strength</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {supplements.map((s, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 70}
                  style={{
                    background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '18px 20px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '4px solid #a29bfe',
                    display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: '1 1 200px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#222' }}>{s.name}</span>
                      <span style={{ fontSize: '0.72rem', background: '#a29bfe22', color: '#6c5ce7', padding: '2px 8px', borderRadius: 20, fontWeight: 700 }}>
                        {'★'.repeat(s.rating)}{'☆'.repeat(5 - s.rating)}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.83rem', color: '#555', lineHeight: 1.55, margin: 0 }}>{s.desc}</p>
                  </div>
                  <div style={{ background: '#fdcb6e22', borderRadius: 10, padding: '8px 14px', fontSize: '0.78rem', color: '#555', fontWeight: 700, alignSelf: 'center', whiteSpace: 'nowrap' }}>
                    📏 {s.dose}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ══ MYTH BUSTERS ══ */}
          <div data-aos="fade-up" style={{
            background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '34px 30px', marginBottom: 60,
            boxShadow: '0 6px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>
              🚫 Bodybuilding Myths — Busted
            </h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>Separate fact from gym folklore</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {mythBusters.map((m, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 80}
                  style={{
                    background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '16px 20px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '4px solid #fd79a8',
                  }}
                >
                  <div style={{ fontSize: '0.82rem', color: '#c0392b', fontWeight: 700, marginBottom: 5, textDecoration: 'line-through', opacity: 0.75 }}>✗ {m.myth}</div>
                  <div style={{ fontSize: '0.87rem', color: '#6c5ce7', fontWeight: 600 }}>✓ {m.fact}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ══ BENEFITS ══ */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>🌟 Benefits of Bodybuilding</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>Why building muscle is one of the best investments you can make in your health</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, marginBottom: 60 }}>
            {benefits.map((b, i) => (
              <div key={i} data-aos="flip-up" data-aos-delay={i * 80}
                style={{
                  background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(12px)',
                  borderRadius: 18, padding: '26px 20px', textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                  borderTop: '4px solid #a29bfe',
                  transition: 'transform 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '2.2rem', marginBottom: 10 }}>{b.icon}</div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#222', margin: '0 0 8px' }}>{b.title}</h3>
                <p style={{ fontSize: '0.82rem', color: '#555', lineHeight: 1.6, margin: 0 }}>{b.desc}</p>
              </div>
            ))}
          </div>

          {/* ══ GALLERY ══ */}
          <div data-aos="fade-up" style={{ marginBottom: 60 }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', margin: '0 0 20px' }}>📸 Training & Nutrition Gallery</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
              {[
                { src: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&q=80&w=500', alt: 'Gym lifting' },
                { src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500', alt: 'High protein meal' },
                { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500', alt: 'Barbell training' },
                { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=500', alt: 'Meal prep' },
              ].map((img, i) => (
                <div key={i} data-aos="zoom-in" data-aos-delay={i * 80}
                  style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', transition: 'transform 0.3s' }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.04)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)'}
                >
                  <img src={img.src} alt={img.alt} style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} />
                </div>
              ))}
            </div>
          </div>

          {/* ══ CTA ══ */}
          <div data-aos="zoom-in-up" style={{
            background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(14px)',
            borderRadius: 24, padding: '40px 36px', textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}>
            <div style={{ fontSize: '2.4rem', marginBottom: 14 }}>🏋️</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#222', margin: '0 0 12px' }}>
              Ready to build your best physique?
            </h2>
            <p style={{ color: '#555', fontSize: '0.97rem', maxWidth: 500, margin: '0 auto 26px', lineHeight: 1.75 }}>
              Get a personalised bodybuilding nutrition and training plan — tailored to your body type, training level, and competition goals.
            </p>
            <Link href="/nutrition/assessment"
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #a29bfe, #fd79a8)', color: '#fff',
                padding: '13px 34px', borderRadius: 50,
                fontWeight: 700, fontSize: '0.97rem', textDecoration: 'none',
                boxShadow: '0 6px 20px rgba(162,155,254,0.4)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 28px rgba(162,155,254,0.55)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 20px rgba(162,155,254,0.4)'; }}
            >
              Start Free Assessment <ChevronRight size={16} style={{ verticalAlign: 'middle' }} />
            </Link>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}
