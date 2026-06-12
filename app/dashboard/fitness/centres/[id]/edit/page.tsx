'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { toast, Toaster } from 'react-hot-toast';
import {
  ArrowLeft, Dumbbell, Activity, Music, Star, MapPin,
  Phone, Mail, Clock, Image as ImageIcon, Plus, X, Users, CreditCard, Box, Save
} from 'lucide-react';
import ImageUploadField from '@/components/ImageUploadField/ImageUploadField';

const SERVICE_TYPES = [
  { value: 'Gym',                     label: 'Gym',              icon: Dumbbell,  color: '#7C3AED' },
  { value: 'Yoga Centre',             label: 'Yoga Centre',      icon: Activity,  color: '#10B981' },
  { value: 'Zumba Centre',            label: 'Zumba Centre',     icon: Music,     color: '#EC4899' },
  { value: 'Fitness Studio',          label: 'Fitness Studio',   icon: Star,      color: '#F59E0B' },
  { value: 'Personal Training',       label: 'Personal Training',icon: Dumbbell,  color: '#06B6D4' },
];

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '13px 16px', borderRadius: 12, border: '2px solid rgba(124,58,237,0.15)',
  fontSize: 14, fontFamily: 'inherit', outline: 'none', transition: 'all 0.3s',
  background: '#fff', color: '#1E1B4B',
};

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8,
};

export default function EditCentrePage() {
  const router = useRouter();
  const { id } = useParams() as { id: string };

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [selectedType, setSelectedType] = useState('');
  
  const [programs, setPrograms] = useState<string[]>([]);
  const [programInput, setProgramInput] = useState('');
  
  const [facilities, setFacilities] = useState<string[]>([]);
  const [facilityInput, setFacilityInput] = useState('');

  const [trainers, setTrainers] = useState<{name: string, specialty: string}[]>([]);
  const [trainerInput, setTrainerInput] = useState({ name: '', specialty: '' });

  const [membershipPlans, setMembershipPlans] = useState<{name: string, duration: string, price: number}[]>([]);
  const [planInput, setPlanInput] = useState({ name: '', duration: '', price: '' });

  const [form, setForm] = useState({
    serviceName: '', location: '', address: '', phone: '', email: '',
    description: '', image: '', openTime: '06:00', closeTime: '22:00',
  });

  useEffect(() => {
    if (!id) return;
    fetch(`/api/fitness-centre/${id}`)
      .then(r => r.json())
      .then(data => {
        const s = data.centre || data.service;
        if (!s) return toast.error('Centre not found');

        setSelectedType(s.centreType || '');
        setStatus(s.status || '');
        setPrograms(s.programs || s.offerings || []);
        setFacilities(s.facilities || []);
        setTrainers(s.trainers || []);
        setMembershipPlans(s.membershipPlans || []);
        
        let phone = s.phone || '', email = s.email || '';
        if (s.contactDetails && (!phone || !email)) {
          const p = s.contactDetails.match(/Phone:\s*([^|]+)/);
          const e = s.contactDetails.match(/Email:\s*([^|]+)/);
          if (p) phone = p[1].trim();
          if (e) email = e[1].trim();
        }

        setForm({
          serviceName: s.centreName || s.serviceName || '',
          location:    s.location    || '',
          address:     s.address     || '',
          phone,
          email,
          description: s.description || '',
          image:       s.image       || '',
          openTime:    s.workingHours?.open  || '06:00',
          closeTime:   s.workingHours?.close || '22:00',
        });
      })
      .catch(() => toast.error('Failed to load centre'))
      .finally(() => setLoading(false));
  }, [id]);

  const update = (key: string, val: string) => setForm(prev => ({ ...prev, [key]: val }));

  const addProgram = () => {
    const trimmed = programInput.trim();
    if (trimmed && !programs.includes(trimmed)) setPrograms(prev => [...prev, trimmed]);
    setProgramInput('');
  };
  const removeProgram = (s: string) => setPrograms(prev => prev.filter(x => x !== s));

  const addFacility = () => {
    const trimmed = facilityInput.trim();
    if (trimmed && !facilities.includes(trimmed)) setFacilities(prev => [...prev, trimmed]);
    setFacilityInput('');
  };
  const removeFacility = (s: string) => setFacilities(prev => prev.filter(x => x !== s));

  const addTrainer = () => {
    if (trainerInput.name.trim()) {
      setTrainers(prev => [...prev, { name: trainerInput.name.trim(), specialty: trainerInput.specialty.trim() }]);
      setTrainerInput({ name: '', specialty: '' });
    }
  };
  const removeTrainer = (idx: number) => setTrainers(prev => prev.filter((_, i) => i !== idx));

  const addPlan = () => {
    if (planInput.name.trim() && planInput.price) {
      setMembershipPlans(prev => [...prev, { name: planInput.name.trim(), duration: planInput.duration.trim(), price: Number(planInput.price) }]);
      setPlanInput({ name: '', duration: '', price: '' });
    }
  };
  const removePlan = (idx: number) => setMembershipPlans(prev => prev.filter((_, i) => i !== idx));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return toast.error('Please select a centre type');
    if (!form.serviceName || !form.location || !form.description || !form.phone || !form.email)
      return toast.error('Please fill all required fields');

    setSaving(true);
    try {
      const res = await fetch(`/api/fitness-centre/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          centreType:     selectedType,
          centreName:     form.serviceName,
          location:       form.location,
          address:        form.address,
          description:    form.description,
          phone:          form.phone,
          email:          form.email,
          image:          form.image,
          programs,
          facilities,
          trainers,
          membershipPlans,
          workingHours:   { open: form.openTime, close: form.closeTime },
          status:         status === 'Rejected' ? 'Pending' : status,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update');
      toast.success(status === 'Rejected' ? '✅ Re-submitted for admin review!' : '✅ Centre updated!');
      setTimeout(() => router.push('/dashboard/fitness/centres'), 1500);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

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
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E1B4B', margin: 0 }}>Edit Centre</h1>
          <p style={{ color: '#6B7280', fontSize: 13, margin: 0 }}>
             {status === 'Rejected' ? '⚠️ Rejected — edit & re-submit for admin review' : 'Update your centre details'}
          </p>
        </div>
        {status && (
          <span style={{
            marginLeft: 'auto', padding: '6px 14px', borderRadius: 50, fontSize: 12, fontWeight: 700,
            background: status === 'Approved' ? 'rgba(16,185,129,0.12)' : status === 'Rejected' ? 'rgba(239,68,68,0.12)' : 'rgba(245,158,11,0.12)',
            color:      status === 'Approved' ? '#059669'              : status === 'Rejected' ? '#DC2626'               : '#D97706',
          }}>
            {status}
          </span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, alignItems: 'start' }}>
        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Type Selection */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Centre Type</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {SERVICE_TYPES.map(({ value, label, icon: Icon, color }) => {
                const active = selectedType === value;
                return (
                  <button type="button" key={value} onClick={() => setSelectedType(value)}
                    style={{
                      padding: '16px 12px', borderRadius: 14, border: `2px solid ${active ? color : 'rgba(124,58,237,0.12)'}`,
                      background: active ? `${color}12` : '#fff', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center',
                    }}>
                    <Icon size={24} color={active ? color : '#94A3B8'} style={{ marginBottom: 8 }} />
                    <p style={{ fontSize: 13, fontWeight: active ? 700 : 500, color: active ? color : '#6B7280', margin: 0 }}>{label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Basic Info */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Basic Information</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div><label style={labelStyle}>Centre Name *</label><input style={inputStyle} value={form.serviceName} onChange={e => update('serviceName', e.target.value)} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div><label style={labelStyle}><MapPin size={13} style={{ marginRight: 4 }} />Location / City *</label><input style={inputStyle} value={form.location} onChange={e => update('location', e.target.value)} /></div>
                <div><label style={labelStyle}>Street Address *</label><input style={inputStyle} value={form.address} onChange={e => update('address', e.target.value)} /></div>
              </div>
              <div><label style={labelStyle}>Description *</label><textarea style={{ ...inputStyle, height: 100, resize: 'vertical' }} value={form.description} onChange={e => update('description', e.target.value)} /></div>
              <div><ImageUploadField label="Banner Image" value={form.image} onChange={(url) => update('image', url)} theme="light" /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div><label style={labelStyle}><Phone size={13} style={{ marginRight: 4 }} />Phone *</label><input style={inputStyle} type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} /></div>
                <div><label style={labelStyle}><Mail size={13} style={{ marginRight: 4 }} />Email *</label><input style={inputStyle} type="email" value={form.email} onChange={e => update('email', e.target.value)} /></div>
              </div>
            </div>
          </div>

          {/* Programs & Facilities */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Programs & Facilities</h2>
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Available Programs</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <input style={{ ...inputStyle, flex: 1 }} value={programInput} onChange={e => setProgramInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addProgram(); } }} />
                <button type="button" onClick={addProgram} style={{ padding: '0 18px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700 }}><Plus size={16} /></button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {programs.map(s => (
                  <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 50, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', fontSize: 13, fontWeight: 600, border: '1px solid rgba(124,58,237,0.2)' }}>
                    {s} <button type="button" onClick={() => removeProgram(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7C3AED', display: 'flex', alignItems: 'center', padding: 0 }}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Facilities</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <input style={{ ...inputStyle, flex: 1 }} value={facilityInput} onChange={e => setFacilityInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addFacility(); } }} />
                <button type="button" onClick={addFacility} style={{ padding: '0 18px', borderRadius: 12, background: '#10B981', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700 }}><Plus size={16} /></button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {facilities.map(s => (
                  <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 50, background: 'rgba(16,185,129,0.1)', color: '#10B981', fontSize: 13, fontWeight: 600, border: '1px solid rgba(16,185,129,0.2)' }}>
                    {s} <button type="button" onClick={() => removeFacility(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#10B981', display: 'flex', alignItems: 'center', padding: 0 }}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label style={labelStyle}><Clock size={13} style={{ marginRight: 4 }} />Working Hours</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div><label style={{ ...labelStyle, fontSize: 12, color: '#94A3B8' }}>Opening</label><input type="time" style={inputStyle} value={form.openTime} onChange={e => update('openTime', e.target.value)} /></div>
                <div><label style={{ ...labelStyle, fontSize: 12, color: '#94A3B8' }}>Closing</label><input type="time" style={inputStyle} value={form.closeTime} onChange={e => update('closeTime', e.target.value)} /></div>
              </div>
            </div>
          </div>

          {/* Trainers */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Trainers & Instructors</h2>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input style={{ ...inputStyle, flex: 1 }} placeholder="Trainer Name" value={trainerInput.name} onChange={e => setTrainerInput(p => ({...p, name: e.target.value}))} />
              <input style={{ ...inputStyle, flex: 1 }} placeholder="Specialty" value={trainerInput.specialty} onChange={e => setTrainerInput(p => ({...p, specialty: e.target.value}))} />
              <button type="button" onClick={addTrainer} style={{ padding: '0 18px', borderRadius: 12, background: '#06B6D4', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700 }}><Plus size={16} /></button>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {trainers.map((t, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: 12, background: 'rgba(6,182,212,0.1)', borderRadius: 10, border: '1px solid rgba(6,182,212,0.2)' }}>
                  <div><div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div><div style={{ fontSize: 12, color: '#94A3B8' }}>{t.specialty}</div></div>
                  <button type="button" onClick={() => removeTrainer(idx)} style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer' }}><X size={16}/></button>
                </div>
              ))}
            </div>
          </div>

          {/* Membership Plans */}
          <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', marginBottom: 20 }}>Membership Plans</h2>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input style={{ ...inputStyle, flex: 2 }} placeholder="Plan Name" value={planInput.name} onChange={e => setPlanInput(p => ({...p, name: e.target.value}))} />
              <input style={{ ...inputStyle, flex: 1 }} placeholder="Duration" value={planInput.duration} onChange={e => setPlanInput(p => ({...p, duration: e.target.value}))} />
              <input style={{ ...inputStyle, flex: 1 }} placeholder="Price (₹)" type="number" value={planInput.price} onChange={e => setPlanInput(p => ({...p, price: e.target.value}))} />
              <button type="button" onClick={addPlan} style={{ padding: '0 18px', borderRadius: 12, background: '#F59E0B', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700 }}><Plus size={16} /></button>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {membershipPlans.map((p, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, background: 'rgba(245,158,11,0.1)', borderRadius: 10, border: '1px solid rgba(245,158,11,0.2)' }}>
                  <div><div style={{ fontWeight: 700, fontSize: 14 }}>{p.name} - {p.duration}</div><div style={{ fontSize: 16, fontWeight: 800, color: '#D97706' }}>₹{p.price}</div></div>
                  <button type="button" onClick={() => removePlan(idx)} style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer' }}><X size={16}/></button>
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button type="submit" disabled={saving} className="btn-primary"
            style={{ width: '100%', fontSize: 15, padding: '16px', opacity: saving ? 0.7 : 1, cursor: saving ? 'not-allowed' : 'pointer' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Save size={18} /> {saving ? 'Saving…' : status === 'Rejected' ? 'Re-submit for Approval' : 'Save Changes'}
            </span>
          </button>
        </form>

        {/* Live Preview */}
        <div style={{ position: 'sticky', top: 32 }}>
          <div className="white-card" style={{ padding: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#7C3AED', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
              👁️ Preview
            </p>
            <div style={{ borderRadius: 14, overflow: 'hidden', height: 160, background: 'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(236,72,153,0.15))', marginBottom: 16, position: 'relative' }}>
              {form.image ? (
                <img src={form.image} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94A3B8' }}><ImageIcon size={32} /></div>
              )}
              {selectedType && <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(124,58,237,0.9)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>{selectedType.toUpperCase()}</div>}
            </div>

            <h3 style={{ fontSize: 17, fontWeight: 800, color: '#1E1B4B', marginBottom: 4 }}>{form.serviceName || 'Your Centre Name'}</h3>
            {form.location && <p style={{ color: '#6B7280', fontSize: 13, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} /> {form.location}</p>}

            {programs.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: 8, letterSpacing: 1 }}>Programs</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {programs.map(s => <span key={s} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 50, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', fontWeight: 600 }}>{s}</span>)}
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
              {trainers.length > 0 && <span style={{ fontSize: 12, fontWeight: 600, color: '#06B6D4', display: 'flex', alignItems: 'center', gap: 4 }}><Users size={14}/> {trainers.length} Trainers</span>}
              {membershipPlans.length > 0 && <span style={{ fontSize: 12, fontWeight: 600, color: '#F59E0B', display: 'flex', alignItems: 'center', gap: 4 }}><CreditCard size={14}/> Plans added</span>}
              {facilities.length > 0 && <span style={{ fontSize: 12, fontWeight: 600, color: '#10B981', display: 'flex', alignItems: 'center', gap: 4 }}><Box size={14}/> {facilities.length} Facilities</span>}
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
