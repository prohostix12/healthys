'use client';
import { Dumbbell, Plus, Clock, Users, ChevronRight } from 'lucide-react';

const workoutPlans = [
  { id: 1, name: 'Strength Builder Pro', type: 'Strength Training', duration: '8 weeks', clients: 12, exercises: 24, difficulty: 'Advanced', color: '#F59E0B' },
  { id: 2, name: 'Fat Burner HIIT', type: 'HIIT / Cardio', duration: '6 weeks', clients: 8, exercises: 18, difficulty: 'Intermediate', color: '#EF4444' },
  { id: 3, name: 'Beginner Foundations', type: 'Full Body', duration: '4 weeks', clients: 15, exercises: 12, difficulty: 'Beginner', color: '#10B981' },
  { id: 4, name: 'Yoga & Flexibility', type: 'Flexibility', duration: '6 weeks', clients: 6, exercises: 16, difficulty: 'Beginner', color: '#7C3AED' },
  { id: 5, name: 'Marathon Prep', type: 'Endurance', duration: '12 weeks', clients: 4, exercises: 20, difficulty: 'Advanced', color: '#EC4899' },
  { id: 6, name: 'Core Crusher', type: 'Core Training', duration: '4 weeks', clients: 10, exercises: 14, difficulty: 'Intermediate', color: '#06B6D4' },
];

export default function WorkoutPlansPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Workout Plans 🏋️</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Create and manage workout plans for your clients</p>
        </div>
        <button className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Plus size={16} /> New Plan</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
        {workoutPlans.map(plan => (
          <div key={plan.id} className="glass" style={{ borderRadius: 20, padding: 24, cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', position: 'relative', overflow: 'hidden' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: plan.color }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: `${plan.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Dumbbell size={20} color={plan.color} />
              </div>
              <span className={`badge ${plan.difficulty === 'Beginner' ? 'badge-green' : plan.difficulty === 'Intermediate' ? 'badge-purple' : ''}`}
                style={{ fontSize: 11, ...(plan.difficulty === 'Advanced' ? { background: 'rgba(239,68,68,0.15)', color: '#EF4444' } : {}) }}>
                {plan.difficulty}
              </span>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{plan.name}</h3>
            <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 16 }}>{plan.type}</p>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8' }}>
                <Clock size={13} /> {plan.duration}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8' }}>
                <Users size={13} /> {plan.clients} clients
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8' }}>
                <Dumbbell size={13} /> {plan.exercises} exercises
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', color: plan.color, fontSize: 13, fontWeight: 600 }}>
              View Details <ChevronRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
