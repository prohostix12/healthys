'use client';
import { UtensilsCrossed, Plus, Clock, Users, ChevronRight } from 'lucide-react';

const dietPlans = [
  { id: 1, name: 'Mediterranean Balance', type: 'Heart Health', duration: '12 weeks', patients: 8, meals: 21, calories: '1800-2200', color: '#10B981' },
  { id: 2, name: 'Keto Transformation', type: 'Weight Loss', duration: '8 weeks', patients: 12, meals: 21, calories: '1500-1800', color: '#F59E0B' },
  { id: 3, name: 'Plant-Based Power', type: 'Vegan Nutrition', duration: '6 weeks', patients: 5, meals: 21, calories: '1600-2000', color: '#7C3AED' },
  { id: 4, name: 'Diabetic-Friendly', type: 'Diabetes Management', duration: '10 weeks', patients: 10, meals: 21, calories: '1400-1700', color: '#EC4899' },
  { id: 5, name: 'Prenatal Nutrition', type: 'Pregnancy', duration: '40 weeks', patients: 3, meals: 21, calories: '2200-2500', color: '#06B6D4' },
  { id: 6, name: 'Sports Performance', type: 'Athletic', duration: '8 weeks', patients: 7, meals: 28, calories: '2500-3000', color: '#EF4444' },
];

export default function DietPlansPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Diet Plans 🥗</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Create and manage diet plans for your patients</p>
        </div>
        <button className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Plus size={16} /> New Diet Plan</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
        {dietPlans.map(plan => (
          <div key={plan.id} className="glass" style={{ borderRadius: 20, padding: 24, cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', position: 'relative', overflow: 'hidden' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: plan.color }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: `${plan.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UtensilsCrossed size={20} color={plan.color} />
              </div>
              <span style={{ fontSize: 11, color: '#94A3B8', background: 'rgba(255,255,255,0.06)', padding: '4px 10px', borderRadius: 8 }}>{plan.calories} cal</span>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{plan.name}</h3>
            <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 16 }}>{plan.type}</p>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8' }}><Clock size={13} /> {plan.duration}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8' }}><Users size={13} /> {plan.patients} patients</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8' }}><UtensilsCrossed size={13} /> {plan.meals} meals/wk</div>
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
