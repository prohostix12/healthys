'use client';
import Link from 'next/link';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

const InstagramIcon = ({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const FacebookIcon = ({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const TwitterIcon = ({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);
const YoutubeIcon = ({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #f8f4ff 0%, #fdf0f7 100%)',
      borderTop: '1px solid rgba(124,58,237,0.15)',
      paddingTop: 64,
      paddingBottom: 32,
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(124,58,237,0.3)',
              }}>
                <Leaf size={18} color="white" />
              </div>
              <span style={{ fontSize: 20, fontWeight: 800 }} className="gradient-text">HEALTHIYS</span>
            </div>
            <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.8, marginBottom: 24, maxWidth: 300 }}>
              A social networking site for sustaining health. Providing personalised nutritional consulting services with the highest level of professionalism.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[InstagramIcon, FacebookIcon, TwitterIcon, YoutubeIcon].map((Icon, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: '50%', cursor: 'pointer',
                  background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = 'rgba(124,58,237,0.2)';
                    (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = 'rgba(124,58,237,0.08)';
                    (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={16} color="#7C3AED" />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 20, fontSize: 15, color: '#1E1B4B' }}>Quick Links</h4>
            {['Home', 'About Us', 'Nutrition', 'Fitness', 'Membership', 'Shop', 'Blogs'].map((l) => (
              <div key={l} style={{ marginBottom: 10 }}>
                <Link href={`/${l.toLowerCase().replace(' ', '-')}`}
                  style={{ color: '#6B7280', textDecoration: 'none', fontSize: 14, transition: 'color 0.2s', fontWeight: 500 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#7C3AED')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
                >{l}</Link>
              </div>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 20, fontSize: 15, color: '#1E1B4B' }}>Services</h4>
            {['Weight Loss', 'Weight Gain', 'Pregnancy Nutrition', 'Vegan Nutrition', 'PCOD/PCOS Care', 'Bodybuilding', 'Personal Training'].map((l) => (
              <div key={l} style={{ marginBottom: 10 }}>
                <span style={{ color: '#6B7280', fontSize: 14, fontWeight: 500 }}>{l}</span>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 20, fontSize: 15, color: '#1E1B4B' }}>Contact</h4>
            {[
              { icon: Mail,   text: 'hello@healthiys.com' },
              { icon: Phone,  text: '+91 98765 43210' },
              { icon: MapPin, text: 'Mumbai, India' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <Icon size={15} color="#7C3AED" />
                <span style={{ color: '#6B7280', fontSize: 14, fontWeight: 500 }}>{text}</span>
              </div>
            ))}
            <div style={{ marginTop: 20, padding: '14px 18px', background: 'rgba(124,58,237,0.06)', borderRadius: 12, border: '1px solid rgba(124,58,237,0.15)' }}>
              <p style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 8, fontWeight: 600 }}>Subscribe to newsletter</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  placeholder="Your email"
                  style={{
                    flex: 1, padding: '8px 12px', fontSize: 12, borderRadius: 8,
                    border: '1px solid rgba(124,58,237,0.2)', background: '#fff',
                    outline: 'none', fontFamily: 'inherit', color: '#374151',
                  }}
                />
                <button className="btn-primary" style={{ padding: '8px 14px', fontSize: 12, whiteSpace: 'nowrap', borderRadius: 8 }}><span>Go</span></button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(124,58,237,0.12)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#9CA3AF', fontSize: 13 }}>© 2024 HEALTHIYS. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((t) => (
              <Link key={t} href="#" style={{ color: '#9CA3AF', fontSize: 13, textDecoration: 'none' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#7C3AED')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#9CA3AF')}
              >{t}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
