'use client';
import { useEffect, useState } from 'react';
import { Activity, Droplets, Footprints, Heart, TrendingUp, Calendar, Apple, Bell, User, Mail, Phone, Ruler, Weight, Target, Leaf, Dumbbell } from 'lucide-react';
import Link from 'next/link';

// ── Types ───────────────────────────────────────────────────
interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  age: number | null;
  gender: string | null;
  height: number | null;
  weight: number | null;
  medicalConditions: string[];
  fitnessGoal: string | null;
  activityLevel: string | null;
  dietaryPreference: string | null;
}

const np = (val: unknown): string =>
  val === null || val === undefined || val === '' ? 'Not Provided' : String(val);

// ── Static stats (non-personalised) ────────────────────────
const STATS = [
  { icon: Apple,      color: '#EC4899', label: 'Calories Today', value: '—',    unit: 'kcal',  progress: 0 },
  { icon: Droplets,   color: '#06B6D4', label: 'Water Intake',   value: '—',    unit: 'L',     progress: 0 },
  { icon: Footprints, color: '#F59E0B', label: 'Daily Steps',    value: '—',    unit: 'steps', progress: 0 },
  { icon: Heart,      color: '#EF4444', label: 'Heart Rate',     value: '—',    unit: 'bpm',   progress: 0 },
  { icon: TrendingUp, color: '#10B981', label: 'Weight Progress',value: '—',    unit: 'kg',    progress: 0 },
  { icon: Activity,   color: '#7C3AED', label: 'Active Calories',value: '—',    unit: 'kcal',  progress: 0 },
];

// ── Badge colour by role ────────────────────────────────────
const roleBadgeColor: Record<string, string> = {
  user:         '#7C3AED',
  nutritionist: '#10B981',
  trainer:      '#F59E0B',
  fitness:      '#06B6D4',
  admin:        '#EF4444',
};

export default function UserDashboard() {
  const [user, setUser]       = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(data => {
        if (data.success) setUser(data.user);
        else setError(data.error || 'Failed to load profile');
      })
      .catch(() => setError('Could not connect to server'))
      .finally(() => setLoading(false));
  }, []);

  const initial = user?.name ? user.name.trim()[0].toUpperCase() : '?';
  const badgeColor = roleBadgeColor[user?.role ?? 'user'] ?? '#7C3AED';
  const greeting   = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  })();

  // ── Profile info rows ────────────────────────────────────
  const infoRows = user ? [
    { icon: User,   label: 'Full Name',          value: np(user.name),              color: '#7C3AED' },
    { icon: Mail,   label: 'Email',              value: np(user.email),             color: '#06B6D4' },
    { icon: Phone,  label: 'Mobile',             value: np(user.phone),             color: '#10B981' },
    { icon: User,   label: 'Gender',             value: np(user.gender) !== 'Not Provided' ? (user.gender![0].toUpperCase() + user.gender!.slice(1)) : 'Not Provided', color: '#EC4899' },
    { icon: User,   label: 'Age',                value: user.age ? `${user.age} yrs`   : 'Not Provided', color: '#F59E0B' },
    { icon: Ruler,  label: 'Height',             value: user.height ? `${user.height} cm` : 'Not Provided', color: '#10B981' },
    { icon: Weight, label: 'Weight',             value: user.weight ? `${user.weight} kg` : 'Not Provided', color: '#EF4444' },
    { icon: Target, label: 'Fitness Goal',       value: np(user.fitnessGoal),       color: '#7C3AED' },
    { icon: Activity, label: 'Activity Level',  value: np(user.activityLevel),    color: '#F59E0B' },
    { icon: Leaf,   label: 'Dietary Preference', value: np(user.dietaryPreference), color: '#10B981' },
  ] : [];

  return (
    <div>
      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
            {loading ? 'Loading…' : error ? 'Dashboard' : `${greeting}, ${user?.name?.split(' ')[0]}! 👋`}
          </h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Here&apos;s your health overview</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/dashboard/user/notifications">
            <button style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 10, padding: 10, cursor: 'pointer', position: 'relative' }}>
              <Bell size={18} color="#A78BFA" />
            </button>
          </Link>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
          }}>
            {initial}
          </div>
        </div>
      </div>

      {/* ── Loading skeleton ── */}
      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', justifyContent: 'center', padding: '60px 0' }}>
          <div style={{ width: 40, height: 40, border: '3px solid rgba(124,58,237,0.3)', borderTop: '3px solid #7C3AED', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <p style={{ color: '#64748B', fontSize: 14 }}>Loading your profile…</p>
        </div>
      )}

      {/* ── Error state ── */}
      {!loading && error && (
        <div className="glass" style={{ padding: 32, borderRadius: 20, textAlign: 'center', color: '#EF4444' }}>
          <p style={{ fontWeight: 600, marginBottom: 8 }}>⚠️ {error}</p>
          <p style={{ fontSize: 13, color: '#94A3B8' }}>Please try refreshing the page or logging in again.</p>
        </div>
      )}

      {/* ── Main content ── */}
      {!loading && !error && user && (
        <>
          {/* ── Stats Grid (placeholder until real tracking exists) ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginBottom: 28 }}>
            {STATS.map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} color={s.color} />
                    </div>
                    <span style={{ fontSize: 12, color: '#64748B', fontWeight: 600 }}>{s.label}</span>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4, color: '#94A3B8' }}>
                    {s.value} <span style={{ fontSize: 13, fontWeight: 400 }}>{s.unit}</span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 4 }}>
                    <div style={{ height: '100%', width: `${s.progress}%`, background: `linear-gradient(90deg,${s.color},${s.color}99)`, borderRadius: 4 }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Bottom grid ── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

            {/* ── Profile Card ── */}
            <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>My Profile</h3>
                <Link href="/dashboard/user/profile" style={{ fontSize: 13, color: '#A78BFA', fontWeight: 600, textDecoration: 'none' }}>
                  Edit →
                </Link>
              </div>

              {/* Avatar + role badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, fontWeight: 800, color: 'white',
                }}>
                  {initial}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{user.name}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>{user.email}</div>
                  <span style={{
                    display: 'inline-block', marginTop: 6,
                    padding: '2px 10px', borderRadius: 50, fontSize: 11, fontWeight: 700,
                    background: `${badgeColor}22`, color: badgeColor, textTransform: 'capitalize',
                  }}>
                    {user.role}
                  </span>
                </div>
              </div>

              {/* Info rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {infoRows.slice(0, 7).map(row => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Icon size={13} color={row.color} />
                        <span style={{ color: '#94A3B8', fontSize: 12 }}>{row.label}</span>
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 13, color: row.value === 'Not Provided' ? '#475569' : row.color }}>
                        {row.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Health Info Card ── */}
            <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>Health Details</h3>
                <Link href="/dashboard/user/profile" style={{ fontSize: 13, color: '#A78BFA', fontWeight: 600, textDecoration: 'none' }}>
                  Update →
                </Link>
              </div>

              {/* Health rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {infoRows.slice(7).map(row => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Icon size={13} color={row.color} />
                        <span style={{ color: '#94A3B8', fontSize: 12 }}>{row.label}</span>
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 13, color: row.value === 'Not Provided' ? '#475569' : row.color }}>
                        {row.value}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Medical conditions */}
              <div>
                <p style={{ fontSize: 12, color: '#64748B', fontWeight: 600, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Dumbbell size={12} color="#EC4899" /> Medical Conditions
                </p>
                {user.medicalConditions && user.medicalConditions.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {user.medicalConditions.map(c => (
                      <span key={c} style={{ padding: '4px 10px', borderRadius: 50, fontSize: 11, fontWeight: 600, background: 'rgba(236,72,153,0.15)', color: '#F9A8D4' }}>
                        {c}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span style={{ fontSize: 13, color: '#475569' }}>Not Provided</span>
                )}
              </div>

              {/* Quick links */}
              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                <Link href="/dashboard/user/meal-planner" style={{ flex: 1 }}>
                  <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: 12 }}>
                    <span>Meal Planner</span>
                  </button>
                </Link>
                <Link href="/dashboard/user/appointments" style={{ flex: 1 }}>
                  <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: 12 }}>
                    <span>Book Appointment</span>
                  </button>
                </Link>
              </div>
            </div>

          </div>
        </>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
