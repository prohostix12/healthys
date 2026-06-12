'use client';
import { Users, Search, Filter, MessageSquare, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const clientsData = [
  { id: 1, name: 'Vikram Sharma', goal: 'Muscle Gain', sessions: 12, progress: 82, plan: 'Strength Training', joined: 'Jan 2026', status: 'active' },
  { id: 2, name: 'Nisha Rao', goal: 'Weight Loss', sessions: 8, progress: 68, plan: 'Cardio + Diet', joined: 'Feb 2026', status: 'active' },
  { id: 3, name: 'Aman Kumar', goal: 'Endurance', sessions: 15, progress: 91, plan: 'HIIT Program', joined: 'Dec 2025', status: 'active' },
  { id: 4, name: 'Tanya Mehta', goal: 'Flexibility', sessions: 6, progress: 55, plan: 'Yoga + Stretch', joined: 'Mar 2026', status: 'active' },
  { id: 5, name: 'Raj Patel', goal: 'Weight Loss', sessions: 3, progress: 30, plan: 'Beginner Cardio', joined: 'May 2026', status: 'new' },
  { id: 6, name: 'Priya Singh', goal: 'Toning', sessions: 10, progress: 75, plan: 'Full Body', joined: 'Jan 2026', status: 'active' },
];

export default function ClientsPage() {
  const [search, setSearch] = useState('');
  const filtered = clientsData.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>My Clients 👥</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Manage and track your assigned clients</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: 14, outline: 'none' }}
          />
        </div>
        <button className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Filter size={14} /> Filter</span></button>
      </div>

      <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['Client', 'Goal', 'Plan', 'Sessions', 'Progress', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#F59E0B,#EC4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{c.name[0]}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8' }}>Joined {c.joined}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 16px', fontSize: 13 }}>{c.goal}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: '#94A3B8' }}>{c.plan}</td>
                <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 600 }}>{c.sessions}</td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 60, height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${c.progress}%`, background: 'linear-gradient(90deg,#F59E0B,#EC4899)', borderRadius: 4 }} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#F59E0B' }}>{c.progress}%</span>
                  </div>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <span className={`badge ${c.status === 'active' ? 'badge-green' : 'badge-purple'}`} style={{ fontSize: 11 }}>{c.status}</span>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ background: 'rgba(124,58,237,0.15)', border: 'none', borderRadius: 8, padding: '6px 8px', cursor: 'pointer' }}><MessageSquare size={14} color="#7C3AED" /></button>
                    <button style={{ background: 'rgba(16,185,129,0.15)', border: 'none', borderRadius: 8, padding: '6px 8px', cursor: 'pointer' }}><TrendingUp size={14} color="#10B981" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
