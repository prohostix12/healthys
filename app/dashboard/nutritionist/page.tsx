'use client';
import { Users, Calendar, UtensilsCrossed, TrendingUp, CheckCircle, Clock } from 'lucide-react';

const stats = [
  { icon: Users,           color: '#10B981', label: 'Total Patients',       value: '48'  },
  { icon: Calendar,        color: '#7C3AED', label: 'Active Appointments',  value: '12'  },
  { icon: UtensilsCrossed, color: '#EC4899', label: 'Diet Plans Created',   value: '134' },
  { icon: TrendingUp,      color: '#F59E0B', label: 'Success Rate',         value: '94%' },
];

const patients = [
  { name: 'Ananya K.',  goal: 'Weight Loss',   progress: 75, last: '2 days ago' },
  { name: 'Rohan M.',   goal: 'PCOS Care',     progress: 60, last: 'Yesterday'  },
  { name: 'Meera S.',   goal: 'Weight Gain',   progress: 45, last: '3 days ago' },
  { name: 'Dev P.',     goal: 'Diabetic Plan', progress: 88, last: 'Today'      },
];

const appointments = [
  { patient: 'Ananya K.', time: 'Today 11:00 AM',   status: 'confirmed' },
  { patient: 'Rohan M.',  time: 'Today 2:00 PM',    status: 'pending'   },
  { patient: 'Meera S.',  time: 'Tomorrow 9:00 AM', status: 'confirmed' },
];

export default function NutritionistDashboard() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Nutritionist Dashboard 🥗</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Manage your patients and diet plans</p>
      </div>

      {/* Stats */}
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
        {/* Patients */}
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Active Patients</h3>
          {patients.map((p) => (
            <div key={p.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#EC4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                  {p.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>{p.goal} · {p.last}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#10B981' }}>{p.progress}%</div>
                <div style={{ width: 80, height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 4, overflow: 'hidden', marginTop: 4 }}>
                  <div style={{ height: '100%', width: `${p.progress}%`, background: 'linear-gradient(90deg,#10B981,#7C3AED)', borderRadius: 4 }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Today's Appointments */}
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Appointments</h3>
          {appointments.map((a) => (
            <div key={a.patient} className="stat-card" style={{ marginBottom: 12, padding: '14px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{a.patient}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                    <Clock size={11} /> {a.time}
                  </div>
                </div>
                <div className={`badge ${a.status === 'confirmed' ? 'badge-green' : 'badge-purple'}`} style={{ fontSize: 11 }}>
                  {a.status === 'confirmed' ? <CheckCircle size={11} /> : <Clock size={11} />}
                  {a.status}
                </div>
              </div>
            </div>
          ))}
          <button className="btn-primary" style={{ width: '100%', marginTop: 8, padding: '10px', fontSize: 13 }}><span>+ Add Appointment</span></button>
        </div>
      </div>
    </div>
  );
}
