'use client';
import { useEffect, useState } from 'react';
import {
  Search, MapPin, Clock, DollarSign, X, Calendar,
  Award, BookOpen, Globe, Phone, Mail, CheckCircle,
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

/* ── Types ──────────────────────────────────────────────── */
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

const CATEGORY_COLOR: Record<string, string> = {
  'Pregnancy Nutritionist':                   '#EC4899',
  'Pre and Post Pregnancy Nutritionist':       '#EC4899',
  'Pediatric Nutritionist':                   '#10B981',
  'Vegan Nutritionist':                       '#22C55E',
  'Bodybuilding Nutritionist':                '#EF4444',
  'Weight Gain and Weight Loss Nutritionist': '#7C3AED',
  'Healthy Lifestyle Nutritionist':           '#06B6D4',
};
const colorFor = (cat: string) => CATEGORY_COLOR[cat] || '#F59E0B';

/* ── Booking Modal ─────────────────────────────────────── */
function BookingModal({ profile, onClose }: { profile: NProfile; onClose: () => void }) {
  const [saving, setSaving] = useState(false);
  const [done, setDone]     = useState(false);
  const [form, setForm]     = useState({
    userName: '', userEmail: '', userPhone: '',
    appointmentDate: '', slot: '', consultationType: 'Online', notes: '',
  });
  const up = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.userName || !form.userEmail || !form.userPhone || !form.appointmentDate) {
      toast.error('Please fill all required fields'); return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type:             'nutritionist',
          nutritionistId:   profile._id,
          nutritionistName: profile.name,
          userName:         form.userName,
          userEmail:        form.userEmail,
          userPhone:        form.userPhone,
          appointmentDate:  new Date(form.appointmentDate),
          slot:             form.slot,
          consultationType: form.consultationType,
          notes:            form.notes,
          status:           'pending',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed');
      setDone(true);
      toast.success('Appointment booked successfully!');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    border: '1.5px solid rgba(124,58,237,0.2)',
    fontSize: 13, fontFamily: 'inherit', outline: 'none',
    background: 'rgba(255,255,255,0.05)', color: '#E2E8F0',
    transition: 'border-color 0.2s',
  };
  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6,
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
      <div style={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20, maxWidth: 540, width: '100%', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 24px 0' }}>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>📅 Book Appointment</h2>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 8, padding: 8, cursor: 'pointer', color: '#fff', display: 'flex' }}><X size={16} /></button>
        </div>

        {done ? (
          <div style={{ padding: 40, textAlign: 'center' }}>
            <CheckCircle size={56} color="#10B981" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>Booking Confirmed!</h3>
            <p style={{ color: '#94A3B8', fontSize: 14, marginBottom: 24 }}>Your appointment request with <strong>{profile.name}</strong> has been sent. You'll be notified once confirmed.</p>
            <button onClick={onClose} style={{ padding: '11px 28px', borderRadius: 50, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff', fontWeight: 700 }}>Done</button>
          </div>
        ) : (
          <form onSubmit={handleBook} style={{ padding: '20px 24px 28px' }}>
            {/* Nutritionist info strip */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, padding: '12px 16px', background: 'rgba(124,58,237,0.08)', borderRadius: 12, border: '1px solid rgba(124,58,237,0.2)' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: `${colorFor(profile.nutritionCategory)}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {profile.profilePhoto
                  ? <img src={profile.profilePhoto} alt={profile.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span style={{ fontSize: 18, fontWeight: 800, color: colorFor(profile.nutritionCategory) }}>{profile.name[0]}</span>
                }
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{profile.name}</div>
                <div style={{ fontSize: 12, color: colorFor(profile.nutritionCategory), fontWeight: 600 }}>{profile.specialization}</div>
              </div>
              {profile.consultationFee && (
                <div style={{ marginLeft: 'auto', fontSize: 15, fontWeight: 800, color: '#A78BFA' }}>₹{profile.consultationFee}</div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Your Name *</label>
                <input style={inputStyle} value={form.userName} onChange={e => up('userName', e.target.value)} placeholder="Full name" />
              </div>
              <div>
                <label style={labelStyle}>Email *</label>
                <input style={inputStyle} type="email" value={form.userEmail} onChange={e => up('userEmail', e.target.value)} placeholder="you@email.com" />
              </div>
              <div>
                <label style={labelStyle}>Phone *</label>
                <input style={inputStyle} type="tel" value={form.userPhone} onChange={e => up('userPhone', e.target.value)} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label style={labelStyle}>Preferred Date *</label>
                <input style={inputStyle} type="date" value={form.appointmentDate} onChange={e => up('appointmentDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]} />
              </div>
              <div>
                <label style={labelStyle}>Preferred Time</label>
                <input style={inputStyle} type="time" value={form.slot} onChange={e => up('slot', e.target.value)} />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Consultation Type</label>
                <select style={inputStyle} value={form.consultationType} onChange={e => up('consultationType', e.target.value)}>
                  <option value="Online">Online</option>
                  <option value="In-Person">In-Person</option>
                  <option value="Both">Either (Online or In-Person)</option>
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Notes / Message</label>
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
                  value={form.notes} onChange={e => up('notes', e.target.value)}
                  placeholder="Any specific health concerns, queries, or message for the nutritionist…" />
              </div>
            </div>

            <button type="submit" disabled={saving}
              style={{ width: '100%', marginTop: 20, padding: '13px', borderRadius: 50, border: 'none', cursor: saving ? 'not-allowed' : 'pointer', background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: saving ? 0.7 : 1 }}>
              <Calendar size={16} /> {saving ? 'Booking…' : 'Confirm Booking'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ── Profile Modal ─────────────────────────────────────── */
function ProfileModal({ profile, onClose, onBook }: { profile: NProfile; onClose: () => void; onBook: () => void }) {
  const color = colorFor(profile.nutritionCategory);
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
      <div style={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20, maxWidth: 620, width: '100%', maxHeight: '88vh', overflowY: 'auto', boxShadow: '0 24px 80px rgba(0,0,0,0.5)' }} onClick={e => e.stopPropagation()}>
        {/* Hero */}
        <div style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)`, padding: '28px 28px 0', position: 'relative' }}>
          <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: 34, height: 34, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><X size={16} /></button>
          <div style={{ display: 'flex', gap: 18, alignItems: 'flex-end', paddingBottom: 20, flexWrap: 'wrap' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', border: `3px solid ${color}`, overflow: 'hidden', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {profile.profilePhoto
                ? <img src={profile.profilePhoto} alt={profile.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontSize: 30, fontWeight: 800, color }}>{profile.name[0]}</span>
              }
            </div>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 4px' }}>{profile.name}</h2>
              <span style={{ fontSize: 12, padding: '3px 12px', borderRadius: 50, background: color, color: '#fff', fontWeight: 700 }}>{profile.nutritionCategory}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '24px 28px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 20 }}>
            {[
              { icon: <BookOpen size={13} />, label: 'Qualification', value: profile.qualification },
              { icon: <Award size={13} />,    label: 'Experience',    value: profile.experience },
              profile.location ? { icon: <MapPin size={13} />, label: 'Location', value: profile.location } : null,
              profile.consultationMode ? { icon: <Globe size={13} />, label: 'Mode', value: profile.consultationMode } : null,
              profile.availability ? { icon: <Clock size={13} />, label: 'Availability', value: profile.availability } : null,
              profile.consultationFee ? { icon: <DollarSign size={13} />, label: 'Fee', value: `₹${profile.consultationFee}` } : null,
            ].filter(Boolean).map((item, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '10px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color, marginBottom: 4 }}>{item!.icon}<span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item!.label}</span></div>
                <p style={{ fontSize: 12, color: '#E2E8F0', fontWeight: 600, margin: 0 }}>{item!.value}</p>
              </div>
            ))}
          </div>

          {profile.specialization && (
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Specialization</p>
              <p style={{ fontSize: 14, color: color, fontWeight: 700, margin: 0 }}>{profile.specialization}</p>
            </div>
          )}

          {profile.bio && (
            <div style={{ marginBottom: 18 }}>
              <p style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>About</p>
              <p style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.7, margin: 0 }}>{profile.bio}</p>
            </div>
          )}

          {profile.certifications?.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Certifications</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {profile.certifications.map(c => <span key={c} style={{ fontSize: 12, padding: '4px 12px', borderRadius: 50, background: `${color}18`, color, fontWeight: 700, border: `1px solid ${color}30` }}>{c}</span>)}
              </div>
            </div>
          )}

          {profile.languages?.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Languages</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {profile.languages.map(l => <span key={l} style={{ fontSize: 12, padding: '4px 12px', borderRadius: 50, background: 'rgba(16,185,129,0.12)', color: '#6EE7B7', fontWeight: 700 }}>{l}</span>)}
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
            <a href={`mailto:${profile.email}`} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 14px', borderRadius: 10, background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.18)', textDecoration: 'none', color: '#A78BFA', fontWeight: 600, fontSize: 12 }}>
              <Mail size={13} /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 14px', borderRadius: 10, background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.18)', textDecoration: 'none', color: '#A78BFA', fontWeight: 600, fontSize: 12 }}>
              <Phone size={13} /> {profile.phone}
            </a>
          </div>

          <button onClick={onBook}
            style={{ width: '100%', padding: '14px', borderRadius: 50, border: 'none', cursor: 'pointer', background: `linear-gradient(135deg,${color},${color}bb)`, color: '#fff', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Calendar size={16} /> Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ─────────────────────────────────────────── */
export default function UserNutritionistsPage() {
  const [profiles, setProfiles]       = useState<NProfile[]>([]);
  const [loading, setLoading]         = useState(true);
  const [search, setSearch]           = useState('');
  const [catFilter, setCatFilter]     = useState('All');
  const [selected, setSelected]       = useState<NProfile | null>(null);
  const [booking, setBooking]         = useState<NProfile | null>(null);

  useEffect(() => {
    fetch('/api/nutritionist-profile')
      .then(r => r.json())
      .then(d => setProfiles(d.profiles ?? []))
      .catch(() => setProfiles([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(profiles.map(p => p.nutritionCategory)))];
  const filtered = profiles.filter(p => {
    const matchCat    = catFilter === 'All' || p.nutritionCategory === catFilter;
    const matchSearch = [p.name, p.specialization, p.nutritionCategory, p.location ?? '']
      .join(' ').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <Toaster position="top-center" />

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Find a Nutritionist 🥗</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Browse and book appointments with our certified nutrition experts</p>
      </div>

      {/* Search + Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: '1 1 260px', position: 'relative' }}>
          <Search size={15} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, specialization…"
            style={{ width: '100%', padding: '11px 14px 11px 38px', borderRadius: 12, border: '1.5px solid rgba(124,58,237,0.2)', background: 'rgba(255,255,255,0.04)', color: '#E2E8F0', fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
          />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setCatFilter(cat)}
              style={{ padding: '8px 16px', borderRadius: 50, border: `1.5px solid ${catFilter === cat ? '#7C3AED' : 'rgba(124,58,237,0.2)'}`, background: catFilter === cat ? 'rgba(124,58,237,0.18)' : 'transparent', color: catFilter === cat ? '#D8B4FE' : '#94A3B8', fontWeight: 600, fontSize: 12, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'inherit' }}>
              {cat === 'All' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ width: 36, height: 36, border: '3px solid rgba(124,58,237,0.3)', borderTop: '3px solid #7C3AED', borderRadius: '50%', animation: 'spin-slow 0.8s linear infinite', margin: '0 auto 14px' }} />
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Loading nutritionists…</p>
        </div>
      )}

      {/* Empty */}
      {!loading && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 0', color: '#64748B' }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>🥗</div>
          <p style={{ fontWeight: 600, marginBottom: 6 }}>{profiles.length === 0 ? 'No approved nutritionists yet' : 'No matches found'}</p>
          <p style={{ fontSize: 13 }}>Try adjusting your search or category filter.</p>
        </div>
      )}

      {/* Cards grid */}
      {!loading && filtered.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 22 }}>
          {filtered.map(p => {
            const color    = colorFor(p.nutritionCategory);
            const initials = p.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
            return (
              <div key={p._id}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 40px ${color}22`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
              >
                {/* Photo area */}
                <div style={{ height: 180, position: 'relative', background: `${color}18`, overflow: 'hidden' }}>
                  {p.profilePhoto
                    ? <img src={p.profilePhoto} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, fontWeight: 900, color, opacity: 0.3 }}>{initials}</div>
                  }
                  {/* Category pill */}
                  <div style={{ position: 'absolute', bottom: 10, left: 12, background: color, color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 50 }}>
                    {p.nutritionCategory.replace(' Nutritionist', '')}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '16px 18px 18px' }}>
                  {/* Avatar + name */}
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                    <div style={{ width: 46, height: 46, borderRadius: '50%', background: `linear-gradient(135deg,${color},${color}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, color: '#fff', flexShrink: 0, overflow: 'hidden' }}>
                      {p.profilePhoto ? <img src={p.profilePhoto} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: '#E2E8F0', margin: 0 }}>{p.name}</h3>
                      <p style={{ fontSize: 12, color, fontWeight: 600, margin: 0 }}>{p.specialization}</p>
                    </div>
                  </div>

                  {/* Meta row */}
                  <div style={{ display: 'flex', gap: 14, marginBottom: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4 }}>
                      🎓 {p.experience}
                    </span>
                    {p.location && <span style={{ fontSize: 12, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={11} /> {p.location}</span>}
                    {p.consultationFee && <span style={{ fontSize: 12, color: '#94A3B8' }}>₹{p.consultationFee}</span>}
                  </div>

                  {/* Cert tags */}
                  {p.certifications?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                      {p.certifications.slice(0, 3).map(c => (
                        <span key={c} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 50, background: `${color}18`, color, fontWeight: 700, border: `1px solid ${color}30` }}>{c}</span>
                      ))}
                      {p.certifications.length > 3 && <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 50, background: 'rgba(100,116,139,0.15)', color: '#94A3B8', fontWeight: 600 }}>+{p.certifications.length - 3}</span>}
                    </div>
                  )}

                  {/* CTA */}
                  <button
                    onClick={() => setSelected(p)}
                    style={{ width: '100%', padding: '11px', borderRadius: 12, border: 'none', cursor: 'pointer', background: `linear-gradient(135deg,${color},${color}bb)`, color: '#fff', fontWeight: 700, fontSize: 13, fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, transition: 'opacity 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
                    onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                  >
                    <Calendar size={14} /> View Profile &amp; Book
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Profile modal */}
      {selected && !booking && (
        <ProfileModal
          profile={selected}
          onClose={() => setSelected(null)}
          onBook={() => { setBooking(selected); setSelected(null); }}
        />
      )}

      {/* Booking modal */}
      {booking && (
        <BookingModal profile={booking} onClose={() => setBooking(null)} />
      )}
    </div>
  );
}
