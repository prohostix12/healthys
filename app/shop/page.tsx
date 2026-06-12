'use client';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { useState, useEffect } from 'react';
import { ShoppingCart, Star, Heart, Filter, ArrowRight } from 'lucide-react';

const categories = ['All', 'Nutrition', 'Supplements', 'Equipment', 'Medical', 'Wearables'];

/* ── Static fallback shown while DB loads or if empty ─────── */
const staticProducts = [
  { _id: 's1', name: 'Whey Protein 1kg',       category: 'Supplements', price: 1499, rating: 4.8, reviews: 284, color: '#7C3AED', badge: 'Best Seller', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=400' },
  { _id: 's2', name: 'Omega-3 Fish Oil',        category: 'Supplements', price:  699, rating: 4.7, reviews: 198, color: '#06B6D4', badge: null,          image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400' },
  { _id: 's3', name: 'Resistance Band Set',     category: 'Equipment',   price:  599, rating: 4.9, reviews: 156, color: '#EC4899', badge: 'New',          image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&q=80&w=400' },
  { _id: 's4', name: 'Multivitamin Daily Pack', category: 'Medical',     price:  449, rating: 4.6, reviews: 134, color: '#F59E0B', badge: null,          image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&q=80&w=400' },
  { _id: 's5', name: 'Chia Seeds 500g',         category: 'Nutrition',   price:  299, rating: 4.8, reviews: 220, color: '#10B981', badge: 'Organic',      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400' },
  { _id: 's6', name: 'Yoga Mat Premium',        category: 'Equipment',   price:  899, rating: 4.9, reviews: 312, color: '#7C3AED', badge: null,          image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400' },
  { _id: 's7', name: 'Protein Bar Box (12pc)',  category: 'Nutrition',   price:  799, rating: 4.7, reviews: 176, color: '#EF4444', badge: null,          image: 'https://images.unsplash.com/photo-1604671801908-6f0c6a092c05?auto=format&fit=crop&q=80&w=400' },
  { _id: 's8', name: 'Digital Food Scale',      category: 'Medical',     price:  649, rating: 4.5, reviews:  98, color: '#94A3B8', badge: null,          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400' },
  { _id: 's9', name: 'Green Tea Extract 60ct',  category: 'Supplements', price:  349, rating: 4.6, reviews: 145, color: '#10B981', badge: null,          image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400' },
];

export default function ShopPage() {
  const [active, setActive] = useState('All');
  const [cart,   setCart]   = useState<string[]>([]);
  const [wished, setWished] = useState<string[]>([]);
  const [products, setProducts] = useState(staticProducts);

  /* Fetch active products from DB; fall back to static if empty */
  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(d => { if (d.success && d.products?.length > 0) setProducts(d.products); })
      .catch(() => {/* keep static */});
  }, []);

  const filtered = active === 'All' ? products : products.filter(p => p.category === active);

  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 50%, #f8ebf3 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* Hero */}
      <div className="shop-hero" style={{ display: 'flex', minHeight: '50vh', paddingTop: 80 }}>
        {/* Left — background image */}
        <div className="shop-hero-image" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover', backgroundPosition: 'center',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent, rgba(253,251,251,1))' }} />
        </div>

        {/* Right — copy */}
        <div className="shop-hero-content" style={{ flex: 1.2, padding: '70px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(245,158,11,0.07) 0%, rgba(124,58,237,0.07) 100%)' }}>
          <div style={{ display: 'inline-flex', marginBottom: 20, background: 'rgba(16,185,129,0.1)', color: '#059669', padding: '8px 16px', borderRadius: 20, fontWeight: 700, fontSize: 14, width: 'fit-content', border: '1px solid rgba(16,185,129,0.2)' }}>
            Health Shop
          </div>
          <h1 style={{ fontFamily: 'cursive', fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#1E1B4B', marginBottom: 20, lineHeight: 1.2 }}>
            Shop Health<br />Products
          </h1>
          <p style={{ color: '#6B7280', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', maxWidth: 460, marginBottom: 36, lineHeight: 1.8 }}>
            Premium supplements, nutrition products, fitness equipment & medical devices — all in one place.
          </p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { value: '500+', label: 'Products' },
              { value: 'Free', label: 'Delivery ₹999+' },
              { value: '100%', label: 'Authentic' },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 28, fontWeight: 900, background: 'linear-gradient(135deg,#7C3AED,#EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.value}</div>
                <div style={{ fontSize: 13, color: '#9CA3AF', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter + Products */}
      <section style={{ padding: '60px 20px', maxWidth: 1200, margin: '0 auto' }}>
        {/* Filter bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Filter size={16} color="#6B7280" />
          {categories.map((c) => (
            <button key={c} onClick={() => setActive(c)} style={{
              padding: '9px 22px', borderRadius: 50, cursor: 'pointer',
              fontFamily: 'inherit', fontWeight: 700, fontSize: 13,
              background: active === c ? 'linear-gradient(135deg,#7C3AED,#EC4899)' : '#fff',
              color: active === c ? 'white' : '#6B7280',
              transition: 'all 0.25s',
              boxShadow: active === c ? '0 6px 20px rgba(124,58,237,0.3)' : '0 2px 10px rgba(0,0,0,0.06)',
              border: active === c ? 'none' : '1px solid rgba(124,58,237,0.12)',
            }}>
              {c}
            </button>
          ))}
        </div>

        {/* Cart notification */}
        {cart.length > 0 && (
          <div style={{ padding: '14px 24px', borderRadius: 14, marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, background: 'rgba(124,58,237,0.07)', border: '1px solid rgba(124,58,237,0.15)', boxShadow: '0 4px 20px rgba(124,58,237,0.1)' }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: '#374151' }}>🛒 {cart.length} item{cart.length > 1 ? 's' : ''} in cart</span>
            <button className="btn-primary" style={{ padding: '8px 22px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>View Cart <ArrowRight size={13} /></span>
            </button>
          </div>
        )}

        {/* Products grid */}
        <div className="shop-products-grid">
          {filtered.map((p) => (
            <div key={p._id} style={{
              background: '#fff', borderRadius: 24, overflow: 'hidden',
              boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
              border: '1px solid rgba(124,58,237,0.08)',
              position: 'relative', transition: 'all 0.35s ease',
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${p.color}20`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.07)'; }}
            >
              {/* Image */}
              <div style={{ height: 180, overflow: 'hidden', position: 'relative' }}>
                <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                {p.badge && (
                  <div style={{ position: 'absolute', top: 12, left: 12, background: p.color, color: 'white', padding: '4px 12px', borderRadius: 50, fontSize: 11, fontWeight: 700, boxShadow: `0 4px 12px ${p.color}50` }}>{p.badge}</div>
                )}
                <button onClick={() => setWished((w) => w.includes(p._id) ? w.filter((x) => x !== p._id) : [...w, p._id])}
                  style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.15)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  <Heart size={16} color={wished.includes(p._id) ? '#EF4444' : '#9CA3AF'} fill={wished.includes(p._id) ? '#EF4444' : 'none'} />
                </button>
              </div>
              {/* Content */}
              <div style={{ padding: 20 }}>
                <div style={{ fontSize: 11, color: p.color, fontWeight: 700, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.8 }}>{p.category}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: '#1E1B4B' }}>{p.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
                  <Star size={13} color="#F59E0B" fill="#F59E0B" />
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>{p.rating}</span>
                  <span style={{ fontSize: 12, color: '#9CA3AF' }}>({p.reviews} reviews)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: p.color }}>₹{p.price}</div>
                  <button onClick={() => setCart((c) => cart.includes(p._id) ? c : [...c, p._id])}
                    style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', borderRadius: 12, border: 'none', cursor: 'pointer', background: cart.includes(p._id) ? `${p.color}20` : `linear-gradient(135deg,${p.color},${p.color}cc)`, color: cart.includes(p._id) ? p.color : 'white', fontWeight: 700, fontSize: 13, fontFamily: 'inherit', transition: 'all 0.2s' }}
                  >
                    <ShoppingCart size={14} /> {cart.includes(p._id) ? 'Added ✓' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <style>{`
        /* ── Products grid ── */
        .shop-products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .shop-products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .shop-hero-content {
            padding: 50px 36px !important;
          }
        }

        /* ── Mobile ── */
        @media (max-width: 640px) {
          .shop-hero {
            flex-direction: column !important;
            min-height: unset !important;
          }
          .shop-hero-image {
            height: 200px;
            flex: unset !important;
          }
          .shop-hero-content {
            flex: unset !important;
            padding: 32px 20px !important;
          }
          .shop-products-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
}
