'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { toast, Toaster } from 'react-hot-toast';
import { ArrowLeft, Plus, X, Award, User, Phone, Mail, MapPin, Clock, DollarSign, BookOpen } from 'lucide-react';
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

export default function EditNutritionistProfilePage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/nutritionist-profile/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        const p = data.profile;
        setForm({
          name: p.name || '', email: p.email || '', phone: p.phone || '',
          profilePhoto: p.profilePhoto || '', qualification: p.qualification || '',
          experience: p.experience || '', specialization: p.specialization || '',
          nutritionCategory: p.nutritionCategory || '', bio: p.bio || '',
          location: p.location || '', availability: p.availability || '',
          consultationFee: p.consultationFee?.toString() || '',
          consultationMode: p.consultationMode || 'Both',
        });
        setCertifications(p.certifications || []);
        setLanguages(p.languages || []);
      } catch (err: any) {
        toast.error(err.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const addCert = () => { const t = certInput.trim(); if (t) { setCertifications(p => [...p, t]); setCertInput(''); } };
  const addLang = () => { const t = langInput.trim(); if (t) { setLanguages(p => [...p, t]); setLangInput(''); } };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/nutritionist-profile/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          consultationFee: form.consultationFee ? Number(form.consultationFee) : undefined,
          certifications, languages, status: 'Pending',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success('Profile updated and resubmitted for approval!');
      setTimeout(() => router.push('/dashboard/nutritionist/my-profile'), 1600);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: 40, color: '#94A3B8', textAlign: 'center' }}>Loading profile…</div>;

  return (
    <div>
      <Toaster position="top-center" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
        <button onClick={() => router.back()}
          style={{ background: 'rgba(124,58,237,0.08)', border: 'none', borderRadius: 10, padding: '10px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#7C3AED', fontWeight: 600, fontSize: 14 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E1B4B', margin: 0 }}>Edit Nutritionist Profile</h1>
          <p style={{ color: '#6B7280', fontSize: 13, margin: 0 }}>Updates will be resubmitted for admin review</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Category */}
        <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 16 }}>Nutrition Category *</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
            {NUTRITION_CATEGORIES.map(cat => {
              const active = form.nutritionCategory === cat;
              return (
                <button type="button" key={cat} onClick={() => up('nutritionCategory', cat)}
                  style={{ padding: '14px 12px', borderRadius: 12, textAlign: 'left', cursor: 'pointer', border: `2px solid ${active ? '#7C3AED' : 'rgba(124,58,237,0.12)'}`, background: active ? 'rgba(124,58,237,0.08)' : '#fff', color: active ? '#7C3AED' : '#6B7280', fontWeight: active ? 700 : 500, fontSize: 13 }}>
                  🥗 {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Personal */}
        <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Personal Information</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div><label style={labelStyle}><User size={13} style={{ marginRight: 4 }} />Full Name *</label><input style={inputStyle} value={form.name} onChange={e => up('name', e.target.value)} /></div>
              <div><label style={labelStyle}><Mail size={13} style={{ marginRight: 4 }} />Email *</label><input style={inputStyle} type="email" value={form.email} onChange={e => up('email', e.target.value)} /></div>
              <div><label style={labelStyle}><Phone size={13} style={{ marginRight: 4 }} />Phone *</label><input style={inputStyle} type="tel" value={form.phone} onChange={e => up('phone', e.target.value)} /></div>
              <div><label style={labelStyle}><MapPin size={13} style={{ marginRight: 4 }} />Location</label><input style={inputStyle} value={form.location} onChange={e => up('location', e.target.value)} /></div>
            </div>
            <ImageUploadField label="Profile Photo" value={form.profilePhoto} onChange={url => up('profilePhoto', url)} theme="light" />
          </div>
        </div>

        {/* Professional */}
        <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Professional Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div><label style={labelStyle}><BookOpen size={13} style={{ marginRight: 4 }} />Qualification *</label><input style={inputStyle} value={form.qualification} onChange={e => up('qualification', e.target.value)} /></div>
              <div><label style={labelStyle}>Experience *</label><input style={inputStyle} value={form.experience} onChange={e => up('experience', e.target.value)} /></div>
            </div>
            <div><label style={labelStyle}><Award size={13} style={{ marginRight: 4 }} />Specialization *</label><input style={inputStyle} value={form.specialization} onChange={e => up('specialization', e.target.value)} /></div>
            <div><label style={labelStyle}>Bio *</label><textarea style={{ ...inputStyle, height: 110, resize: 'vertical' }} value={form.bio} onChange={e => up('bio', e.target.value)} /></div>
            <div>
              <label style={labelStyle}>Certifications</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <input style={{ ...inputStyle, flex: 1 }} value={certInput} onChange={e => setCertInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCert(); }}} placeholder="e.g. RD, CDN" />
                <button type="button" onClick={addCert} style={{ padding: '0 18px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700 }}><Plus size={16} /></button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {certifications.map(c => (
                  <span key={c} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 50, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', fontSize: 13, fontWeight: 600 }}>
                    {c} <button type="button" onClick={() => setCertifications(p => p.filter(x => x !== c))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7C3AED', padding: 0, display: 'flex' }}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Consultation */}
        <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Consultation Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div><label style={labelStyle}><Clock size={13} style={{ marginRight: 4 }} />Availability</label><input style={inputStyle} value={form.availability} onChange={e => up('availability', e.target.value)} /></div>
              <div><label style={labelStyle}><DollarSign size={13} style={{ marginRight: 4 }} />Fee (₹)</label><input style={inputStyle} type="number" value={form.consultationFee} onChange={e => up('consultationFee', e.target.value)} /></div>
              <div><label style={labelStyle}>Mode</label><select style={inputStyle} value={form.consultationMode} onChange={e => up('consultationMode', e.target.value)}><option value="Online">Online</option><option value="In-Person">In-Person</option><option value="Both">Both</option></select></div>
            </div>
            <div>
              <label style={labelStyle}>Languages</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <input style={{ ...inputStyle, flex: 1 }} value={langInput} onChange={e => setLangInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addLang(); }}} placeholder="e.g. English, Hindi" />
                <button type="button" onClick={addLang} style={{ padding: '0 18px', borderRadius: 12, background: '#10B981', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700 }}><Plus size={16} /></button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {languages.map(l => (
                  <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 50, background: 'rgba(16,185,129,0.1)', color: '#10B981', fontSize: 13, fontWeight: 600 }}>
                    {l} <button type="button" onClick={() => setLanguages(p => p.filter(x => x !== l))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#10B981', padding: 0, display: 'flex' }}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary"
          style={{ width: '100%', fontSize: 15, padding: '16px', opacity: saving ? 0.7 : 1, cursor: saving ? 'not-allowed' : 'pointer' }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {saving ? '⏳ Saving…' : '💾 Save Changes'}
          </span>
        </button>
      </form>
    </div>
  );
}
