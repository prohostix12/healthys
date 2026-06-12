'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, TrendingDown, TrendingUp, Heart, Zap, Shield,
  Dumbbell, CheckCircle,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

/* ─────────────────────────────────────────────
   WEIGHT LOSS DATA
───────────────────────────────────────────── */
const lossStats = [
  { value: '1–2 kg', label: 'safe weekly weight loss recommended by WHO',      icon: <TrendingDown size={22} /> },
  { value: '500–',   label: 'calorie daily deficit drives sustainable fat loss', icon: <Zap size={22} /> },
  { value: '80%',    label: 'of weight loss success comes from dietary choices', icon: <Heart size={22} /> },
  { value: '30min',  label: 'of daily activity accelerates fat-burning metabolism',icon: <Dumbbell size={22} /> },
];



const lossDietPlan = [
  { meal: '🌅 Breakfast',  items: ['Oat porridge with berries & flaxseed', 'Boiled egg or Greek yoghurt', 'Black coffee or green tea'] },
  { meal: '🍎 Mid-Morning', items: ['Apple or pear', 'Handful of almonds (≈15)'] },
  { meal: '🥗 Lunch',      items: ['Grilled chicken / tofu on a large salad', 'Quinoa or brown rice (½ cup)', 'Olive oil & lemon dressing'] },
  { meal: '🫘 Snack',      items: ['Carrot & cucumber sticks with hummus', 'Herbal tea or water'] },
  { meal: '🍲 Dinner',     items: ['Baked salmon / lentil curry', 'Steamed broccoli, spinach & sweet potato', 'No dessert — opt for herbal tea'] },
];

const lossMythBusters = [
  { myth: '"Skipping meals speeds up weight loss"',
    fact: 'Skipping meals slows metabolism and leads to overeating later. Regular meals regulate blood sugar and reduce cravings.' },
  { myth: '"All fats make you fat"',
    fact: 'Healthy fats from avocados, nuts, and olive oil promote satiety and support hormonal health — key for fat loss.' },
  { myth: '"Cardio is the only way to lose weight"',
    fact: 'Strength training builds muscle, which raises resting metabolism, making it equally or more effective for long-term fat loss.' },
  { myth: '"Detox teas and cleanses burn fat"',
    fact: 'No scientific evidence supports detox products for weight loss. They can cause electrolyte imbalance and are potentially harmful.' },
];

/* ─────────────────────────────────────────────
   WEIGHT GAIN DATA
───────────────────────────────────────────── */
const gainStats = [
  { value: '0.25–',  label: 'to 0.5 kg per week is healthy muscle gain pace',   icon: <TrendingUp size={22} /> },
  { value: '+300',   label: 'to 500 kcal daily surplus needed for lean gains',   icon: <Zap size={22} /> },
  { value: '1.6g',   label: 'protein per kg bodyweight supports muscle growth',  icon: <Shield size={22} /> },
  { value: '3–4x',   label: 'weekly resistance training sessions for best gains',icon: <Dumbbell size={22} /> },
];



const gainDietPlan = [
  { meal: '🌅 Breakfast',   items: ['4 scrambled eggs with whole-grain toast', 'Full-fat milk or protein shake', 'Banana + nut butter'] },
  { meal: '🥤 Mid-Morning', items: ['Greek yoghurt with granola & honey', 'Handful of mixed nuts & dried fruit'] },
  { meal: '🍗 Lunch',       items: ['Double portion rice / pasta', 'Chicken breast, beef, or legumes', 'Avocado, olive oil drizzle'] },
  { meal: '💪 Pre-Workout', items: ['Oat energy balls or brown rice cakes', 'Banana for fast carbs', 'Creatine + water (optional)'] },
  { meal: '🥩 Dinner',      items: ['Red meat / fatty fish / tofu', 'Sweet potato mash + steamed veg', 'Full-fat dairy or cottage cheese'] },
  { meal: '🌙 Before Bed',  items: ['Casein protein shake or cottage cheese', 'Warm whole milk', 'Small handful of walnuts'] },
];

const gainMythBusters = [
  { myth: '"Eat everything in sight to gain weight"',
    fact: 'Dirty bulking adds more fat than muscle. A controlled 300–500 kcal surplus with quality foods gives lean, sustainable gains.' },
  { myth: '"Supplements are necessary for muscle growth"',
    fact: 'Whey protein and creatine can help, but whole food nutrition is the foundation. No supplement overrides a poor diet.' },
  { myth: '"You must train every day to gain faster"',
    fact: 'Overtraining breaks down muscle faster than it builds. Rest days are essential for muscle protein synthesis.' },
  { myth: '"Skinny people can\'t gain muscle"',
    fact: 'Ectomorphs can absolutely gain muscle — they often need more calories and consistent progressive overload.' },
];

const benefits = [
  { side: 'loss', icon: '❤️', title: 'Heart Health',      desc: 'Losing 5–10% of body weight significantly reduces blood pressure, LDL cholesterol, and cardiovascular risk.' },
  { side: 'loss', icon: '🩺', title: 'Diabetes Control',  desc: 'Weight loss improves insulin sensitivity. Even modest reductions can reverse pre-diabetes in many cases.' },
  { side: 'loss', icon: '🦴', title: 'Joint Relief',      desc: 'Every kg lost removes ~4 kg of pressure from knee joints, dramatically reducing pain and injury risk.' },
  { side: 'loss', icon: '🧠', title: 'Mental Clarity',    desc: 'Healthy weight loss reduces brain fog, anxiety, and depression while boosting confidence and energy.' },
  { side: 'gain', icon: '💪', title: 'Strength & Power',  desc: 'More muscle mass means greater strength, athletic performance, and functional capacity in daily life.' },
  { side: 'gain', icon: '🔥', title: 'Higher Metabolism', desc: 'Muscle tissue burns 3× more calories at rest than fat, making weight management easier long-term.' },
  { side: 'gain', icon: '🦴', title: 'Bone Density',      desc: 'Resistance training during weight gain increases bone mineral density, reducing fracture risk with age.' },
  { side: 'gain', icon: '🧠', title: 'Confidence & Mood', desc: 'Building a stronger body improves body image, self-esteem, and releases endorphins that reduce stress.' },
];

/* ─────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────── */
export default function WeightManagementPage() {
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

          {/* ══ PAGE HERO ══ */}
          <div data-aos="fade-down">
            <div style={{
              background: '#fff', padding: '18px 32px', display: 'inline-block',
              clipPath: 'polygon(0 0, 95% 0, 100% 40%, 98% 100%, 2% 100%, 0 60%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: -1,
            }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#111', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>
                ⚖️ Weight Management
              </h1>
            </div>
          </div>

          <div data-aos="fade-up" style={{
            background: '#c4b0d8', borderRadius: '0 20px 20px 20px', padding: 40,
            display: 'flex', gap: 40, alignItems: 'center', marginBottom: 60,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)', flexWrap: 'wrap',
          }}>
            <div style={{ flex: '1 1 280px' }}>
              <p style={{ fontSize: '1.3rem', color: '#222', lineHeight: 1.8, fontWeight: 400, margin: '0 0 16px' }}>
                Whether your goal is to lose fat sustainably or build lean muscle, science-backed nutrition and lifestyle changes are the foundation of lasting results.
              </p>
              <p style={{ fontSize: '0.97rem', color: '#444', lineHeight: 1.75, margin: '0 0 24px' }}>
                Our certified dietitians design personalised programs for both weight loss and healthy weight gain — tailored to your body, lifestyle, and long-term goals.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href="#weight-loss" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg, #fd79a8, #a29bfe)', color: '#fff', padding: '11px 22px', borderRadius: 50, fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', boxShadow: '0 4px 16px rgba(253,121,168,0.35)', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'}
                >
                  <TrendingDown size={15} /> Weight Loss
                </a>
                <a href="#weight-gain" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg, #a29bfe, #74b9ff)', color: '#fff', padding: '11px 22px', borderRadius: 50, fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', boxShadow: '0 4px 16px rgba(162,155,254,0.35)', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'}
                >
                  <TrendingUp size={15} /> Weight Gain
                </a>
              </div>
            </div>
            <div style={{ flex: '1 1 260px' }}>
              <img src="/weightmanagement.jpg"
                alt="Weight management food"
                style={{ width: '100%', borderRadius: 16, objectFit: 'cover', boxShadow: '0 8px 30px rgba(0,0,0,0.18)', display: 'block' }} />
            </div>
          </div>

          {/* ══════════════════════════════════════
              WEIGHT LOSS SECTION
          ══════════════════════════════════════ */}
          <div id="weight-loss" data-aos="zoom-in" style={{
            background: 'rgba(253,121,168,0.18)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '28px 36px', marginBottom: 50,
            display: 'flex', alignItems: 'center', gap: 14,
            boxShadow: '0 4px 20px rgba(253,121,168,0.15)',
          }}>
            <TrendingDown size={32} color="#fd79a8" />
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#222', margin: 0 }}>Weight Loss Program</h2>
              <p style={{ color: '#555', margin: '4px 0 0', fontSize: '0.92rem' }}>Sustainable fat loss through nutrition, movement & mindset</p>
            </div>
          </div>

          {/* Loss Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 50 }}>
            {lossStats.map((s, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 100} style={{
                background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)',
                borderRadius: 16, padding: '22px 18px', textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{ color: '#fd79a8', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#222', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: '#555', marginTop: 8, lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>



          {/* Loss Diet Plan */}
          <div data-aos="fade-up" style={{ background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)', borderRadius: 24, padding: '34px 30px', marginBottom: 50, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>🥗 Sample Weight Loss Day Plan</h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>~1,400–1,600 kcal · high protein · high fibre · low refined carbs</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              {lossDietPlan.map((m, i) => (
                <div key={i} data-aos="fade-up" data-aos-delay={i * 80}
                  style={{ background: 'rgba(255,255,255,0.82)', borderRadius: 14, padding: '16px 18px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', transition: 'transform 0.2s', borderLeft: '3px solid #fd79a8' }}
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

          {/* Loss Myth Busters */}
          <div data-aos="fade-up" style={{ background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)', borderRadius: 24, padding: '34px 30px', marginBottom: 70, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>🚫 Weight Loss Myths — Busted</h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>Don't let misinformation derail your progress</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {lossMythBusters.map((m, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 80}
                  style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '16px 20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '4px solid #fd79a8' }}
                >
                  <div style={{ fontSize: '0.82rem', color: '#c0392b', fontWeight: 700, marginBottom: 5, textDecoration: 'line-through', opacity: 0.75 }}>✗ {m.myth}</div>
                  <div style={{ fontSize: '0.87rem', color: '#6c5ce7', fontWeight: 600 }}>✓ {m.fact}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════════════
              WEIGHT GAIN SECTION
          ══════════════════════════════════════ */}
          <div id="weight-gain" data-aos="zoom-in" style={{
            background: 'rgba(162,155,254,0.2)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '28px 36px', marginBottom: 50,
            display: 'flex', alignItems: 'center', gap: 14,
            boxShadow: '0 4px 20px rgba(162,155,254,0.15)',
          }}>
            <TrendingUp size={32} color="#a29bfe" />
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#222', margin: 0 }}>Weight Gain Program</h2>
              <p style={{ color: '#555', margin: '4px 0 0', fontSize: '0.92rem' }}>Build lean muscle and healthy mass with structured nutrition & training</p>
            </div>
          </div>

          {/* Gain Hero Image */}
          <div data-aos="fade-up" style={{ marginBottom: 50, borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000"
              alt="Weight gain training"
              style={{ width: '100%', height: 280, objectFit: 'cover', display: 'block' }} />
          </div>

          {/* Gain Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 50 }}>
            {gainStats.map((s, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 100} style={{
                background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)',
                borderRadius: 16, padding: '22px 18px', textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{ color: '#a29bfe', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#222', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: '#555', marginTop: 8, lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>



          {/* Gain Diet Plan */}
          <div data-aos="fade-up" style={{ background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)', borderRadius: 24, padding: '34px 30px', marginBottom: 50, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>🍗 Sample Weight Gain Day Plan</h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>~2,800–3,200 kcal · high protein · complex carbs · healthy fats</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              {gainDietPlan.map((m, i) => (
                <div key={i} data-aos="fade-up" data-aos-delay={i * 80}
                  style={{ background: 'rgba(255,255,255,0.82)', borderRadius: 14, padding: '16px 18px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', transition: 'transform 0.2s', borderLeft: '3px solid #a29bfe' }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(5px)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(0)'}
                >
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#333', marginBottom: 10 }}>{m.meal}</div>
                  {m.items.map((item, j) => (
                    <div key={j} style={{ fontSize: '0.82rem', color: '#555', marginBottom: 4, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <CheckCircle size={12} color="#a29bfe" style={{ marginTop: 2, flexShrink: 0 }} />{item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Gain Myth Busters */}
          <div data-aos="fade-up" style={{ background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)', borderRadius: 24, padding: '34px 30px', marginBottom: 70, boxShadow: '0 6px 24px rgba(0,0,0,0.07)' }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>🚫 Weight Gain Myths — Busted</h2>
            <p style={{ color: '#666', margin: '0 0 22px', fontSize: '0.87rem' }}>Separate fact from fiction on your bulking journey</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {gainMythBusters.map((m, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 80}
                  style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '16px 20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '4px solid #a29bfe' }}
                >
                  <div style={{ fontSize: '0.82rem', color: '#c0392b', fontWeight: 700, marginBottom: 5, textDecoration: 'line-through', opacity: 0.75 }}>✗ {m.myth}</div>
                  <div style={{ fontSize: '0.87rem', color: '#6c5ce7', fontWeight: 600 }}>✓ {m.fact}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ══ BENEFITS ══ */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: 0 }}>🌟 Health Benefits of Reaching Your Goal Weight</h2>
            <p style={{ color: '#555', margin: '6px 0 0', fontSize: '0.9rem' }}>Whether losing or gaining — a healthy weight transforms your life</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, marginBottom: 70 }}>
            {benefits.map((b, i) => (
              <div key={i} data-aos="flip-up" data-aos-delay={i * 80}
                style={{
                  background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(12px)',
                  borderRadius: 18, padding: '24px 20px', textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                  borderTop: `4px solid ${b.side === 'loss' ? '#fd79a8' : '#a29bfe'}`,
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
          <div data-aos="fade-up" style={{ marginBottom: 70 }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', margin: '0 0 20px' }}>📸 Your Transformation Journey</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
              {[
                { src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=500', alt: 'Healthy meal prep' },
                { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500', alt: 'Gym training' },
                { src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500', alt: 'Nutritious bowl' },
                { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=500', alt: 'Fitness recovery' },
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
            <div style={{ fontSize: '2.4rem', marginBottom: 14 }}>⚖️</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#222', margin: '0 0 12px' }}>
              Ready to reach your goal weight?
            </h2>
            <p style={{ color: '#555', fontSize: '0.97rem', maxWidth: 500, margin: '0 auto 26px', lineHeight: 1.75 }}>
              Get a personalised weight management plan — whether you want to lose fat or build lean muscle — designed by our certified dietitians.
            </p>
            <Link href="/nutrition/assessment"
              style={{ display: 'inline-block', background: 'linear-gradient(135deg, #a29bfe, #fd79a8)', color: '#fff', padding: '13px 34px', borderRadius: 50, fontWeight: 700, fontSize: '0.97rem', textDecoration: 'none', boxShadow: '0 6px 20px rgba(162,155,254,0.4)', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 28px rgba(162,155,254,0.55)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 20px rgba(162,155,254,0.4)'; }}
            >
              Start Free Assessment
            </Link>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}
