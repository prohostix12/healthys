'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast, Toaster } from 'react-hot-toast';
import {
  ArrowLeft, Plus, X, Award, User, Phone, Mail,
  MapPin, Clock, DollarSign, BookOpen,
} from 'lucide-react';
import ImageUploadField from '@/components/ImageUploadField/ImageUploadField';

const NUTRITION_CATEGORIES = [
  'Pregnancy Nutritionist',
  'Pre and Post Pregnancy Nutritionist',
  'Pediatric Nutritionist',
  'Vegan Nutritionist',
  'Bodybuilding Nutritionist',
  'Weight Gain and Weight Loss Nutritionist',
  'Healthy Lifestyle Nutritionist',
];

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '13px 16px', borderRadius: 12,
  border: '2px solid rgba(124,58,237,0.15)', fontSize: 14,
  fontFamily: 'inherit', outline: 'none', background: '#fff', color: '#1E1B4B',
};
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8,
};

export default function AddNutritionistProfilePage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const [certifications, setCertifications] = useState<string[]>([]);
  const [certInput, setCertInput] = useState('');
  const [languages, setLanguages] = useState<string[]>([]);
  const [langInput, setLangInput] = useState('');

  const [form, setForm] = useState({
    name: '', email: '', phone: '', profilePhoto: '',
    qualification: '', experience: '', specialization: '',
    nutritionCategory: '', bio: '',
    location: '', availability: '', consultationFee: '',
    consultationMode: 'Both',
  });

  const up = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const addCert = () => {
    const t = certInput.trim();
    if (t && !certifications.includes(t)) setCertifications(p => [...p, t]);
    setCertInput('');
  };
  const addLang = () => {
    const t = langInput.trim();
    if (t && !languages.includes(t)) setLanguages(p => [...p, t]);
    setLangInput('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const required = ['name','email','phone','qualification','experience','specialization','nutritionCategory','bio'];
    for (const f of required) {
      if (!(form as any)[f]) return toast.error(`Please fill: ${f}`);
    }

    setSaving(true);
    try {
      const res = await fetch('/api/nutritionist-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          consultationFee: form.consultationFee ? Number(form.consultationFee) : undefined,
          certifications,
          languages,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      toast.success('🎉 Profile submitted for admin approval!');
      setTimeout(() => router.push('/dashboard/nutritionist/my-profile'), 1600);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Toaster position="top-center" />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
        <button onClick={() => router.back()}
          style={{ background: 'rgba(124,58,237,0.08)', border: 'none', borderRadius: 10, padding: '10px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#7C3AED', fontWeight: 600, fontSize: 14 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E1B4B', margin: 0 }}>Add Nutritionist Profile</h1>
          <p style={{ color: '#6B7280', fontSize: 13, margin: 0 }}>Submit your profile for admin review and approval</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start' }}>
        <form onSubmit={handleSubmit}>

          {/* ── STEP 1: Category ── */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 16 }}>1. Nutrition Category *</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
              {NUTRITION_CATEGORIES.map(cat => {
                const active = form.nutritionCategory === cat;
                return (
                  <button type="button" key={cat} onClick={() => up('nutritionCategory', cat)}
                    style={{
                      padding: '14px 12px', borderRadius: 12, textAlign: 'left', cursor: 'pointer',
                      border: `2px solid ${active ? '#7C3AED' : 'rgba(124,58,237,0.12)'}`,
                      background: active ? 'rgba(124,58,237,0.08)' : '#fff',
                      color: active ? '#7C3AED' : '#6B7280',
                      fontWeight: active ? 700 : 500, fontSize: 13, transition: 'all 0.2s',
                    }}>
                    🥗 {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── STEP 2: Personal Info ── */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>2. Personal Information</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}><User size={13} style={{ marginRight: 4 }} />Full Name *</label>
                  <input style={inputStyle} value={form.name} onChange={e => up('name', e.target.value)} placeholder="Dr. Priya Sharma" />
                </div>
                <div>
                  <label style={labelStyle}><Mail size={13} style={{ marginRight: 4 }} />Email *</label>
                  <input style={inputStyle} type="email" value={form.email} onChange={e => up('email', e.target.value)} placeholder="priya@example.com" />
                </div>
                <div>
                  <label style={labelStyle}><Phone size={13} style={{ marginRight: 4 }} />Phone *</label>
                  <input style={inputStyle} type="tel" value={form.phone} onChange={e => up('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <label style={labelStyle}><MapPin size={13} style={{ marginRight: 4 }} />Location / City</label>
                  <input style={inputStyle} value={form.location} onChange={e => up('location', e.target.value)} placeholder="Mumbai" />
                </div>
              </div>
              <ImageUploadField
                label="Profile Photo"
                value={form.profilePhoto}
                onChange={url => up('profilePhoto', url)}
                theme="light"
              />
            </div>
          </div>

          {/* ── STEP 3: Professional ── */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>3. Professional Details</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}><BookOpen size={13} style={{ marginRight: 4 }} />Qualification *</label>
                  <input style={inputStyle} value={form.qualification} onChange={e => up('qualification', e.target.value)} placeholder="M.Sc. Clinical Nutrition" />
                </div>
                <div>
                  <label style={labelStyle}>Years of Experience *</label>
                  <input style={inputStyle} value={form.experience} onChange={e => up('experience', e.target.value)} placeholder="e.g. 5 years" />
                </div>
              </div>
              <div>
                <label style={labelStyle}><Award size={13} style={{ marginRight: 4 }} />Specialization *</label>
                <input style={inputStyle} value={form.specialization} onChange={e => up('specialization', e.target.value)} placeholder="e.g. PCOS, Diabetes, Sports Nutrition" />
              </div>
              <div>
                <label style={labelStyle}>Bio / Description *</label>
                <textarea style={{ ...inputStyle, height: 110, resize: 'vertical' }}
                  value={form.bio} onChange={e => up('bio', e.target.value)}
                  placeholder="Describe your expertise, approach, and what makes you unique..." />
              </div>

              {/* Certifications */}
              <div>
                <label style={labelStyle}>Certifications</label>
                <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  <input style={{ ...inputStyle, flex: 1 }} placeholder="e.g. RD, CDN, CSSD" value={certInput}
                    onChange={e => setCertInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCert(); } }} />
                  <button type="button" onClick={addCert}
                    style={{ padding: '0 18px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Plus size={16} /> Add
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {certifications.map(c => (
                    <span key={c} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 50, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', fontSize: 13, fontWeight: 600, border: '1px solid rgba(124,58,237,0.2)' }}>
                      {c} <button type="button" onClick={() => setCertifications(p => p.filter(x => x !== c))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7C3AED', display: 'flex', padding: 0 }}><X size={12} /></button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── STEP 4: Consultation ── */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>4. Consultation Details</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}><Clock size={13} style={{ marginRight: 4 }} />Availability</label>
                  <input style={inputStyle} value={form.availability} onChange={e => up('availability', e.target.value)} placeholder="e.g. Mon–Sat, 9am–6pm" />
                </div>
                <div>
                  <label style={labelStyle}><DollarSign size={13} style={{ marginRight: 4 }} />Consultation Fee (₹)</label>
                  <input style={inputStyle} type="number" value={form.consultationFee} onChange={e => up('consultationFee', e.target.value)} placeholder="e.g. 500" />
                </div>
                <div>
                  <label style={labelStyle}>Consultation Mode</label>
                  <select style={inputStyle} value={form.consultationMode} onChange={e => up('consultationMode', e.target.value)}>
                    <option value="Online">Online</option>
                    <option value="In-Person">In-Person</option>
                    <option value="Both">Both</option>
                  </select>
                </div>
              </div>

              {/* Languages */}
              <div>
                <label style={labelStyle}>Languages Spoken</label>
                <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  <input style={{ ...inputStyle, flex: 1 }} placeholder="e.g. English, Hindi, Tamil" value={langInput}
                    onChange={e => setLangInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addLang(); } }} />
                  <button type="button" onClick={addLang}
                    style={{ padding: '0 18px', borderRadius: 12, background: '#10B981', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Plus size={16} /> Add
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {languages.map(l => (
                    <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 50, background: 'rgba(16,185,129,0.1)', color: '#10B981', fontSize: 13, fontWeight: 600, border: '1px solid rgba(16,185,129,0.2)' }}>
                      {l} <button type="button" onClick={() => setLanguages(p => p.filter(x => x !== l))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#10B981', display: 'flex', padding: 0 }}><X size={12} /></button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button type="submit" disabled={saving} className="btn-primary"
            style={{ width: '100%', fontSize: 15, padding: '16px', opacity: saving ? 0.7 : 1, cursor: saving ? 'not-allowed' : 'pointer' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {saving ? '⏳ Submitting for Approval…' : '🚀 Submit Profile for Approval'}
            </span>
          </button>
        </form>

        {/* Live Preview */}
        <div style={{ position: 'sticky', top: 32 }}>
          <div className="white-card" style={{ padding: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#7C3AED', marginBottom: 16 }}>👁️ Preview</p>

            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              {form.profilePhoto ? (
                <img src={form.profilePhoto} alt="preview"
                  style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid #7C3AED' }} />
              ) : (
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontSize: 32 }}>🥗</div>
              )}
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#1E1B4B', margin: '10px 0 4px' }}>{form.name || 'Your Name'}</h3>
              {form.nutritionCategory && (
                <span style={{ fontSize: 11, padding: '4px 12px', borderRadius: 50, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', fontWeight: 700 }}>
                  {form.nutritionCategory}
                </span>
              )}
            </div>

            {form.qualification && <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 6 }}>🎓 {form.qualification}</p>}
            {form.experience    && <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 6 }}>⏱️ {form.experience}</p>}
            {form.specialization && <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 6 }}>🎯 {form.specialization}</p>}
            {form.location      && <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 6 }}><MapPin size={12} style={{ verticalAlign: 'middle' }} /> {form.location}</p>}
            {form.consultationFee && <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 6 }}>💰 ₹{form.consultationFee} / session</p>}
            {form.availability  && <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 6 }}><Clock size={12} style={{ verticalAlign: 'middle' }} /> {form.availability}</p>}

            {certifications.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: 6, letterSpacing: 1 }}>Certifications</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {certifications.map(c => (
                    <span key={c} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 50, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', fontWeight: 600 }}>{c}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(245,158,11,0.08)', borderRadius: 10, border: '1px solid rgba(245,158,11,0.2)' }}>
              <p style={{ fontSize: 11, color: '#D97706' }}>
                ⚠️ Once submitted, your profile will be reviewed by an Admin before becoming publicly visible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
