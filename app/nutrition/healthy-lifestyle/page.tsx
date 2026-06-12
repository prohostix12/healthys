'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Heart, Zap, Moon,
  Sun, Star, Leaf, Shield, Globe,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';

/* ─────────────────────────────────────────────
   HEALTHY LIFESTYLE DATA
───────────────────────────────────────────── */








/* ─────────────────────────────────────────────
   VEGAN NUTRITION DATA
───────────────────────────────────────────── */
const veganStats = [
  { value: '32%',  label: 'Lower risk of heart disease vs meat-eaters',          icon: '❤️' },
  { value: '73%',  label: 'Reduction in personal food carbon footprint possible', icon: '🌍' },
  { value: '23%',  label: 'Reduction in type-2 diabetes risk',                   icon: '🩺' },
  { value: '200',  label: 'Animals saved per year by each vegan',                icon: '🐾' },
];

const veganNutrients = [
  { icon: <Zap size={24} />,    color: '#a29bfe', title: 'Vitamin B12',
    desc: 'Essential for nerve function and red blood cell production. Vegans must supplement or eat B12-fortified foods daily.',
    tip: 'Take 250–500 µg B12 supplement daily.' },
  { icon: <Shield size={24} />, color: '#81ecec', title: 'Complete Proteins',
    desc: 'Combine legumes with grains (rice + lentils, hummus + pitta) to obtain all nine essential amino acids.',
    tip: 'Eat tofu, tempeh, edamame & quinoa regularly.' },
  { icon: <Sun size={24} />,    color: '#fdcb6e', title: 'Vitamin D',
    desc: 'Supports bone health and immunity. Sunlight and fortified plant milks are key vegan sources.',
    tip: 'Supplement 1000–2000 IU D3 (lichen-based) in winter.' },
  { icon: <Heart size={24} />,  color: '#fd79a8', title: 'Omega-3 Fatty Acids',
    desc: 'ALA from flaxseeds, chia, and walnuts is good, but EPA/DHA from algae oil supplements is ideal.',
    tip: 'Add 1 tbsp ground flaxseed to meals daily.' },
  { icon: <Leaf size={24} />,   color: '#74b9ff', title: 'Iron & Zinc',
    desc: 'Plant iron is less absorbed. Pair legumes, seeds & greens with vitamin C for better uptake.',
    tip: 'Squeeze lemon juice over lentil dishes and spinach salads.' },
  { icon: <Star size={24} />,   color: '#e8a87c', title: 'Calcium',
    desc: 'Fortified plant milks, calcium-set tofu, tahini, and leafy greens are excellent vegan calcium sources.',
    tip: 'Aim for 3 servings of fortified plant milk or calcium-rich foods.' },
];



const veganMealPlan = [
  { meal: 'Breakfast',    icon: '🌅', items: ['Oat porridge with chia seeds & berries', 'Fortified almond milk', 'Green tea'] },
  { meal: 'Mid-Morning',  icon: '🍎', items: ['Apple with almond butter', 'Handful of mixed seeds'] },
  { meal: 'Lunch',        icon: '🥗', items: ['Lentil & quinoa bowl', 'Roasted sweet potato', 'Tahini lemon dressing'] },
  { meal: 'Snack',        icon: '🫘', items: ['Hummus with veggie sticks', 'Handful of walnuts'] },
  { meal: 'Dinner',       icon: '🍲', items: ['Tofu stir-fry with broccoli & peppers', 'Brown rice', 'Miso soup'] },
  { meal: 'Evening',      icon: '🌙', items: ['Golden turmeric oat milk', 'Dark chocolate (70%+ cacao)'] },
];

const veganAwarenessCards = [
  { icon: <Heart size={22} />,  color: '#fd79a8', title: 'Heart Health',
    desc: 'Vegans have a 32% lower risk of hospitalisation or death from heart disease. Plant-based diets lower LDL cholesterol and blood pressure naturally.' },
  { icon: <Shield size={22} />, color: '#81ecec', title: 'Cancer Prevention',
    desc: 'The WHO classifies processed meat as a Group 1 carcinogen. Plant-based diets are linked to lower rates of colorectal, breast, and prostate cancer.' },
  { icon: <Globe size={22} />,  color: '#74b9ff', title: 'Gut Microbiome',
    desc: 'High-fibre plant foods feed beneficial gut bacteria, promoting a diverse microbiome linked to better immunity, mood, and metabolic health.' },
  { icon: <Leaf size={22} />,   color: '#a29bfe', title: 'Longevity',
    desc: 'Blue Zone populations — the world\'s longest-lived people — eat predominantly plant-based diets, with meat only a few times per month.' },
];

const veganMythBusters = [
  { myth: '"You can\'t get enough protein on a vegan diet"',
    fact: 'Vegans easily meet protein needs through legumes, tofu, tempeh, seitan, and quinoa. Many elite athletes thrive on plant-based diets.' },
  { myth: '"Vegan diets are always expensive"',
    fact: 'Staples like lentils, rice, oats, beans, and seasonal vegetables are among the most affordable foods available.' },
  { myth: '"Vegans are always nutrient-deficient"',
    fact: 'A well-planned vegan diet meets all nutritional needs. B12 supplementation is essential — but so is vitamin D for most omnivores.' },
  { myth: '"Plant-based food is bland and boring"',
    fact: 'Indian dal, Ethiopian stews, Mexican bean dishes, Lebanese mezze — world cuisines are predominantly plant-based and bursting with flavour.' },
];

const veganTransitionTips = [
  { step: '01', title: 'Start with one vegan meal a day',    desc: 'Swap breakfast to porridge, smoothies, or avocado toast. Build from there.' },
  { step: '02', title: 'Replace meat with legumes first',    desc: 'Lentil bolognese, chickpea curry, black bean tacos — familiar dishes, plant-based.' },
  { step: '03', title: 'Explore plant milks',                desc: 'Try oat, almond, soy, and coconut milks. Most find a favourite within a week.' },
  { step: '04', title: 'Stock your pantry smartly',          desc: 'Tinned legumes, nutritional yeast, tahini, nuts, seeds & whole grains are vegan essentials.' },
  { step: '05', title: 'Supplement B12 from day one',        desc: 'Don\'t wait. Start a B12 supplement immediately when transitioning to vegan.' },
  { step: '06', title: 'Connect with community',             desc: 'Join local vegan groups, follow plant-based chefs, and use recipe apps to stay inspired.' },
];

/* ─────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────── */
export default function HealthyLifestylePage() {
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









          {/* ══════════════════════════════════════
              VEGAN NUTRITION SECTION HEADER
          ══════════════════════════════════════ */}
          <div data-aos="zoom-in" style={{
            background: '#c4b0d8',
            backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '36px 40px', marginBottom: 60,
            display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap',
            boxShadow: '0 8px 32px rgba(162,155,254,0.2)',
          }}>
            <div style={{ flex: '1 1 260px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: '2.2rem' }}>🌱</span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#222', margin: 0 }}>Vegan Nutrition</h2>
              </div>
              <p style={{ color: '#444', fontSize: '1rem', lineHeight: 1.75, margin: 0 }}>
                A well-planned vegan diet is one of the healthiest choices you can make — for your body, animals, and the planet. Explore everything you need to know below.
              </p>
            </div>
            <div style={{ flex: '1 1 260px' }}>
              <img src="https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=700"
                alt="Colourful vegan bowl"
                style={{ width: '100%', borderRadius: 14, objectFit: 'cover', boxShadow: '0 6px 24px rgba(0,0,0,0.18)', display: 'block' }} />
            </div>
          </div>

          {/* Vegan Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 60 }}>
            {veganStats.map((s, i) => (
              <div key={i} data-aos="zoom-in" data-aos-delay={i * 100} style={{
                background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)',
                borderRadius: 16, padding: '24px 18px', textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#6c5ce7', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.8rem', color: '#555', marginTop: 8, lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Key Nutrients heading */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#222', margin: 0 }}>🧬 Key Nutrients for Vegans</h2>
            <p style={{ color: '#555', margin: '8px 0 0', fontSize: '0.93rem' }}>What every vegan needs to monitor and how to get enough</p>
          </div>

          {/* Nutrient Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 22, marginBottom: 60 }}>
            {veganNutrients.map((n, i) => (
              <div key={i} data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'} data-aos-delay={i * 70}
                style={{
                  background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(14px)',
                  borderRadius: 18, padding: '24px 22px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                  borderLeft: `4px solid ${n.color}`,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.07)'; }}
              >
                <div style={{ color: n.color, marginBottom: 12 }}>{n.icon}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#222', margin: '0 0 8px' }}>{n.title}</h3>
                <p style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.6, margin: '0 0 12px' }}>{n.desc}</p>
                <div style={{ background: `${n.color}22`, borderRadius: 8, padding: '8px 12px', fontSize: '0.8rem', color: '#333', fontWeight: 600 }}>
                  💡 {n.tip}
                </div>
              </div>
            ))}
          </div>



          {/* Vegan Meal Plan */}
          <div data-aos="fade-up" style={{
            background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '36px 32px', marginBottom: 60,
            boxShadow: '0 6px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>
               Sample Vegan Day Plan
            </h2>
            <p style={{ color: '#666', margin: '0 0 24px', fontSize: '0.88rem' }}>
              A nutritionally complete, whole-food vegan day — ~1,800 kcal
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {veganMealPlan.map((m, i) => (
                <div key={i} data-aos="fade-up" data-aos-delay={i * 80}
                  style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 14, padding: '16px 18px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', transition: 'transform 0.2s', borderLeft: '3px solid #a29bfe' }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(5px)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateX(0)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <span style={{ fontSize: '1.2rem' }}>{m.icon}</span>
                    <span style={{ fontWeight: 800, fontSize: '0.88rem', color: '#333', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{m.meal}</span>
                  </div>
                  {m.items.map((item, j) => (
                    <div key={j} style={{ fontSize: '0.83rem', color: '#555', marginBottom: 4 }}>• {item}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Awareness / Health Benefits heading */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#222', margin: 0 }}> Vegan Awareness & Health Benefits</h2>
            <p style={{ color: '#555', margin: '8px 0 0', fontSize: '0.93rem' }}>Science-backed reasons why going plant-based transforms your health</p>
          </div>

          {/* Awareness Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 60 }}>
            {veganAwarenessCards.map((h, i) => (
              <div key={i} data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'} data-aos-delay={i * 80}
                style={{
                  background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(14px)',
                  borderRadius: 18, padding: '24px 22px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                  borderTop: `4px solid ${h.color}`,
                  transition: 'transform 0.3s, box-shadow 0.3s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-5px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 14px 36px rgba(0,0,0,0.12)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.07)'; }}
              >
                <div style={{ color: h.color, marginBottom: 12 }}>{h.icon}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#222', margin: '0 0 8px' }}>{h.title}</h3>
                <p style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.65, margin: 0 }}>{h.desc}</p>
              </div>
            ))}
          </div>

          {/* Environmental Impact strip */}
          <div data-aos="fade-up" style={{
            background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '36px 32px', marginBottom: 60,
            boxShadow: '0 6px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>
              🌍 Environmental Impact of a Vegan Diet
            </h2>
            <p style={{ color: '#666', margin: '0 0 26px', fontSize: '0.88rem' }}>Your plate has a planetary footprint — plant-based eating dramatically reduces it</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
              {[
                { icon: '🌿', stat: '73%',  label: 'Reduction in food carbon footprint by switching to plant-based eating' },
                { icon: '💧', stat: '50x',  label: 'Less water needed to produce plant protein vs beef protein' },
                { icon: '🌾', stat: '18x',  label: 'More land required to produce the same calories from beef vs plants' },
                { icon: '🐟', stat: '55%',  label: 'Of global fish stocks are fully exploited — plants reduce ocean pressure' },
              ].map((f, i) => (
                <div key={i} data-aos="zoom-in" data-aos-delay={i * 80}
                  style={{ background: 'rgba(255,255,255,0.75)', borderRadius: 14, padding: '22px 16px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', transition: 'transform 0.3s' }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'}
                >
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>{f.icon}</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#6c5ce7', lineHeight: 1 }}>{f.stat}</div>
                  <div style={{ fontSize: '0.78rem', color: '#555', marginTop: 8, lineHeight: 1.5 }}>{f.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Myth Busters */}
          <div data-aos="fade-up" style={{
            background: 'rgba(255,255,255,0.58)', backdropFilter: 'blur(12px)',
            borderRadius: 24, padding: '36px 32px', marginBottom: 60,
            boxShadow: '0 6px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 data-aos="fade-right" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>
              🚫 Vegan Myth Busters
            </h2>
            <p style={{ color: '#666', margin: '0 0 24px', fontSize: '0.88rem' }}>Common misconceptions — debunked with facts</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {veganMythBusters.map((m, i) => (
                <div key={i} data-aos="fade-left" data-aos-delay={i * 80}
                  style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 14, padding: '18px 22px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderLeft: '4px solid #a29bfe' }}
                >
                  <div style={{ fontSize: '0.82rem', color: '#c0392b', fontWeight: 700, marginBottom: 6, textDecoration: 'line-through', opacity: 0.75 }}>
                    ✗ {m.myth}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#6c5ce7', fontWeight: 600 }}>
                    ✓ {m.fact}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How to Transition */}
          <div data-aos="fade-right" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#222', margin: 0 }}>🚀 How to Transition to Vegan</h2>
            <p style={{ color: '#555', margin: '8px 0 0', fontSize: '0.93rem' }}>Practical steps to make the shift sustainable and enjoyable</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, marginBottom: 60 }}>
            {veganTransitionTips.map((t, i) => (
              <div key={i} data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'} data-aos-delay={i * 80}
                style={{ background: 'rgba(255,255,255,0.68)', backdropFilter: 'blur(12px)', borderRadius: 18, padding: '22px 20px', boxShadow: '0 4px 16px rgba(0,0,0,0.07)', display: 'flex', gap: 16, alignItems: 'flex-start', transition: 'transform 0.3s' }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'}
              >
                <div style={{ background: 'linear-gradient(135deg, #a29bfe, #fd79a8)', color: '#fff', borderRadius: 10, padding: '6px 10px', fontWeight: 900, fontSize: '0.8rem', minWidth: 36, textAlign: 'center', flexShrink: 0 }}>
                  {t.step}
                </div>
                <div>
                  <h3 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#222', margin: '0 0 6px' }}>{t.title}</h3>
                  <p style={{ fontSize: '0.83rem', color: '#555', lineHeight: 1.55, margin: 0 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Vegan Food Gallery */}
          <div data-aos="fade-up" style={{ marginBottom: 60 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#222', margin: '0 0 20px' }}>🌈 The Colours of Plant-Based Eating</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
              {[
                { src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500', alt: 'Colourful vegan plate' },
                { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=500', alt: 'Fresh salad' },
                { src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=500', alt: 'Healthy bowl' },
                { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=500', alt: 'Vegan dish' },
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

          {/* ══════════════════════════════════════
              FINAL CTA BANNER
          ══════════════════════════════════════ */}
          <div data-aos="zoom-in-up" style={{
            background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(14px)',
            borderRadius: 24, padding: '40px 36px', textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 14 }}>🌿</div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#222', margin: '0 0 12px' }}>
              Ready to start your journey?
            </h2>
            <p style={{ color: '#555', fontSize: '1rem', maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.7 }}>
              Book a free consultation with one of our certified nutritionists and get a personalised healthy lifestyle or vegan nutrition plan tailored just for you.
            </p>
            <Link href="/contact"
              style={{ display: 'inline-block', background: 'linear-gradient(135deg, #a29bfe, #fd79a8)', color: '#fff', padding: '14px 36px', borderRadius: 50, fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 6px 20px rgba(162,155,254,0.45)', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 28px rgba(162,155,254,0.6)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 20px rgba(162,155,254,0.45)'; }}
            >
              Book a Free Consultation
            </Link>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}
