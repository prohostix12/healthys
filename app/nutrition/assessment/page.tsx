'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const conditions = [
  'DIABETES', 'HYPERTENSION',
  'THYROID', 'SLEEP ISSUES',
  'CHOLESTROL', 'PHYSICAL INJURY',
  'PCOS', 'DEPRESSION'
];

export default function AssessmentPage() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (cond: string) => {
    setSelected(prev => 
      prev.includes(cond) ? prev.filter(c => c !== cond) : [...prev, cond]
    );
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #d3a4b9 0%, #aeb4d2 100%)',
      fontFamily: 'sans-serif',
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    }}>
      
      {/* Top Left Image */}
      <div style={{
        position: 'absolute',
        top: 40, left: 40,
        width: 120, height: 120,
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
      }}>
        <img 
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=300" 
          alt="Nutrition"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginTop: 60, marginBottom: 60 }}>
        <h1 style={{ 
          fontSize: '2.5rem', fontWeight: 900, color: '#333', 
          textDecoration: 'underline', textDecorationThickness: '4px', textUnderlineOffset: '8px',
          textTransform: 'uppercase', letterSpacing: '2px'
        }}>
          NUTRITION
        </h1>
      </div>

      {/* Main Card */}
      <div style={{ maxWidth: 700, margin: '0 auto', width: '100%' }}>
        
        {/* Question Box */}
        <div style={{
          background: '#f4d6c4',
          padding: '24px',
          textAlign: 'center',
          marginBottom: 40,
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ 
            fontSize: '1.8rem', fontWeight: 700, color: '#fff', 
            textShadow: '1px 1px 2px rgba(0,0,0,0.2)', margin: 0
          }}>
            Any medical condition?
          </h2>
        </div>

        {/* Options Grid */}
        <div style={{
          background: '#c0cad4',
          borderRadius: 80,
          padding: '60px 40px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px'
          }}>
            {conditions.map((cond, i) => {
              // Alternating checkered pattern for colors as in the image
              const isDark = (Math.floor(i / 2) + i % 2) % 2 === 0;
              const isSelected = selected.includes(cond);
              
              return (
                <button
                  key={cond}
                  onClick={() => toggle(cond)}
                  style={{
                    padding: '20px',
                    border: 'none',
                    background: isSelected ? '#7C3AED' : (isDark ? '#515151' : '#b2afaa'),
                    color: '#fff',
                    fontSize: '1rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: isSelected ? 'inset 0 0 0 3px #fff' : 'none',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                >
                  {cond}
                </button>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/nutrition">
              <button style={{
                padding: '12px 32px',
                background: '#333', color: '#fff',
                border: 'none', borderRadius: 24,
                fontSize: '1rem', fontWeight: 700, cursor: 'pointer'
              }}>
                Continue
              </button>
            </Link>
          </div>
        </div>

      </div>

      {/* Bottom Right Robot */}
      <div style={{
        position: 'fixed',
        bottom: 20, right: 20,
        width: 100, height: 100,
        background: '#f5f0e1',
        padding: 10,
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center', fontSize: 12, fontWeight: 'bold' }}>
          🤖 HELLO
        </div>
      </div>
      
    </div>
  );
}
