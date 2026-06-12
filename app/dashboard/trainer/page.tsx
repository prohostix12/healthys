'use client';
import { Users, Dumbbell, TrendingUp, Award, Clock, CheckCircle } from 'lucide-react';

const stats = [
  { icon: Users,     color: '#F59E0B', label: 'Assigned Clients',    value: '32'  },
  { icon: Dumbbell,  color: '#7C3AED', label: 'Workout Sessions',    value: '8'   },
  { icon: TrendingUp,color: '#10B981', label: 'Avg Fitness Score',   value: '78%' },
  { icon: Award,     color: '#EC4899', label: 'Plans Created',       value: '56'  },
];

const clients = [
  { name: 'Vikram S.', goal: 'Muscle Gain',    sessions: 12, progress: 82 },
  { name: 'Nisha R.',  goal: 'Weight Loss',    sessions: 8,  progress: 68 },
  { name: 'Aman K.',   goal: 'Endurance',      sessions: 15, progress: 91 },
  { name: 'Tanya M.',  goal: 'Flexibility',    sessions: 6,  progress: 55 },
];

const sessions = [
  { client: 'Vikram S.', type: 'Strength Training', time: 'Today 7:00 AM',    status: 'completed' },
  { client: 'Nisha R.',  type: 'Cardio Session',    time: 'Today 5:00 PM',    status: 'upcoming'  },
  { client: 'Aman K.',   type: 'HIIT Workout',      time: 'Tomorrow 6:00 AM', status: 'upcoming'  },
];

export default function TrainerDashboard() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Trainer Dashboard 💪</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Track your clients and manage workout plans</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, marginBottom: 28 }}>
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="stat-card" style={{ textAlign: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <Icon size={22} color={s.color} />
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 13, color: '#94A3B8', marginTop: 4 }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Client Performance</h3>
          {clients.map((c) => (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#F59E0B,#EC4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                  {c.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>{c.goal} · {c.sessions} sessions</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#F59E0B' }}>{c.progress}%</div>
                <div style={{ width: 80, height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 4, overflow: 'hidden', marginTop: 4 }}>
                  <div style={{ height: '100%', width: `${c.progress}%`, background: 'linear-gradient(90deg,#F59E0B,#EC4899)', borderRadius: 4 }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Sessions</h3>
          {sessions.map((s) => (
            <div key={s.client} className="stat-card" style={{ marginBottom: 12, padding: '14px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{s.client}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>{s.type}</div>
                  <div style={{ fontSize: 11, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                    <Clock size={11} /> {s.time}
                  </div>
                </div>
                <div className={`badge ${s.status === 'completed' ? 'badge-green' : 'badge-purple'}`} style={{ fontSize: 11 }}>
                  {s.status === 'completed' ? <CheckCircle size={11} /> : <Clock size={11} />}
                  {s.status}
                </div>
              </div>
            </div>
          ))}
          <button className="btn-primary" style={{ width: '100%', marginTop: 8, padding: '10px', fontSize: 13 }}><span>+ New Session</span></button>
        </div>
      </div>
    </div>
  );
}
