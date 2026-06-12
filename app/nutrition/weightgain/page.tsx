'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Heart, Shield, Zap, Moon, Sun,
  Star, CheckCircle, ChevronRight, Leaf,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const awarenessStats = [
  { value: '1 in 5',  label: 'women of reproductive age are affected by PCOD/PCOS worldwide', icon: '👩' },
  { value: '70%',     label: 'of women with PCOS remain undiagnosed for years',                icon: '🩺' },
  { value: '50%',     label: 'reduction in symptoms possible with targeted dietary changes',    icon: '🥗' },
  { value: '30–40%',  label: 'of PCOS cases are linked to insulin resistance',                 icon: '⚡' },
];

const symptoms = [
  { icon: '🔄', title: 'Irregular Periods',      desc: 'Infrequent, irregular, or prolonged menstrual cycles — fewer than 9 periods a year or cycles longer than 35 days.' },
  { icon: '⚖️', title: 'Weight Gain',            desc: 'Unexplained weight gain especially around the abdomen, driven by insulin resistance and hormonal imbalance.' },
  { icon: '🌿', title: 'Excess Hair Growth',     desc: 'Hirsutism — excess hair on face, chest, or back — caused by elevated androgen (male hormone) levels.' },
  { icon: '💆', title: 'Hair Thinning',          desc: 'Scalp hair loss or thinning (similar to male-pattern baldness) due to high androgens.' },
  { icon: '🧴', title: 'Acne & Oily Skin',       desc: 'Hormonal acne on the face, chest, and upper back triggered by excess androgens affecting sebaceous glands.' },
  { icon: '😴', title: 'Fatigue & Mood Changes', desc: 'Persistent fatigue, anxiety, and depression linked to hormonal disruption, poor sleep, and blood sugar swings.' },
];

const nutritionPillars = [
  {
    icon: <Shield size={26} />, color: '#a29bfe',
    title: 'Low Glycaemic Index (GI) Foods',
    desc: 'High-GI foods spike blood sugar, worsening insulin resistance — the key driver of PCOS. Low-GI foods keep blood glucose stable and reduce androgen production.',
    tip: 'Choose: oats, lentils, chickpeas, sweet potato, brown rice, quinoa.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Heart size={26} />, color: '#fd79a8',
    title: 'Anti-Inflammatory Diet',
    desc: 'PCOS is characterised by chronic low-grade inflammation. Anti-inflammatory foods lower CRP and reduce ovarian inflammation that disrupts ovulation.',
    tip: 'Include: turmeric, berries, leafy greens, tomatoes, olive oil, fatty fish.',
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Leaf size={26} />, color: '#55efc4',
    title: 'High-Fibre Foods',
    desc: 'Dietary fibre slows digestion, reduces the impact of sugar on blood glucose, and supports oestrogen detoxification through the gut.',
    tip: 'Eat: broccoli, lentils, flaxseed, chia seeds, psyllium husk, oat bran.',
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Zap size={26} />, color: '#fdcb6e',
    title: 'Lean Protein at Every Meal',
    desc: 'Protein stabilises blood sugar between meals, reduces hunger hormones, and supports the lean muscle mass needed for insulin sensitivity.',
    tip: 'Sources: eggs, chicken, tofu, Greek yoghurt, legumes, fish.',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Sun size={26} />, color: '#e8a87c',
    title: 'Healthy Fats for Hormones',
    desc: 'Omega-3 fatty acids reduce testosterone levels in women with PCOS, improve insulin sensitivity, and reduce inflammation that disrupts the menstrual cycle.',
    tip: 'Choose: salmon, sardines, walnuts, flaxseed, chia seeds, avocado.',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
  },
  {
    icon: <Moon size={26} />, color: '#74b9ff',
    title: 'Cut Sugar & Refined Carbs',
    desc: 'Refined sugars and white flour products rapidly spike insulin, directly worsening PCOS symptoms, cravings, and hormonal imbalance.',
    tip: 'Avoid: white bread, pastries, fizzy drinks, packaged juices, sweets.',
    img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=600',
  },
];

const mealPlan = [
  {
    meal: '🌅 Breakfast',
    items: ['Oat porridge with cinnamon, flaxseed & berries', 'Boiled eggs or Greek yoghurt (unsweetened)', 'Green tea or spearmint tea (anti-androgen)'],
  },
  {
    meal: '🍎 Mid-Morning',
    items: ['Apple with almond butter', 'Handful of walnuts or pumpkin seeds'],
  },
  {
    meal: '🥗 Lunch',
    items: ['Lentil & quinoa salad with leafy greens', 'Grilled salmon or tofu', 'Olive oil & lemon dressing'],
  },
  {
    meal: '🫘 Snack',
    items: ['Hummus with cucumber & carrot sticks', 'Herbal tea (spearmint, chamomile, or ginger)'],
  },
  {
    meal: '🍲 Dinner',
    items: ['Baked chicken / chickpea curry (no sugar)', 'Roasted sweet potato & steamed broccoli', 'Turmeric-spiced lentil soup'],
  },
  {
    meal: '🌙 Before Bed',
    items: ['Warm turmeric milk (golden milk)', 'Small handful of mixed seeds'],
  },
];

const supplements = [
  { name: 'Inositol (Myo + D-Chiro)', rating: 5, desc: 'The most evidence-backed supplement for PCOS. Improves insulin sensitivity, restores ovulation, and reduces androgen levels significantly.', dose: '2–4 g Myo-inositol + 50–200 mg D-chiro daily' },
  { name: 'Omega-3 Fish Oil',           rating: 5, desc: 'Reduces testosterone and LH levels, lowers inflammation, improves lipid profile, and supports regular cycles in PCOS.', dose: '2–3 g EPA+DHA daily' },
  { name: 'Magnesium',                  rating: 4, desc: 'Most women with PCOS are deficient. Magnesium improves insulin sensitivity, reduces cortisol, and supports deep sleep.', dose: '300–400 mg magnesium glycinate at night' },
  { name: 'Vitamin D3',                 rating: 4, desc: 'Low vitamin D is extremely common in PCOS and linked to insulin resistance, irregular cycles, and poor fertility outcomes.', dose: '2000–4000 IU D3 daily with K2' },
  { name: 'Zinc',                       rating: 4, desc: 'Zinc reduces excess androgens, supports hair regrowth, and improves acne — three hallmark PCOS symptoms.', dose: '25–30 mg zinc daily with food' },
  { name: 'Spearmint Tea',             rating: 4, desc: 'Clinical studies show spearmint tea reduces free testosterone in women with PCOS, improving hair growth and skin within weeks.', dose: '2 cups daily' },
];

const lifestyleTips = [
  { step: '01', title: 'Exercise 30 Min Daily',         desc: 'Moderate exercise (brisk walking, cycling, swimming) dramatically improves insulin sensitivity within 4 weeks.' },
  { step: '02', title: 'Prioritise Sleep (7–9 hours)',  desc: 'Poor sleep raises cortisol and ghrelin, worsening insulin resistance and increasing androgen production.' },
  { step: '03', title: 'Manage Stress Actively',        desc: 'Chronic stress elevates cortisol, which disrupts the HPA axis and worsens PCOS hormonal imbalance.' },
  { step: '04', title: 'Strength Train 2–3× Weekly',   desc: 'Muscle tissue is the largest site of glucose uptake. More muscle = better insulin sensitivity = fewer PCOS symptoms.' },
  { step: '05', title: 'Practice Mindful Eating',       desc: 'Eating slowly without distraction reduces portion size, post-meal blood sugar spikes, and stress-driven overeating.' },
  { step: '06', title: 'Track Your Cycle',              desc: 'Use a period-tracking app to monitor cycle patterns. Share this data with your doctor for better treatment decisions.' },
];

const mythBusters = [
  { myth: '"PCOS means you can\'t get pregnant"',
    fact: 'PCOS is a leading cause of infertility but is highly treatable. Many women with PCOS conceive naturally or with minimal medical support.' },
  { myth: '"PCOS only affects overweight women"',
    fact: 'Up to 20% of women with PCOS are lean. Lean PCOS still causes hormonal imbalance, irregular cycles, and fertility challenges.' },
  { myth: '"The contraceptive pill cures PCOS"',
    fact: 'The pill manages symptoms but does not treat the underlying hormonal and metabolic dysfunction. Symptoms return when the pill is stopped.' },
  { myth: '"Diet changes don\'t really help PCOS"',
    fact: 'Research shows even a 5–10% reduction in body weight through diet improves ovulation, reduces androgens, and restores cycle regularity.' },
];

const benefits = [
  { icon: '🔄', title: 'Regular Cycles',    desc: 'Dietary improvements and blood sugar regulation can restore cycle regularity within 3–6 months.' },
  { icon: '⚖️', title: 'Weight Management', desc: 'Addressing insulin resistance removes the key barrier to weight loss that frustrates many women with PCOS.' },
  { icon: '🧴', title: 'Clearer Skin',      desc: 'Reducing dietary sugar and increasing zinc dramatically reduces hormonal acne within 6–8 weeks.' },
  { icon: '🌿', title: 'Hair Health',       desc: 'Lower androgens from dietary changes and spearmint tea reduce excess hair growth and improve scalp hair density.' },
  { icon: '😊', title: 'Mood & Energy',     desc: 'Stable blood sugar eliminates energy crashes and mood swings, reducing anxiety and depression associated with PCOS.' },
  { icon: '🍼', title: 'Fertility Support', desc: 'Restoring ovulation through nutrition and lifestyle significantly improves natural conception rates in PCOS.' },
];

/* ─────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────── */
export default function PCOSCarePage() {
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
                🌸 PCOD / PCOS Care
              </h1>
            </div>
          </div>

          {/* ══ HERO CARD ══ */}
          <div data-aos="fade-up" style={{
            background: '#c4b0d8', borderRadius: '0 20px 20px 20px', padding: 40,
            display: 'flex', gap: 40, alignItems: 'center', marginBottom: 60,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)', flexWrap: 'wrap',
          }}>
            <div style={{ flex: '1 1 280px' }}>
              <p style={{ fontSize: '1.3rem', color: '#222', lineHeight: 1.8, fontWeight: 500, margin: '0 0 16px' }}>
                PCOD and PCOS affect <strong>1 in 5 women</strong> of reproductive age — yet most go undiagnosed for years. Nutrition is the single most powerful tool to manage and reverse symptoms.
              </p>
              <p style={{ fontSize: '0.97rem', color: '#444', lineHeight: 1.75, margin: 0 }}>
                Our certified women's health nutritionists design personalised PCOS care programs — targeting insulin resistance, hormone balance, cycle regularity, and long-term wellbeing.
              </p>
            </div>
            <div style={{ flex: '1 1 260px' }}>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=700"
                alt="Women's health and nutrition"
                style={{ width: '100%', borderRadius: 16, objectFit: 'cover', boxShadow: '0 8px 30px rgba(0,0,0,0.18)', display: 'block' }}
              />
            </div>
          </div>

          {/* ══ AWARENESS STATS ══ */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 60 }}>
            {awarenessStats.map((s, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 100} style={{
                background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)',
                borderRadius: 16, padding: '22px 18px', textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#6c5ce7', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: '#555', marginTop: 8, lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* ══ WHAT IS PCOD/PCOS ══ */}
          <div data-aos="fade-up" style={{
            background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '34px 30px', marginBottom: 60,
            boxShadow: '0 6px 24px rgba(0,0,0,0.07)',
            display: 'flex', gap: 36, alignItems: 'center', flexWrap: 'wrap',
          }}>
            <div style={{ flex: '1 1 300px' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', margin: '0 0 14px' }}>🔬 What is PCOD / PCOS?</h2>
              <p style={{ fontSize: '0.93rem', color: '#444', lineHeight: 1.75, margin: '0 0 14px' }}>
                <strong>PCOD (Polycystic Ovarian Disease)</strong> is a condition where the ovaries release many immature eggs that become cysts, causing hormonal imbalance. It is generally milder and highly manageable with lifestyle changes.
              </p>
              <p style={{ fontSize: '0.93rem', color: '#444', lineHeight: 1.75, margin: '0 0 14px' }}>
                <strong>PCOS (Polycystic Ovary Syndrome)</strong> is a metabolic and endocrine disorder where the ovaries produce excess androgens (male hormones), disrupting egg development and causing irregular or absent ovulation.
              </p>
              <p style={{ fontSize: '0.93rem', color: '#444', lineHeight: 1.75, margin: 0 }}>
                Both conditions are closely linked to <strong>insulin resistance</strong>, inflammation, and gut dysbiosis — all of which are directly addressable through nutrition and lifestyle.
              </p>
            </div>
            <div style={{ flex: '1 1 240px' }}>
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600"
                alt="Women's health"
                style={{ width: '100%', borderRadius: 14, objectFit: 'cover', boxShadow: '0 6px 24px rgba(0,0,0,0.12)', display: 'block' }}
              />
            </div>
          </div>

          {/* ══ SYMPTOMS ══ */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>⚠️ Common Symptoms to Watch For</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>Early identification leads to far better outcomes</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, marginBottom: 60 }}>
            {symptoms.map((s, i) => (
              <div key={i} data-aos="flip-up" data-aos-delay={i * 80}
                style={{
                  background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(12px)',
                  borderRadius: 18, padding: '24px 20px', textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                  borderTop: '4px solid #fd79a8',
                  transition: 'transform 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '2.2rem', marginBottom: 10 }}>{s.icon}</div>
                <h3 style={{ fontSize: '0.93rem', fontWeight: 800, color: '#222', margin: '0 0 8px' }}>{s.title}</h3>
                <p style={{ fontSize: '0.81rem', color: '#555', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>

          {/* ══ NUTRITION PILLARS ══ */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>🥗 PCOS Nutrition Pillars</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>Dietary strategies with the strongest evidence for PCOS management</p>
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
              🌸 Sample PCOS Day Plan
            </h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>
              Anti-inflammatory · low-GI · hormone-balancing · ~1,600–1,800 kcal
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              {mealPlan.map((m, i) => (
                <div key={i} data-aos="fade-up" data-aos-delay={i * 70}
                  style={{
                    background: 'rgba(255,255,255,0.82)', borderRadius: 14, padding: '16px 18px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', transition: 'transform 0.2s',
                    borderLeft: '3px solid #fd79a8',
                  }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(5px)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(0)'}
                >
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#333', marginBottom: 10 }}>{m.meal}</div>
                  {m.items.map((item, j) => (
                    <div key={j} style={{ fontSize: '0.82rem', color: '#555', marginBottom: 4, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <CheckCircle size={12} color="#fd79a8" style={{ marginTop: 2, flexShrink: 0 }} />{item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* ══ LIFESTYLE ══ */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>🌿 Lifestyle Recommendations</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>Beyond diet — holistic changes that move the needle on PCOS</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, marginBottom: 60 }}>
            {lifestyleTips.map((t, i) => (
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
                <div style={{ background: 'linear-gradient(135deg, #fd79a8, #a29bfe)', color: '#fff', borderRadius: 10, padding: '6px 10px', fontWeight: 900, fontSize: '0.8rem', minWidth: 36, textAlign: 'center', flexShrink: 0 }}>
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
              💊 Evidence-Based Supplements for PCOS
            </h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>Always consult your doctor before starting — these are widely studied and clinically supported</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {supplements.map((s, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 70}
                  style={{
                    background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '18px 20px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '4px solid #fd79a8',
                    display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: '1 1 200px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#222' }}>{s.name}</span>
                      <span style={{ fontSize: '0.72rem', background: '#fd79a822', color: '#c0392b', padding: '2px 8px', borderRadius: 20, fontWeight: 700 }}>
                        {'★'.repeat(s.rating)}{'☆'.repeat(5 - s.rating)}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.83rem', color: '#555', lineHeight: 1.55, margin: 0 }}>{s.desc}</p>
                  </div>
                  <div style={{ background: '#a29bfe22', borderRadius: 10, padding: '8px 14px', fontSize: '0.78rem', color: '#555', fontWeight: 700, alignSelf: 'center', whiteSpace: 'nowrap' }}>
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
              🚫 PCOS Myths — Busted
            </h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>Misinformation about PCOS is widespread — here's the truth</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {mythBusters.map((m, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 80}
                  style={{
                    background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '16px 20px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '4px solid #a29bfe',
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
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>🌟 Benefits of a PCOS-Focused Nutrition Plan</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>What you can realistically expect within 3–6 months of consistent effort</p>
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
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', margin: '0 0 20px' }}>🌸 Nourish & Heal Gallery</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
              {[
                { src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500', alt: 'Nutritious bowl' },
                { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=500', alt: 'Fresh salad' },
                { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500', alt: 'Fitness and movement' },
                { src: 'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&q=80&w=500', alt: 'Mindfulness and relaxation' },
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
            <div style={{ fontSize: '2.4rem', marginBottom: 14 }}>🌸</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#222', margin: '0 0 12px' }}>
              Start your PCOS healing journey
            </h2>
            <p style={{ color: '#555', fontSize: '0.97rem', maxWidth: 500, margin: '0 auto 26px', lineHeight: 1.75 }}>
              Get a personalised PCOD/PCOS nutrition and lifestyle plan from our certified women's health dietitians — starting with a free assessment.
            </p>
            <Link href="/nutrition/assessment"
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #fd79a8, #a29bfe)', color: '#fff',
                padding: '13px 34px', borderRadius: 50, fontWeight: 700, fontSize: '0.97rem',
                textDecoration: 'none', boxShadow: '0 6px 20px rgba(253,121,168,0.4)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 28px rgba(253,121,168,0.55)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 20px rgba(253,121,168,0.4)'; }}
            >
              Free Assessment <ChevronRight size={16} style={{ verticalAlign: 'middle' }} />
            </Link>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}
