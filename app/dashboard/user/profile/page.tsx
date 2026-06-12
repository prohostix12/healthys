'use client';
import { useEffect, useState } from 'react';
import { User, Mail, Phone, Weight, Ruler, Target, Save, CheckCircle, Activity, Leaf } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

// ── Options ──────────────────────────────────────────────────
const CONDITIONS   = ['Diabetes','PCOS/PCOD','Thyroid','Hypertension','Heart Disease','Asthma','None'];
const GOALS        = ['Weight Loss','Weight Gain','Muscle Building','Improve Stamina','Healthy Lifestyle','Manage Medical Condition'];
const ACTIVITY_LVL = ['Sedentary','Lightly Active','Moderately Active','Very Active','Super Active'];
const DIETARY_PREFS = ['No Preference','Vegetarian','Vegan','Non-Vegetarian','Keto','Paleo','Gluten-Free'];

interface FormState {
  name: string; email: string; phone: string;
  age: string; gender: string; height: string; weight: string;
  medicalConditions: string[];
  fitnessGoal: string; activityLevel: string; dietaryPreference: string;
  role: string;
}

const EMPTY: FormState = {
  name: '', email: '', phone: '',
  age: '', gender: '', height: '', weight: '',
  medicalConditions: [],
  fitnessGoal: '', activityLevel: '', dietaryPreference: '',
  role: 'user',
};

export default function ProfilePage() {
  const [form, setForm]       = useState<FormState>(EMPTY);
  const [userId, setUserId]   = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [saved, setSaved]     = useState(false);

  // Load user from /api/auth/me
  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(data => {
        if (data.success && data.user) {
          const u = data.user;
          setUserId(u.id);
          setForm({
            name:              u.name   ?? '',
            email:             u.email  ?? '',
            phone:             u.phone === 'Not Provided' ? '' : (u.phone ?? ''),
            age:               u.age    != null ? String(u.age)    : '',
            gender:            u.gender ?? '',
            height:            u.height != null ? String(u.height) : '',
            weight:            u.weight != null ? String(u.weight) : '',
            medicalConditions: u.medicalConditions ?? [],
            fitnessGoal:       u.fitnessGoal       ?? '',
            activityLevel:     u.activityLevel     ?? '',
            dietaryPreference: u.dietaryPreference ?? '',
            role:              u.role              ?? 'user',
          });
        } else {
          toast.error('Failed to load profile');
        }
      })
      .catch(() => toast.error('Could not connect to server'))
      .finally(() => setLoading(false));
  }, []);

  const toggleCondition = (c: string) =>
    setForm(p => ({
      ...p,
      medicalConditions: p.medicalConditions.includes(c)
        ? p.medicalConditions.filter(x => x !== c)
        : [...p.medicalConditions, c],
    }));

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Name is required'); return; }
    setSaving(true);
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _id:               userId,
          name:              form.name,
          email:             form.email,
          phone:             form.phone,
          age:               form.age    ? Number(form.age)    : undefined,
          gender:            form.gender || undefined,
          height:            form.height ? Number(form.height) : undefined,
          weight:            form.weight ? Number(form.weight) : undefined,
          medicalConditions: form.medicalConditions,
          fitnessGoal:       form.fitnessGoal       || undefined,
          activityLevel:     form.activityLevel     || undefined,
          dietaryPreference: form.dietaryPreference || undefined,
          role:              form.role,
        }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Save failed'); return; }
      toast.success('Profile saved successfully!');
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      toast.error('Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  const initial = form.name ? form.name.trim()[0].toUpperCase() : '?';

  const inputCls: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box',
  };

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0', gap: 16 }}>
      <div style={{ width: 40, height: 40, border: '3px solid rgba(124,58,237,0.3)', borderTop: '3px solid #7C3AED', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <p style={{ color: '#64748B', fontSize: 14 }}>Loading your profile…</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div>
      <Toaster position="top-center" toastOptions={{ duration: 3500 }} />

      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>My Profile 👤</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Keep your health details up to date</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 24 }}>

        {/* ── Avatar card ── */}
        <div className="glass" style={{ padding: 28, borderRadius: 20, textAlign: 'center' }}>
          <div style={{
            width: 90, height: 90, borderRadius: '50%',
            background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', fontSize: 36, fontWeight: 800, color: 'white',
          }}>
            {initial}
          </div>
          <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{form.name || '—'}</h3>
          <p style={{ color: '#94A3B8', fontSize: 13, marginBottom: 16 }}>{form.email || '—'}</p>
          <div className="badge badge-purple" style={{ display: 'inline-flex', marginBottom: 20, textTransform: 'capitalize' }}>
            {form.role}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Age',    value: form.age    ? `${form.age} yrs`    : 'Not Provided', color: '#7C3AED' },
              { label: 'Height', value: form.height ? `${form.height} cm`  : 'Not Provided', color: '#10B981' },
              { label: 'Weight', value: form.weight ? `${form.weight} kg`  : 'Not Provided', color: '#EC4899' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: 'rgba(255,255,255,0.04)', borderRadius: 10 }}>
                <span style={{ color: '#94A3B8', fontSize: 13 }}>{s.label}</span>
                <span style={{ fontWeight: 700, fontSize: 14, color: s.value === 'Not Provided' ? '#475569' : s.color }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Edit form ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Personal details */}
          <div className="glass" style={{ padding: 28, borderRadius: 20 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Personal Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { icon: User,   label: 'Full Name',   key: 'name',   type: 'text'   },
                { icon: Mail,   label: 'Email',       key: 'email',  type: 'email'  },
                { icon: Phone,  label: 'Phone',       key: 'phone',  type: 'tel'    },
                { icon: User,   label: 'Age',         key: 'age',    type: 'number' },
                { icon: Ruler,  label: 'Height (cm)', key: 'height', type: 'number' },
                { icon: Weight, label: 'Weight (kg)', key: 'weight', type: 'number' },
              ].map(({ icon: Icon, label, key, type }) => (
                <div key={key} style={{ position: 'relative' }}>
                  <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>{label}</label>
                  <div style={{ position: 'relative' }}>
                    <Icon size={15} color="#64748B" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type={type}
                      value={(form as unknown as Record<string, string>)[key]}
                      onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                      className="input-glass"
                      style={{ ...inputCls, paddingLeft: 36 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Gender */}
            <div style={{ marginTop: 16 }}>
              <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 8 }}>Gender</label>
              <div style={{ display: 'flex', gap: 10 }}>
                {['male','female','other'].map(g => (
                  <button
                    key={g} type="button"
                    onClick={() => setForm(p => ({ ...p, gender: g }))}
                    style={{
                      padding: '8px 20px', borderRadius: 50, border: 'none', cursor: 'pointer',
                      fontFamily: 'inherit', fontWeight: 600, fontSize: 13,
                      background: form.gender === g ? 'linear-gradient(135deg,#7C3AED,#EC4899)' : 'rgba(255,255,255,0.08)',
                      color: form.gender === g ? 'white' : '#94A3B8',
                      transition: 'all 0.2s', textTransform: 'capitalize',
                    }}
                  >{g}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Health Goals */}
          <div className="glass" style={{ padding: 28, borderRadius: 20 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Target size={18} color="#EC4899" /> Fitness Goal
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {GOALS.map(g => (
                <button
                  key={g} type="button"
                  onClick={() => setForm(p => ({ ...p, fitnessGoal: g }))}
                  style={{
                    padding: '8px 16px', borderRadius: 50, cursor: 'pointer', fontFamily: 'inherit',
                    fontWeight: 600, fontSize: 13,
                    border: form.fitnessGoal === g ? '2px solid #7C3AED' : '2px solid rgba(255,255,255,0.12)',
                    background: form.fitnessGoal === g ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.05)',
                    color: form.fitnessGoal === g ? '#A78BFA' : '#94A3B8',
                    transition: 'all 0.2s',
                  }}
                >{g}</button>
              ))}
            </div>
          </div>

          {/* Activity Level */}
          <div className="glass" style={{ padding: 28, borderRadius: 20 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Activity size={18} color="#F59E0B" /> Activity Level
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {ACTIVITY_LVL.map(a => (
                <button
                  key={a} type="button"
                  onClick={() => setForm(p => ({ ...p, activityLevel: a }))}
                  style={{
                    padding: '8px 16px', borderRadius: 50, cursor: 'pointer', fontFamily: 'inherit',
                    fontWeight: 600, fontSize: 13,
                    border: form.activityLevel === a ? '2px solid #F59E0B' : '2px solid rgba(255,255,255,0.12)',
                    background: form.activityLevel === a ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.05)',
                    color: form.activityLevel === a ? '#FCD34D' : '#94A3B8',
                    transition: 'all 0.2s',
                  }}
                >{a}</button>
              ))}
            </div>
          </div>

          {/* Dietary Preference */}
          <div className="glass" style={{ padding: 28, borderRadius: 20 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Leaf size={18} color="#10B981" /> Dietary Preference
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {DIETARY_PREFS.map(d => (
                <button
                  key={d} type="button"
                  onClick={() => setForm(p => ({ ...p, dietaryPreference: d }))}
                  style={{
                    padding: '8px 16px', borderRadius: 50, cursor: 'pointer', fontFamily: 'inherit',
                    fontWeight: 600, fontSize: 13,
                    border: form.dietaryPreference === d ? '2px solid #10B981' : '2px solid rgba(255,255,255,0.12)',
                    background: form.dietaryPreference === d ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)',
                    color: form.dietaryPreference === d ? '#6EE7B7' : '#94A3B8',
                    transition: 'all 0.2s',
                  }}
                >{d}</button>
              ))}
            </div>
          </div>

          {/* Medical Conditions */}
          <div className="glass" style={{ padding: 28, borderRadius: 20 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Medical Conditions</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {CONDITIONS.map(c => (
                <button
                  key={c} type="button"
                  onClick={() => toggleCondition(c)}
                  style={{
                    padding: '8px 16px', borderRadius: 50, cursor: 'pointer', fontFamily: 'inherit',
                    fontWeight: 600, fontSize: 13,
                    border: form.medicalConditions.includes(c) ? '2px solid #EC4899' : '2px solid rgba(255,255,255,0.12)',
                    background: form.medicalConditions.includes(c) ? 'rgba(236,72,153,0.15)' : 'rgba(255,255,255,0.05)',
                    color: form.medicalConditions.includes(c) ? '#F9A8D4' : '#94A3B8',
                    transition: 'all 0.2s',
                  }}
                >{c}</button>
              ))}
            </div>
          </div>

          {/* Save button */}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-primary"
            style={{ padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 15, opacity: saving ? 0.8 : 1, cursor: saving ? 'not-allowed' : 'pointer' }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {saving
                ? <><span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTop: '2px solid white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} /> Saving…</>
                : saved
                  ? <><CheckCircle size={16} /> Saved!</>
                  : <><Save size={16} /> Save Changes</>
              }
            </span>
          </button>

        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
