'use client';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import {
  Star, Award, Calendar, ArrowRight, X, Phone, Mail,
  MapPin, Clock, DollarSign, BookOpen, Globe, Search,
} from 'lucide-react';

/* ─── Types ─────────────────────────────────────── */
interface NProfile {
  _id: string;
  name: string;
  nutritionCategory: string;
  specialization: string;
  qualification: string;
  experience: string;
  bio: string;
  certifications: string[];
  languages: string[];
  profilePhoto?: string;
  availability?: string;
  consultationFee?: number;
  consultationMode?: string;
  location?: string;
  email: string;
  phone: string;
}

/* ─── Category colours ───────────────────────────── */
const CATEGORY_COLOR: Record<string, string> = {
  'Pregnancy Nutritionist':                   '#EC4899',
  'Pre and Post Pregnancy Nutritionist':       '#EC4899',
  'Pediatric Nutritionist':                   '#10B981',
  'Vegan Nutritionist':                       '#22C55E',
  'Bodybuilding Nutritionist':                '#EF4444',
  'Weight Gain and Weight Loss Nutritionist': '#7C3AED',
  'Healthy Lifestyle Nutritionist':           '#06B6D4',
};

function colorFor(cat: string) {
  return CATEGORY_COLOR[cat] || '#F59E0B';
}

/* ─── Detail Modal ───────────────────────────────── */
function ProfileModal({ profile, onClose }: { profile: NProfile; onClose: () => void }) {
  const color = colorFor(profile.nutritionCategory);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        style={{ background: '#fff', borderRadius: 24, maxWidth: 680, width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 24px 80px rgba(0,0,0,0.2)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Hero band */}
        <div style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)`, padding: '32px 32px 0', position: 'relative' }}>
          <button onClick={onClose}
            style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(255,255,255,0.85)', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <X size={18} color="#374151" />
          </button>

          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-end', flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{ width: 90, height: 90, borderRadius: '50%', border: `3px solid ${color}`, overflow: 'hidden', background: `${color}22`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {profile.profilePhoto
                ? <img src={profile.profilePhoto} alt={profile.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontSize: 36, fontWeight: 800, color }}>{profile.name[0]}</span>
              }
            </div>
            <div style={{ paddingBottom: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1E1B4B', margin: '0 0 4px' }}>{profile.name}</h2>
              <span style={{ fontSize: 12, padding: '4px 14px', borderRadius: 50, background: color, color: '#fff', fontWeight: 700 }}>
                {profile.nutritionCategory}
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '28px 32px' }}>
          {/* Key info row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
            {[
              { icon: <BookOpen size={14} />, label: 'Qualification', value: profile.qualification },
              { icon: <Award size={14} />,    label: 'Experience',    value: profile.experience },
              { icon: <Star size={14} />,     label: 'Specialization',value: profile.specialization },
              profile.location ? { icon: <MapPin size={14} />, label: 'Location', value: profile.location } : null,
              profile.consultationMode ? { icon: <Globe size={14} />, label: 'Mode', value: profile.consultationMode } : null,
              profile.availability ? { icon: <Clock size={14} />, label: 'Availability', value: profile.availability } : null,
              profile.consultationFee ? { icon: <DollarSign size={14} />, label: 'Fee', value: `₹${profile.consultationFee} / session` } : null,
            ].filter(Boolean).map((item, i) => (
              <div key={i} style={{ background: 'rgba(124,58,237,0.04)', borderRadius: 12, padding: '12px 14px', border: '1px solid rgba(124,58,237,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: color, marginBottom: 4 }}>{item!.icon}<span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item!.label}</span></div>
                <p style={{ fontSize: 13, color: '#1E1B4B', fontWeight: 600, margin: 0 }}>{item!.value}</p>
              </div>
            ))}
          </div>

          {/* Bio */}
          {profile.bio && (
            <div style={{ marginBottom: 22 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>About</h3>
              <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.75, margin: 0 }}>{profile.bio}</p>
            </div>
          )}

          {/* Certifications */}
          {profile.certifications?.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Certifications</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {profile.certifications.map(c => (
                  <span key={c} style={{ fontSize: 12, padding: '5px 14px', borderRadius: 50, background: `${color}14`, color, fontWeight: 700, border: `1px solid ${color}30` }}>{c}</span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {profile.languages?.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Languages</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {profile.languages.map(l => (
                  <span key={l} style={{ fontSize: 12, padding: '5px 14px', borderRadius: 50, background: 'rgba(16,185,129,0.1)', color: '#059669', fontWeight: 700, border: '1px solid rgba(16,185,129,0.2)' }}>{l}</span>
                ))}
              </div>
            </div>
          )}

          {/* Contact */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
            <a href={`mailto:${profile.email}`}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 16px', borderRadius: 12, background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.15)', textDecoration: 'none', color: '#7C3AED', fontWeight: 600, fontSize: 13 }}>
              <Mail size={15} /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 16px', borderRadius: 12, background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.15)', textDecoration: 'none', color: '#7C3AED', fontWeight: 600, fontSize: 13 }}>
              <Phone size={15} /> {profile.phone}
            </a>
          </div>

          {/* Book CTA */}
          <Link href="/auth/register" style={{ textDecoration: 'none' }}>
            <button style={{ width: '100%', padding: '15px', borderRadius: 14, border: 'none', cursor: 'pointer', background: `linear-gradient(135deg,${color},${color}bb)`, color: '#fff', fontWeight: 700, fontSize: 15, fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Calendar size={16} /> Book Consultation
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────── */
export default function NutritionistsPage() {
  const [profiles, setProfiles]         = useState<NProfile[]>([]);
  const [loading, setLoading]           = useState(true);
  const [search, setSearch]             = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selected, setSelected]         = useState<NProfile | null>(null);

  useEffect(() => {
    fetch('/api/nutritionist-profile')          // returns only Approved by default
      .then(r => r.json())
      .then(d => setProfiles(d.profiles ?? []))
      .catch(() => setProfiles([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(profiles.map(p => p.nutritionCategory)))];

  const filtered = profiles.filter(p => {
    const matchCat    = categoryFilter === 'All' || p.nutritionCategory === categoryFilter;
    const matchSearch = [p.name, p.specialization, p.nutritionCategory, p.location ?? '']
      .join(' ').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 50%, #f8ebf3 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* ── Hero ── */}
      <div style={{ display: 'flex', minHeight: '55vh', paddingTop: 80 }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover', backgroundPosition: 'center',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent, rgba(253,251,251,1))' }} />
        </div>
        <div style={{ flex: 1.2, padding: '80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(236,72,153,0.06) 0%, rgba(124,58,237,0.08) 100%)' }}>
          <div style={{ display: 'inline-flex', marginBottom: 20, background: 'rgba(236,72,153,0.1)', color: '#C2185B', padding: '8px 16px', borderRadius: 20, fontWeight: 700, fontSize: 14, width: 'fit-content', border: '1px solid rgba(236,72,153,0.2)' }}>
            Our Nutritionists
          </div>
          <h1 style={{ fontFamily: 'cursive', fontSize: '3.2rem', color: '#1E1B4B', marginBottom: 20, lineHeight: 1.2 }}>
            Certified<br />Nutrition Experts
          </h1>
          <p style={{ color: '#6B7280', fontSize: '1.1rem', maxWidth: 480, marginBottom: 36, lineHeight: 1.8 }}>
            Consult with India&apos;s top certified dietitians and nutrition advisors — get your personalised meal plan today.
          </p>
          <Link href="/auth/register">
            <button style={{ padding: '16px 40px', fontSize: '1.1rem', fontWeight: 700, background: 'linear-gradient(135deg, #EC4899, #7C3AED)', color: '#fff', border: 'none', borderRadius: 30, cursor: 'pointer', boxShadow: '0 10px 25px rgba(236,72,153,0.3)', display: 'inline-flex', alignItems: 'center', gap: 10, transition: 'transform 0.2s', fontFamily: 'inherit' }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              Book Consultation <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </div>

      {/* ── Section ── */}
      <section style={{ padding: '80px 20px', maxWidth: 1200, margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
            Meet Our <span style={{ background: 'linear-gradient(135deg, #EC4899, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Nutrition Experts</span>
          </h2>
          <p style={{ color: '#6B7280', fontSize: 17, maxWidth: 500, margin: '0 auto' }}>
            Qualified professionals ready to guide your health transformation
          </p>
        </div>

        {/* Search + Category filter */}
        {!loading && profiles.length > 0 && (
          <div style={{ display: 'flex', gap: 14, marginBottom: 40, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
            {/* Search */}
            <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 360 }}>
              <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name, specialization…"
                style={{ width: '100%', padding: '12px 16px 12px 40px', borderRadius: 12, border: '2px solid rgba(124,58,237,0.15)', fontSize: 14, fontFamily: 'inherit', outline: 'none', background: '#fff', color: '#1E1B4B' }}
              />
            </div>
            {/* Category pills */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setCategoryFilter(cat)}
                  style={{
                    padding: '8px 16px', borderRadius: 50, border: `2px solid ${categoryFilter === cat ? '#7C3AED' : 'rgba(124,58,237,0.18)'}`,
                    background: categoryFilter === cat ? 'rgba(124,58,237,0.1)' : '#fff',
                    color: categoryFilter === cat ? '#7C3AED' : '#6B7280',
                    fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
                    fontFamily: 'inherit',
                  }}>
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <div style={{ width: 40, height: 40, border: '4px solid rgba(124,58,237,0.2)', borderTop: '4px solid #7C3AED', borderRadius: '50%', animation: 'spin-slow 0.8s linear infinite', margin: '0 auto 16px' }} />
            <p style={{ color: '#6B7280', fontSize: 16 }}>Loading nutritionists…</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🥗</div>
            <p style={{ color: '#6B7280', fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
              {profiles.length === 0 ? 'No nutritionists available yet' : 'No matches found'}
            </p>
            <p style={{ color: '#9CA3AF', fontSize: 14 }}>
              {profiles.length === 0 ? 'Check back soon — our team is being onboarded.' : 'Try adjusting your search or category filter.'}
            </p>
          </div>
        )}

        {/* Cards grid */}
        {!loading && filtered.length > 0 && (
          <div className="trainers-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28 }}>
            {filtered.map(n => {
              const color = colorFor(n.nutritionCategory);
              const initials = n.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
              return (
                <div key={n._id}
                  onClick={() => setSelected(n)}
                  style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.07)', border: '1px solid rgba(124,58,237,0.08)', transition: 'all 0.35s ease', cursor: 'pointer' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${color}22`; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.07)'; }}
                >
                  {/* Photo */}
                  <div style={{ height: 210, overflow: 'hidden', position: 'relative', background: `${color}18` }}>
                    {n.profilePhoto ? (
                      <img src={n.profilePhoto} alt={n.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.07)')}
                        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, fontWeight: 900, color, opacity: 0.4 }}>
                        {initials}
                      </div>
                    )}
                    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${color}55, transparent)` }} />
                    {/* Category pill on image */}
                    <div style={{ position: 'absolute', bottom: 12, left: 12, background: color, color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 50, letterSpacing: '0.3px' }}>
                      {n.nutritionCategory.replace(' Nutritionist', '')}
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: 22 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                      <div style={{ width: 50, height: 50, borderRadius: '50%', background: `linear-gradient(135deg,${color},${color}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: '#fff', flexShrink: 0 }}>
                        {initials}
                      </div>
                      <div>
                        <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 2, color: '#1E1B4B' }}>{n.name}</h3>
                        <div style={{ fontSize: 12, color, fontWeight: 600 }}>{n.specialization}</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 14, marginBottom: 14, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Award size={13} color="#9CA3AF" />
                        <span style={{ fontSize: 13, color: '#6B7280' }}>{n.experience}</span>
                      </div>
                      {n.location && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <MapPin size={13} color="#9CA3AF" />
                          <span style={{ fontSize: 13, color: '#6B7280' }}>{n.location}</span>
                        </div>
                      )}
                      {n.consultationFee && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <span style={{ fontSize: 13, color: '#6B7280' }}>₹{n.consultationFee}</span>
                        </div>
                      )}
                    </div>

                    {/* Certifications tags */}
                    {n.certifications?.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                        {n.certifications.slice(0, 3).map(tag => (
                          <span key={tag} style={{ padding: '3px 10px', background: `${color}15`, color, borderRadius: 50, fontSize: 11, fontWeight: 700, border: `1px solid ${color}30` }}>{tag}</span>
                        ))}
                        {n.certifications.length > 3 && <span style={{ padding: '3px 10px', background: 'rgba(100,116,139,0.1)', color: '#64748B', borderRadius: 50, fontSize: 11, fontWeight: 700 }}>+{n.certifications.length - 3}</span>}
                      </div>
                    )}

                    <button
                      style={{ width: '100%', padding: '12px', borderRadius: 12, border: 'none', cursor: 'pointer', background: `linear-gradient(135deg,${color},${color}cc)`, color: 'white', fontWeight: 700, fontSize: 13, fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'opacity 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                      onClick={e => { e.stopPropagation(); setSelected(n); }}
                    >
                      <Calendar size={14} /> View Profile & Book
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />

      {/* Detail modal */}
      {selected && <ProfileModal profile={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
