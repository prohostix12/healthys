'use client';
import { Users, Search, FileText, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const patientsData = [
  { id: 1, name: 'Anita Verma', condition: 'Diabetes Management', plan: 'Low GI Diet', sessions: 10, progress: 78, joined: 'Jan 2026', status: 'active' },
  { id: 2, name: 'Suresh Gupta', condition: 'Weight Loss', plan: 'Calorie Deficit', sessions: 14, progress: 85, joined: 'Dec 2025', status: 'active' },
  { id: 3, name: 'Meera Joshi', condition: 'PCOS', plan: 'Anti-Inflammatory', sessions: 7, progress: 60, joined: 'Mar 2026', status: 'active' },
  { id: 4, name: 'Karan Malhotra', condition: 'Muscle Gain', plan: 'High Protein', sessions: 5, progress: 45, joined: 'Apr 2026', status: 'new' },
  { id: 5, name: 'Divya Nair', condition: 'Pregnancy Nutrition', plan: 'Prenatal Diet', sessions: 8, progress: 70, joined: 'Feb 2026', status: 'active' },
];

export default function PatientsPage() {
  const [search, setSearch] = useState('');
  const filtered = patientsData.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>My Patients 🩺</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Manage and monitor patient nutrition plans</p>
      </div>

      <div style={{ position: 'relative', marginBottom: 24 }}>
        <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
        <input placeholder="Search patients..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: 14, outline: 'none' }} />
      </div>

      <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['Patient', 'Condition', 'Diet Plan', 'Sessions', 'Progress', 'Status'].map(h => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#10B981,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{p.name[0]}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8' }}>Joined {p.joined}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 16px', fontSize: 13 }}>{p.condition}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: '#94A3B8' }}>{p.plan}</td>
                <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 600 }}>{p.sessions}</td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 60, height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${p.progress}%`, background: 'linear-gradient(90deg,#10B981,#7C3AED)', borderRadius: 4 }} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#10B981' }}>{p.progress}%</span>
                  </div>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <span className={`badge ${p.status === 'active' ? 'badge-green' : 'badge-purple'}`} style={{ fontSize: 11 }}>{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
