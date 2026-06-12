'use client';

import { useEffect, useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import { User, Mail, Phone, Lock, Eye, EyeOff, Save, Dumbbell } from 'lucide-react';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 16px', borderRadius: 12,
  border: '2px solid rgba(124,58,237,0.15)', fontSize: 14,
  fontFamily: 'inherit', outline: 'none', transition: 'all 0.3s',
  background: '#fff', color: '#1E1B4B',
};

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8,
};

export default function ServicePanelSettingsPage() {
  const [profile, setProfile] = useState({ name: '', email: '', phone: '' });
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(d => {
        if (d.user) setProfile({ name: d.user.name || '', email: d.user.email || '', phone: d.user.phone || '' });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/auth/update-profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save');
      toast.success('Profile updated!');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) return toast.error('Passwords do not match');
    if (passwords.next.length < 6) return toast.error('Password must be at least 6 characters');
    setSaving(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: passwords.current, newPassword: passwords.next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to change password');
      toast.success('Password changed!');
      setPasswords({ current: '', next: '', confirm: '' });
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: 60, color: '#94A3B8' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 680 }}>
      <Toaster position="top-center" />

      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E1B4B', margin: 0 }}>Settings</h1>
        <p style={{ color: '#6B7280', fontSize: 13 }}>Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#EC4899)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Dumbbell size={24} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', margin: 0 }}>Profile Information</h2>
            <p style={{ color: '#6B7280', fontSize: 13, margin: 0 }}>Update your fitness centre owner details</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={labelStyle}><User size={13} style={{ marginRight: 5 }} />Full Name</label>
            <input style={inputStyle} value={profile.name}
              onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
              onFocus={e => (e.target.style.borderColor = '#7C3AED')}
              onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.15)')} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={labelStyle}><Mail size={13} style={{ marginRight: 5 }} />Email</label>
              <input style={{ ...inputStyle, background: 'rgba(248,250,252,0.8)' }} value={profile.email} readOnly
                title="Email cannot be changed" />
            </div>
            <div>
              <label style={labelStyle}><Phone size={13} style={{ marginRight: 5 }} />Phone</label>
              <input style={inputStyle} value={profile.phone}
                onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                onFocus={e => (e.target.style.borderColor = '#7C3AED')}
                onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.15)')} />
            </div>
          </div>
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 50, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', fontSize: 12, fontWeight: 700 }}>
              🏋️ Fitness Owner
            </span>
          </div>
          <button type="submit" disabled={saving} className="btn-primary"
            style={{ alignSelf: 'flex-start', padding: '11px 24px', fontSize: 14, opacity: saving ? 0.7 : 1 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Save size={15} /> {saving ? 'Saving...' : 'Save Profile'}
            </span>
          </button>
        </form>
      </div>

      {/* Password Section */}
      <div className="white-card" style={{ padding: 28, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(124,58,237,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock size={18} color="#7C3AED" />
          </div>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', margin: 0 }}>Change Password</h2>
            <p style={{ color: '#6B7280', fontSize: 13, margin: 0 }}>Keep your account secure</p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { key: 'current', label: 'Current Password' },
            { key: 'next',    label: 'New Password' },
            { key: 'confirm', label: 'Confirm New Password' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label style={labelStyle}>{label}</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  style={{ ...inputStyle, paddingRight: 44 }}
                  value={passwords[key as keyof typeof passwords]}
                  onChange={e => setPasswords(p => ({ ...p, [key]: e.target.value }))}
                  onFocus={e => (e.target.style.borderColor = '#7C3AED')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(124,58,237,0.15)')}
                />
                {key === 'current' && (
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8' }}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                )}
              </div>
            </div>
          ))}
          <button type="submit" disabled={saving}
            style={{ alignSelf: 'flex-start', padding: '11px 24px', borderRadius: 10, border: '2px solid rgba(124,58,237,0.25)', background: 'rgba(124,58,237,0.06)', color: '#7C3AED', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, opacity: saving ? 0.7 : 1 }}>
            <Lock size={14} /> {saving ? 'Changing...' : 'Change Password'}
          </button>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="white-card" style={{ padding: 28, border: '1px solid rgba(239,68,68,0.2)' }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#DC2626', marginBottom: 8 }}>Danger Zone</h2>
        <p style={{ color: '#6B7280', fontSize: 13, marginBottom: 16 }}>
          Deleting your account will remove all your centres and data permanently.
        </p>
        <button
          style={{ padding: '10px 20px', borderRadius: 10, border: '2px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.06)', color: '#DC2626', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}
          onClick={() => toast.error('Account deletion requires contacting support.')}>
          Delete Account
        </button>
      </div>
    </div>
  );
}
