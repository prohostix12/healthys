'use client';
import { Settings, Bell, Shield, Globe, Palette, Save } from 'lucide-react';

export default function AdminSettingsPage() {
  const toggleStyle = {
    width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
    position: 'relative' as const, transition: 'background 0.2s',
  };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Settings ⚙️</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Configure platform settings and preferences</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 700 }}>
        {/* General */}
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Globe size={18} color="#7C3AED" />
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>General</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14 }}>Site Name</div><div style={{ fontSize: 12, color: '#94A3B8' }}>The name of your platform</div></div>
              <input defaultValue="HEALTHIYS" style={{ padding: '8px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: 14, outline: 'none', width: 200 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14 }}>Maintenance Mode</div><div style={{ fontSize: 12, color: '#94A3B8' }}>Temporarily disable the site</div></div>
              <button style={{ ...toggleStyle, background: 'rgba(255,255,255,0.15)' }}><div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: 3, transition: 'left 0.2s' }} /></button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Bell size={18} color="#F59E0B" />
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Notifications</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14 }}>Email Notifications</div><div style={{ fontSize: 12, color: '#94A3B8' }}>Send email alerts for new signups</div></div>
              <button style={{ ...toggleStyle, background: '#7C3AED' }}><div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, right: 3, transition: 'left 0.2s' }} /></button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14 }}>Push Notifications</div><div style={{ fontSize: 12, color: '#94A3B8' }}>Browser push notifications</div></div>
              <button style={{ ...toggleStyle, background: '#7C3AED' }}><div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, right: 3, transition: 'left 0.2s' }} /></button>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Shield size={18} color="#10B981" />
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Security</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><div style={{ fontWeight: 600, fontSize: 14 }}>Two-Factor Authentication</div><div style={{ fontSize: 12, color: '#94A3B8' }}>Require 2FA for admin accounts</div></div>
              <button style={{ ...toggleStyle, background: '#7C3AED' }}><div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, right: 3, transition: 'left 0.2s' }} /></button>
            </div>
          </div>
        </div>

        <button className="btn-primary" style={{ padding: '14px 24px', fontSize: 15, alignSelf: 'flex-start' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Save size={16} /> Save Changes</span>
        </button>
      </div>
    </div>
  );
}
