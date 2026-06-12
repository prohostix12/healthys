'use client';
import { BarChart2, TrendingUp, Users, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const metrics = [
  { label: 'Total Consultations', value: '186', change: '+18%', up: true, icon: Calendar, color: '#7C3AED' },
  { label: 'Active Patients', value: '45', change: '+6', up: true, icon: Users, color: '#10B981' },
  { label: 'Avg Adherence Rate', value: '82%', change: '+3%', up: true, icon: TrendingUp, color: '#F59E0B' },
  { label: 'Monthly Revenue', value: '$5,800', change: '+8%', up: true, icon: BarChart2, color: '#EC4899' },
];

const monthlyData = [
  { month: 'Jan', consultations: 28 }, { month: 'Feb', consultations: 32 }, { month: 'Mar', consultations: 35 },
  { month: 'Apr', consultations: 30 }, { month: 'May', consultations: 42 }, { month: 'Jun', consultations: 38 },
];

export default function NutritionistReportsPage() {
  const max = Math.max(...monthlyData.map(d => d.consultations));
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Reports & Analytics 📊</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Track your nutrition practice performance</p>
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

      <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Monthly Consultations</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 200 }}>
          {monthlyData.map(d => (
            <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#10B981' }}>{d.consultations}</span>
              <div style={{ width: '100%', maxWidth: 48, height: `${(d.consultations / max) * 160}px`, background: 'linear-gradient(180deg,#10B981,#7C3AED)', borderRadius: '8px 8px 4px 4px' }} />
              <span style={{ fontSize: 12, color: '#94A3B8' }}>{d.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
