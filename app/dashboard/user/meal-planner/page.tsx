'use client';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const mealPlan = [
  {
    day: '01',
    breakfast: 'Smoked salmon with crème fraîche, cucumber & mint. Snack: celery & almond butter',
    lunch: 'Sliced roast beef with raw milk cheddar cheese, arugula, tomatoes & mustard',
    dinner: 'Broiled chicken breast tenders with red pepper & braised brussels sprouts'
  },
  {
    day: '02',
    breakfast: 'Poached eggs with heirloom tomatoes & fresh basil',
    lunch: 'Chicken salad with romaine, arugula, strawberries, pecans & balsamic',
    dinner: 'Sautéed steak tips with kale, caramelized onions, & crimini mushrooms'
  },
  {
    day: '03',
    breakfast: 'Primal parfait with Greek yogurt, pecans & mixed berries',
    lunch: 'Shrimp salad with romaine, avocado, orange & lime dressing',
    dinner: 'Sautéed turkey cutlets with bacon & braised apple cabbage'
  },
  {
    day: '04',
    breakfast: 'Fried eggs with fresh kale. Snack: yogurt medley',
    lunch: 'Turkey wraps with guacamole & pico de gallo (& optional corn tortillas)',
    dinner: 'Spicy beef stuffed peppers with roasted sweet potato'
  },
  {
    day: '05',
    breakfast: 'Strawberry protein shake with creamy almond butter',
    lunch: 'Tuna salad with cherry tomatoes, cucumber, olives & lemon dressing. Snack: yogurt medley',
    dinner: 'Broiled wild salmon with asparagus & portobello mushrooms'
  },
  {
    day: '06',
    breakfast: 'Mini frittatas with roasted cauliflower & smashed potatoes',
    lunch: 'Smoked salmon rolled with spinach, red pepper & guacamole. Snack: celery & almond butter',
    dinner: 'Stir-fried wild shrimp with mixed vegetables, scallions & fresh basil'
  },
  {
    day: '07',
    breakfast: 'Pretty primal quinoa with banana, blueberries & pecans',
    lunch: 'Chicken salad with mixed greens, carrots, celery, apple & walnuts',
    dinner: 'Braised beef stew with kale, onions, carrots, shiitake mushrooms & red wine'
  }
];

export default function MealPlannerPage() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      
      <div style={{ marginBottom: 20 }}>
        <Link href="/dashboard/user" style={{ color: '#A78BFA', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div style={{
        background: '#fff',
        borderRadius: 24,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        color: '#333'
      }}>
        
        {/* Banner Section */}
        <div style={{ position: 'relative', background: '#f5f5f5', padding: '40px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: 10, letterSpacing: '1px' }}>
            Personal Nutrition Planner
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#666', maxWidth: 600 }}>
            guide you toward healthy food choices while helping you enjoy the foods you are eating.
          </p>
          
          <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '40%', opacity: 0.8 }}>
            <img 
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800" 
              alt="Healthy fruits" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {/* White jagged edge overlay */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 40, background: 'linear-gradient(to right, #f5f5f5, transparent)' }} />
          </div>
        </div>

        {/* Table Section */}
        <div style={{ padding: '20px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F59E0B', color: '#fff' }}>
                <th style={{ padding: '16px 24px', fontSize: '1.2rem', fontWeight: 700, border: '1px solid #e5e7eb' }}>DAY</th>
                <th style={{ padding: '16px 24px', fontSize: '1.2rem', fontWeight: 700, border: '1px solid #e5e7eb', width: '30%' }}>BREAKFAST</th>
                <th style={{ padding: '16px 24px', fontSize: '1.2rem', fontWeight: 700, border: '1px solid #e5e7eb', width: '30%' }}>LUNCH</th>
                <th style={{ padding: '16px 24px', fontSize: '1.2rem', fontWeight: 700, border: '1px solid #e5e7eb', width: '30%' }}>DINNER</th>
              </tr>
            </thead>
            <tbody>
              {mealPlan.map((row) => (
                <tr key={row.day} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '20px 24px', fontSize: '2rem', fontWeight: 300, border: '1px solid #e5e7eb', textAlign: 'center', color: '#666' }}>
                    {row.day}
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '0.95rem', lineHeight: 1.5, border: '1px solid #e5e7eb', color: '#444' }}>
                    {row.breakfast}
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '0.95rem', lineHeight: 1.5, border: '1px solid #e5e7eb', color: '#444' }}>
                    {row.lunch}
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '0.95rem', lineHeight: 1.5, border: '1px solid #e5e7eb', color: '#444' }}>
                    {row.dinner}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
