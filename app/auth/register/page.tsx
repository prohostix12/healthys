'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast, Toaster } from 'react-hot-toast';
import {
  Mail, Lock, Eye, EyeOff, User, Phone, ArrowRight, CheckCircle,
  Heart, Activity, Salad, ChevronLeft,
} from 'lucide-react';

// ── Constants ──────────────────────────────────────────────
const ROLES = [
  { id: 'user',         label: 'User',         desc: 'Track health, nutrition & fitness goals',  emoji: '🧑' },
  { id: 'nutritionist', label: 'Nutritionist', desc: 'Create diet plans & guide clients',         emoji: '🥗' },
  { id: 'trainer',      label: 'Trainer',      desc: 'Manage workout plans & sessions',           emoji: '🏋️' },
  { id: 'fitness',      label: 'Fitness',      desc: 'Run a fitness centre or gym',               emoji: '🏃' },
];

const MEDICAL_CONDITIONS = ['Diabetes','PCOS/PCOD','Thyroid','Hypertension','Heart Disease','Asthma','None'];
const FITNESS_GOALS = ['Weight Loss','Weight Gain','Muscle Building','Improve Stamina','Healthy Lifestyle','Manage Medical Condition'];
const ACTIVITY_LEVELS = ['Sedentary','Lightly Active','Moderately Active','Very Active','Super Active'];
const DIETARY_PREFS  = ['No Preference','Vegetarian','Vegan','Non-Vegetarian','Keto','Paleo','Gluten-Free'];

// ── Styles ─────────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 13px 13px 40px',
  background: 'rgba(255,255,255,0.12)',
  border: '1.5px solid rgba(255,255,255,0.25)',
  borderRadius: 12,
  fontSize: 14,
  color: '#1A1035',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border 0.2s',
  boxSizing: 'border-box',
};

const btnPrimary: React.CSSProperties = {
  width: '100%',
  padding: '14px',
  borderRadius: 12,
  border: 'none',
  cursor: 'pointer',
  background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
  color: 'white',
  fontWeight: 700,
  fontSize: 15,
  fontFamily: 'inherit',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'opacity 0.2s',
};

const btnBack: React.CSSProperties = {
  flex: 1,
  padding: '13px',
  borderRadius: 12,
  border: '2px solid rgba(124,58,237,0.4)',
  background: 'transparent',
  color: '#7C3AED',
  fontWeight: 700,
  fontSize: 14,
  cursor: 'pointer',
  fontFamily: 'inherit',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
};

// ── Component ──────────────────────────────────────────────
export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep]       = useState(1);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole]       = useState('user');

  // Step 1
  const [personal, setPersonal] = useState({ name: '', email: '', phone: '', password: '' });

  // Step 3 – health profile
  const [health, setHealth] = useState({
    age: '',
    gender: '',
    height: '',
    weight: '',
    medicalConditions: [] as string[],
    fitnessGoal: '',
    activityLevel: '',
    dietaryPreference: '',
  });

  const updatePersonal = (k: string, v: string) => setPersonal(p => ({ ...p, [k]: v }));

  const toggleCondition = (c: string) =>
    setHealth(h => ({
      ...h,
      medicalConditions: h.medicalConditions.includes(c)
        ? h.medicalConditions.filter(x => x !== c)
        : [...h.medicalConditions, c],
    }));

  // ── Validation ─────────────────────────────────────────
  const validateStep1 = () => {
    if (!personal.name.trim())              { toast.error('Please enter your full name'); return false; }
    if (!personal.email.trim())            { toast.error('Please enter your email address'); return false; }
    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailRe.test(personal.email))    { toast.error('Please enter a valid email'); return false; }
    if (!personal.phone.trim())            { toast.error('Please enter your mobile number'); return false; }
    if (!personal.password || personal.password.length < 6) {
      toast.error('Password must be at least 6 characters'); return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (!health.age)               { toast.error('Please enter your age'); return false; }
    if (!health.gender)            { toast.error('Please select your gender'); return false; }
    if (!health.height)            { toast.error('Please enter your height'); return false; }
    if (!health.weight)            { toast.error('Please enter your weight'); return false; }
    if (!health.fitnessGoal)       { toast.error('Please select a fitness goal'); return false; }
    if (!health.activityLevel)     { toast.error('Please select your activity level'); return false; }
    if (!health.dietaryPreference) { toast.error('Please select a dietary preference'); return false; }
    return true;
  };

  // ── Submit helpers ──────────────────────────────────────
  const submitRegistration = async (overrideRole?: string) => {
    const finalRole = overrideRole ?? role;
    setLoading(true);
    try {
      const payload: Record<string, unknown> = {
        name:     personal.name,
        email:    personal.email,
        phone:    personal.phone,
        password: personal.password,
        role:     finalRole,
      };
      if (finalRole === 'user') {
        Object.assign(payload, {
          age:               Number(health.age),
          gender:            health.gender,
          height:            Number(health.height),
          weight:            Number(health.weight),
          medicalConditions: health.medicalConditions,
          fitnessGoal:       health.fitnessGoal,
          activityLevel:     health.activityLevel,
          dietaryPreference: health.dietaryPreference,
        });
      }

      const res  = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) { toast.error(data.error || 'Registration failed'); return; }

      toast.success('Account Created Successfully 🎉');
      setTimeout(() => router.push(`/dashboard/${finalRole}`), 1200);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleStep1Continue = () => { if (validateStep1()) setStep(2); };

  const handleStep2Continue = () => {
    if (role !== 'user') {
      submitRegistration(role);   // Non-user: create account immediately
    } else {
      setStep(3);                 // User: go to health profile
    }
  };

  const handleCreateAccount = () => {
    if (!validateStep3()) return;
    submitRegistration('user');
  };

  // ── Step indicator ──────────────────────────────────────
  const totalSteps = role === 'user' ? 3 : 2;
  const steps = role === 'user'
    ? ['Personal', 'Role', 'Health']
    : ['Personal', 'Role'];

  // ── Shared: Spinner ─────────────────────────────────────
  const Spinner = () => (
    <span style={{
      width: 16, height: 16,
      border: '2px solid rgba(255,255,255,0.4)',
      borderTop: '2px solid white',
      borderRadius: '50%', display: 'inline-block',
      animation: 'spin 0.8s linear infinite',
    }} />
  );

  // ── Pill select button ──────────────────────────────────
  const Pill = ({
    label, selected, onClick, color = '#7C3AED',
  }: { label: string; selected: boolean; onClick: () => void; color?: string }) => (
    <button
      type="button" onClick={onClick}
      style={{
        padding: '7px 14px', borderRadius: 50, cursor: 'pointer',
        fontFamily: 'inherit', fontWeight: 600, fontSize: 13,
        border: selected ? `2px solid ${color}` : '2px solid rgba(255,255,255,0.15)',
        background: selected ? `${color}22` : 'rgba(255,255,255,0.06)',
        color: selected ? color : '#64748B',
        transition: 'all 0.2s',
      }}
    >{label}</button>
  );

  // ── Select row ──────────────────────────────────────────
  const SelectRow = ({
    label, value, onChange, options,
  }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) => (
    <div>
      <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>
        {label} *
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          ...inputStyle,
          paddingLeft: 13,
          appearance: 'none',
          background: 'rgba(255,255,255,0.12)',
        }}
      >
        <option value="">Select {label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div
      className="auth-gradient"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
    >
      <Toaster position="top-center" toastOptions={{ duration: 4000 }} />

      <div style={{ width: '100%', maxWidth: step === 3 ? 560 : 480 }}>
        <div className="glass" style={{ padding: '40px 36px', borderRadius: 24 }}>

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#1A1035' }}>HEALTHIYS</div>
            <p style={{ color: '#64748B', fontSize: 13, marginTop: 2 }}>Create your free account</p>
          </div>

          {/* Step Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 28 }}>
            {steps.map((label, idx) => {
              const s = idx + 1;
              const done = step > s;
              const active = step === s;
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 13,
                      background: done || active ? 'linear-gradient(135deg,#7C3AED,#EC4899)' : 'rgba(255,255,255,0.2)',
                      color: done || active ? 'white' : '#94A3B8',
                      transition: 'all 0.3s',
                      boxShadow: active ? '0 4px 12px rgba(124,58,237,0.4)' : 'none',
                    }}>
                      {done ? <CheckCircle size={15} /> : s}
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 600, color: active ? '#7C3AED' : '#94A3B8' }}>{label}</span>
                  </div>
                  {s < totalSteps && (
                    <div style={{
                      width: 60, height: 2, margin: '0 4px', marginBottom: 14,
                      background: step > s ? '#7C3AED' : 'rgba(255,255,255,0.2)',
                      borderRadius: 1, transition: 'background 0.3s',
                    }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* ── STEP 1: Personal Details ── */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ color: '#475569', fontSize: 13, fontWeight: 700, marginBottom: 2 }}>Personal Details</p>

              {/* Name */}
              <div style={{ position: 'relative' }}>
                <User size={15} color="#64748B" style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  placeholder="Full Name *"
                  value={personal.name}
                  onChange={e => updatePersonal('name', e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleStep1Continue()}
                  style={inputStyle}
                />
              </div>

              {/* Email */}
              <div style={{ position: 'relative' }}>
                <Mail size={15} color="#64748B" style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  placeholder="Email Address *"
                  value={personal.email}
                  onChange={e => updatePersonal('email', e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleStep1Continue()}
                  style={inputStyle}
                />
              </div>

              {/* Phone */}
              <div style={{ position: 'relative' }}>
                <Phone size={15} color="#64748B" style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="tel"
                  placeholder="Mobile Number *"
                  value={personal.phone}
                  onChange={e => updatePersonal('phone', e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleStep1Continue()}
                  style={inputStyle}
                />
              </div>

              {/* Password */}
              <div style={{ position: 'relative' }}>
                <Lock size={15} color="#64748B" style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Password * (min. 6 chars)"
                  value={personal.password}
                  onChange={e => updatePersonal('password', e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleStep1Continue()}
                  style={{ ...inputStyle, paddingRight: 44 }}
                />
                <button
                  type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {showPass ? <EyeOff size={15} color="#64748B" /> : <Eye size={15} color="#64748B" />}
                </button>
              </div>

              <button
                type="button" onClick={handleStep1Continue}
                style={btnPrimary}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* ── STEP 2: Role Selection ── */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ color: '#475569', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Select your role:</p>

              {ROLES.map(r => (
                <button
                  key={r.id} type="button" onClick={() => setRole(r.id)}
                  style={{
                    padding: '14px 18px', borderRadius: 14, cursor: 'pointer',
                    fontFamily: 'inherit', textAlign: 'left',
                    border: role === r.id ? '2px solid #7C3AED' : '2px solid rgba(255,255,255,0.15)',
                    background: role === r.id ? 'rgba(124,58,237,0.12)' : 'rgba(255,255,255,0.06)',
                    transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 22 }}>{r.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#1A1035' }}>{r.label}</div>
                      <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{r.desc}</div>
                    </div>
                  </div>
                  {role === r.id && <CheckCircle size={18} color="#7C3AED" />}
                </button>
              ))}

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="button" onClick={() => setStep(1)} disabled={loading} style={btnBack}>
                  <ChevronLeft size={15} /> Back
                </button>
                <button
                  type="button" onClick={handleStep2Continue} disabled={loading}
                  style={{ ...btnPrimary, flex: 2, opacity: loading ? 0.8 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? <><Spinner /> Creating...</> : (role === 'user' ? <>Continue <ArrowRight size={15} /></> : <>Create Account 🎉</>)}
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: Health Profile (User only) ── */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ color: '#475569', fontSize: 13, fontWeight: 700, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Heart size={14} color="#EC4899" /> Health Profile
              </p>

              {/* Age + Gender row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Age *</label>
                  <input
                    type="number" min={5} max={120}
                    placeholder="e.g. 25"
                    value={health.age}
                    onChange={e => setHealth(h => ({ ...h, age: e.target.value }))}
                    style={{ ...inputStyle, paddingLeft: 13 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Gender *</label>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {['male','female','other'].map(g => (
                      <button
                        key={g} type="button"
                        onClick={() => setHealth(h => ({ ...h, gender: g }))}
                        style={{
                          flex: 1, padding: '10px 6px', borderRadius: 10, border: 'none',
                          cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600, fontSize: 12,
                          background: health.gender === g ? 'linear-gradient(135deg,#7C3AED,#EC4899)' : 'rgba(255,255,255,0.1)',
                          color: health.gender === g ? 'white' : '#64748B',
                          transition: 'all 0.2s', textTransform: 'capitalize',
                        }}
                      >{g}</button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Height + Weight row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Height (cm) *</label>
                  <input
                    type="number" min={50} max={300}
                    placeholder="e.g. 165"
                    value={health.height}
                    onChange={e => setHealth(h => ({ ...h, height: e.target.value }))}
                    style={{ ...inputStyle, paddingLeft: 13 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Weight (kg) *</label>
                  <input
                    type="number" min={10} max={500}
                    placeholder="e.g. 65"
                    value={health.weight}
                    onChange={e => setHealth(h => ({ ...h, weight: e.target.value }))}
                    style={{ ...inputStyle, paddingLeft: 13 }}
                  />
                </div>
              </div>

              {/* Medical Conditions */}
              <div>
                <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 8 }}>
                  <Activity size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Medical Conditions (select all that apply)
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {MEDICAL_CONDITIONS.map(c => (
                    <Pill
                      key={c} label={c}
                      selected={health.medicalConditions.includes(c)}
                      onClick={() => toggleCondition(c)}
                      color="#EC4899"
                    />
                  ))}
                </div>
              </div>

              {/* Fitness Goal */}
              <SelectRow
                label="Fitness Goal"
                value={health.fitnessGoal}
                onChange={v => setHealth(h => ({ ...h, fitnessGoal: v }))}
                options={FITNESS_GOALS}
              />

              {/* Activity Level */}
              <SelectRow
                label="Activity Level"
                value={health.activityLevel}
                onChange={v => setHealth(h => ({ ...h, activityLevel: v }))}
                options={ACTIVITY_LEVELS}
              />

              {/* Dietary Preference */}
              <div>
                <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 8 }}>
                  <Salad size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Dietary Preference *
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {DIETARY_PREFS.map(d => (
                    <Pill
                      key={d} label={d}
                      selected={health.dietaryPreference === d}
                      onClick={() => setHealth(h => ({ ...h, dietaryPreference: d }))}
                    />
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                <button type="button" onClick={() => setStep(2)} disabled={loading} style={btnBack}>
                  <ChevronLeft size={15} /> Back
                </button>
                <button
                  type="button" onClick={handleCreateAccount} disabled={loading}
                  style={{ ...btnPrimary, flex: 2, opacity: loading ? 0.8 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? <><Spinner /> Creating Account...</> : 'Create Account 🎉'}
                </button>
              </div>
            </div>
          )}

          {/* Sign In link */}
          <p style={{ textAlign: 'center', marginTop: 20, color: '#64748B', fontSize: 13 }}>
            Already have an account?{' '}
            <Link href="/auth/login" style={{ color: '#7C3AED', fontWeight: 700 }}>Sign In</Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        select option { background: #1e1040; color: #e2e8f0; }
      `}</style>
    </div>
  );
}
