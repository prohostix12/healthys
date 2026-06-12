'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function WelcomePage() {
  const [hovered, setHovered] = useState<'none' | 'nutrition' | 'fitness'>('none');

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      
      {/* Nutrition Side */}
      <Link href="/nutrition" style={{ 
        flex: hovered === 'nutrition' ? 6 : hovered === 'fitness' ? 4 : 5, 
        transition: 'flex 0.5s ease-in-out',
        position: 'relative',
        textDecoration: 'none',
        overflow: 'hidden',
        display: 'block'
      }}
      onMouseEnter={() => setHovered('nutrition')}
      onMouseLeave={() => setHovered('none')}
      >
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'transform 0.5s ease-in-out',
          transform: hovered === 'nutrition' ? 'scale(1.05)' : 'scale(1)'
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 40%)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          paddingBottom: '60px'
        }}>
          <h1 style={{ 
            fontSize: '4rem', fontWeight: 900, color: '#333', 
            letterSpacing: '2px', textTransform: 'uppercase',
            textShadow: '2px 2px 10px rgba(255,255,255,0.8)'
          }}>
            Nutrition
          </h1>
        </div>
      </Link>

      {/* Fitness Side */}
      <Link href="/fitness" style={{ 
        flex: hovered === 'fitness' ? 6 : hovered === 'nutrition' ? 4 : 5, 
        transition: 'flex 0.5s ease-in-out',
        position: 'relative',
        textDecoration: 'none',
        overflow: 'hidden',
        display: 'block',
        borderLeft: '4px solid #000'
      }}
      onMouseEnter={() => setHovered('fitness')}
      onMouseLeave={() => setHovered('none')}
      >
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'transform 0.5s ease-in-out',
          transform: hovered === 'fitness' ? 'scale(1.05)' : 'scale(1)'
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 40%)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          paddingBottom: '60px'
        }}>
          <h1 style={{ 
            fontSize: '4rem', fontWeight: 900, color: '#f5f5f5', 
            letterSpacing: '2px', textTransform: 'uppercase',
            textShadow: '2px 2px 10px rgba(0,0,0,0.8)'
          }}>
            Fitness
          </h1>
        </div>
      </Link>
      
    </div>
  );
}
