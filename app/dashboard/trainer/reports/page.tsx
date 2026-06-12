'use client';
import { BarChart2, TrendingUp, Users, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const metrics = [
  { label: 'Total Sessions', value: '248', change: '+12%', up: true, icon: Calendar, color: '#7C3AED' },
  { label: 'Active Clients', value: '32', change: '+4', up: true, icon: Users, color: '#F59E0B' },
  { label: 'Avg Completion Rate', value: '87%', change: '+5%', up: true, icon: TrendingUp, color: '#10B981' },
  { label: 'Monthly Revenue', value: '$4,200', change: '-2%', up: false, icon: BarChart2, color: '#EC4899' },
];

const monthlyData = [
  { month: 'Jan', sessions: 32 }, { month: 'Feb', sessions: 38 }, { month: 'Mar', sessions: 45 },
  { month: 'Apr', sessions: 40 }, { month: 'May', sessions: 52 }, { month: 'Jun', sessions: 41 },
];

export default function TrainerReportsPage() {
  const maxSessions = Math.max(...monthlyData.map(d => d.sessions));

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Reports & Analytics 📊</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Track your training performance and client progress</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, marginBottom: 28 }}>
        {metrics.map(m => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="stat-card" style={{ textAlign: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `${m.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <Icon size={22} color={m.color} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: m.color }}>{m.value}</div>
              <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>{m.label}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: m.up ? '#10B981' : '#EF4444', marginTop: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                {m.up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />} {m.change}
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass" style={{ padding: 24, borderRadius: 20, marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Monthly Sessions</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 200 }}>
          {monthlyData.map(d => (
            <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#F59E0B' }}>{d.sessions}</span>
              <div style={{ width: '100%', maxWidth: 48, height: `${(d.sessions / maxSessions) * 160}px`, background: 'linear-gradient(180deg,#F59E0B,#EC4899)', borderRadius: '8px 8px 4px 4px', transition: 'height 0.5s ease' }} />
              <span style={{ fontSize: 12, color: '#94A3B8' }}>{d.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
