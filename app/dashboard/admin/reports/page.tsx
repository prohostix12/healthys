'use client';
import { BarChart2, TrendingUp, Users, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const metrics = [
  { label: 'Total Users', value: '1,248', change: '+22%', up: true, icon: Users, color: '#7C3AED' },
  { label: 'Active Subscriptions', value: '91', change: '+15%', up: true, icon: TrendingUp, color: '#10B981' },
  { label: 'Total Revenue', value: '$18,400', change: '+12%', up: true, icon: DollarSign, color: '#F59E0B' },
  { label: 'Churn Rate', value: '3.2%', change: '-0.5%', up: true, icon: BarChart2, color: '#EC4899' },
];

const monthlyData = [
  { month: 'Jan', revenue: 12000 }, { month: 'Feb', revenue: 14500 }, { month: 'Mar', revenue: 15200 },
  { month: 'Apr', revenue: 13800 }, { month: 'May', revenue: 17200 }, { month: 'Jun', revenue: 18400 },
];

export default function AdminReportsPage() {
  const max = Math.max(...monthlyData.map(d => d.revenue));
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Reports & Analytics 📊</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Platform-wide performance insights</p>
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
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 24 }}>Monthly Revenue</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 200 }}>
          {monthlyData.map(d => (
            <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#F59E0B' }}>${(d.revenue / 1000).toFixed(1)}k</span>
              <div style={{ width: '100%', maxWidth: 48, height: `${(d.revenue / max) * 160}px`, background: 'linear-gradient(180deg,#EF4444,#7C3AED)', borderRadius: '8px 8px 4px 4px' }} />
              <span style={{ fontSize: 12, color: '#94A3B8' }}>{d.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
