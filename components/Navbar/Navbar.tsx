'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Leaf, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Services', href: '#',
    children: [
      { label: 'Nutrition Services', href: '/nutrition' },
      { label: 'Fitness Services',  href: '/fitness' },
    ],
  },
  { label: 'Membership', href: '/membership' },
  { label: 'Trainers',   href: '/trainers' },
  { label: 'Shop',       href: '/shop' },
  { label: 'About',      href: '/about' },
  { label: 'Contact',    href: '/contact' },
];

export default function Navbar() {
  const [scrolled,        setScrolled]        = useState(false);
  const [mobileOpen,      setMobileOpen]      = useState(false);
  const [dropdown,        setDropdown]        = useState('');
  // tracks which accordion item is open inside the mobile menu
  const [mobileExpanded, setMobileExpanded]  = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded('');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
          }}>
            <Leaf size={20} color="white" />
          </div>
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 1 }} className="gradient-text">
            HEALTHIYS
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="desktop-nav">
          {navLinks.map((link) => (
            <div key={link.label} style={{ position: 'relative' }}
              onMouseEnter={() => link.children && setDropdown(link.label)}
              onMouseLeave={() => setDropdown('')}
            >
              <Link href={link.href}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  color: '#374151', textDecoration: 'none',
                  padding: '8px 14px', borderRadius: 8, fontSize: 14,
                  fontWeight: 600, transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#7C3AED';
                  e.currentTarget.style.background = 'rgba(124,58,237,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#374151';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {link.label}
                {link.children && <ChevronDown size={14} />}
              </Link>

              {/* Desktop Dropdown */}
              {link.children && dropdown === link.label && (
                <div style={{
                  position: 'absolute', top: '110%', left: 0,
                  minWidth: 210, padding: '8px 0', zIndex: 200,
                  background: 'rgba(255,255,255,0.97)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(124,58,237,0.15)',
                  borderRadius: 14,
                  boxShadow: '0 8px 32px rgba(124,58,237,0.15)',
                  animation: 'slide-up 0.2s ease',
                }}>
                  {link.children.map((child) => (
                    <Link key={child.label} href={child.href}
                      style={{
                        display: 'block', padding: '11px 20px',
                        color: '#374151', textDecoration: 'none',
                        fontSize: 14, fontWeight: 500, transition: 'all 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#7C3AED';
                        e.currentTarget.style.background = 'rgba(124,58,237,0.07)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#374151';
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Auth Buttons (desktop) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="auth-buttons">
          <Link href="/auth/login">
            <button className="btn-outline" style={{ padding: '9px 22px', fontSize: 14 }}>Sign In</button>
          </Link>
          <Link href="/auth/register">
            <button className="btn-primary" style={{ padding: '9px 22px', fontSize: 14 }}>
              <span>Get Started</span>
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: 'none', border: 'none', color: '#374151', cursor: 'pointer', display: 'none' }}
          className="mobile-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div style={{
          margin: '8px 16px',
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(124,58,237,0.15)',
          borderRadius: 16,
          padding: '8px 0 16px',
          boxShadow: '0 8px 32px rgba(124,58,237,0.15)',
          animation: 'slide-up 0.2s ease',
        }}>
          {navLinks.map((link) => {
            const isExpanded = mobileExpanded === link.label;

            if (link.children) {
              // ── Accordion item (Services) ──
              return (
                <div key={link.label}>
                  {/* Accordion header — tap to expand/collapse */}
                  <button
                    onClick={() => setMobileExpanded(isExpanded ? '' : link.label)}
                    style={{
                      width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '12px 24px',
                      color: isExpanded ? '#7C3AED' : '#374151',
                      fontWeight: 700, fontSize: 15, fontFamily: 'inherit',
                      transition: 'color 0.2s',
                    }}
                    aria-expanded={isExpanded}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={18}
                      color={isExpanded ? '#7C3AED' : '#9CA3AF'}
                      style={{
                        transition: 'transform 0.25s ease',
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </button>

                  {/* Accordion body — child links */}
                  {isExpanded && (
                    <div style={{
                      borderTop: '1px solid rgba(124,58,237,0.08)',
                      borderBottom: '1px solid rgba(124,58,237,0.08)',
                      background: 'rgba(124,58,237,0.03)',
                      marginBottom: 4,
                      animation: 'slide-up 0.15s ease',
                    }}>
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={closeMobile}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 10,
                            padding: '11px 32px',
                            color: '#7C3AED', textDecoration: 'none',
                            fontWeight: 600, fontSize: 14,
                            transition: 'background 0.15s',
                          }}
                        >
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7C3AED', flexShrink: 0 }} />
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // ── Regular link ──
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMobile}
                style={{
                  display: 'block', padding: '12px 24px',
                  color: '#374151', textDecoration: 'none',
                  fontWeight: 600, fontSize: 15,
                  transition: 'color 0.15s',
                }}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Auth buttons */}
          <div style={{ padding: '12px 24px', display: 'flex', gap: 12, marginTop: 4 }}>
            <Link href="/auth/login" style={{ flex: 1 }}>
              <button className="btn-outline" style={{ width: '100%', fontSize: 14 }}>Sign In</button>
            </Link>
            <Link href="/auth/register" style={{ flex: 1 }}>
              <button className="btn-primary" style={{ width: '100%', fontSize: 14 }}><span>Register</span></button>
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav, .auth-buttons { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
