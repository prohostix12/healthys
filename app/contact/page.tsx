'use client';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 18px',
    border: '2px solid #e8e0f5',
    borderRadius: 12,
    fontSize: 15,
    outline: 'none',
    background: '#faf8ff',
    color: '#374151',
    fontFamily: 'inherit',
    transition: 'all 0.25s',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #f0ebf8 50%, #f8ebf3 100%)', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />

      {/* Hero */}
      <div className="contact-hero" style={{ display: 'flex', minHeight: '50vh', paddingTop: 80 }}>
        {/* Left — background image */}
        <div className="contact-hero-image" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover', backgroundPosition: 'center',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent, rgba(253,251,251,1))' }} />
        </div>

        {/* Right — copy */}
        <div className="contact-hero-content" style={{ flex: 1.2, padding: '70px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(124,58,237,0.08) 100%)' }}>
          <div style={{ display: 'inline-flex', marginBottom: 20, background: 'rgba(124,58,237,0.1)', color: '#7C3AED', padding: '8px 16px', borderRadius: 20, fontWeight: 700, fontSize: 14, width: 'fit-content', border: '1px solid rgba(124,58,237,0.2)' }}>
            Contact Us
          </div>
          <h1 style={{ fontFamily: 'cursive', fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#1E1B4B', marginBottom: 16, lineHeight: 1.2 }}>
            Get In <span style={{ background: 'linear-gradient(135deg, #7C3AED, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Touch</span>
          </h1>
          <p style={{ color: '#6B7280', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', maxWidth: 440, lineHeight: 1.8, marginBottom: 28 }}>
            Have a question? Our team is here to help you on your health journey. We typically respond within 24 hours.
          </p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { icon: MessageCircle, label: 'Live Chat', color: '#7C3AED' },
              { icon: Mail,          label: 'Email',     color: '#EC4899' },
              { icon: Phone,         label: 'Call Us',   color: '#10B981' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={14} color={color} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <section style={{ padding: '60px 20px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="contact-content-grid">

          {/* Left Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { icon: Mail,   color: '#7C3AED', label: 'Email Us', value: 'hello@healthiys.com' },
              { icon: Phone,  color: '#EC4899', label: 'Call Us',  value: '+91 98765 43210' },
              { icon: MapPin, color: '#10B981', label: 'Office',   value: 'Mumbai, Maharashtra, India' },
            ].map(({ icon: Icon, color, label, value }) => (
              <div key={label} style={{
                background: '#fff', padding: '20px 24px', borderRadius: 18,
                display: 'flex', alignItems: 'center', gap: 16,
                boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                border: '1px solid rgba(124,58,237,0.08)',
                transition: 'all 0.25s ease', cursor: 'pointer',
              }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateX(6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 10px 30px ${color}18`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateX(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.06)'; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={22} color={color} />
                </div>
                <div>
                  <div style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 600, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#1E1B4B' }}>{value}</div>
                </div>
              </div>
            ))}

            {/* Support Hours */}
            <div style={{ background: '#fff', padding: 24, borderRadius: 18, boxShadow: '0 6px 20px rgba(0,0,0,0.06)', border: '1px solid rgba(124,58,237,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Clock size={18} color="#7C3AED" />
                </div>
                <h3 style={{ fontWeight: 700, color: '#1E1B4B', fontSize: 16 }}>Support Hours</h3>
              </div>
              <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.9, margin: 0 }}>
                Monday – Saturday: 9:00 AM – 8:00 PM<br />
                Sunday: 10:00 AM – 4:00 PM<br />
                <span style={{ color: '#10B981', fontWeight: 700 }}>Elite members: 24/7 support</span>
              </p>
            </div>

            {/* Map Visual */}
            <div style={{ background: '#fff', borderRadius: 18, overflow: 'hidden', height: 170, position: 'relative', boxShadow: '0 6px 20px rgba(0,0,0,0.06)', border: '1px solid rgba(124,58,237,0.08)' }}>
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600" alt="Mumbai" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(124,58,237,0.65), transparent)', display: 'flex', alignItems: 'flex-end', padding: 18 }}>
                <span style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>📍 Mumbai, India</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="contact-form-card" style={{ background: '#fff', padding: 44, borderRadius: 24, boxShadow: '0 12px 50px rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.08)' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <CheckCircle size={40} color="#10B981" />
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 10, color: '#1E1B4B' }}>Message Sent!</h3>
                <p style={{ color: '#6B7280', lineHeight: 1.7 }}>We&apos;ll get back to you within 24 hours.<br />Thank you for reaching out!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ marginBottom: 8 }}>
                  <h3 style={{ fontSize: 24, fontWeight: 700, color: '#1E1B4B', marginBottom: 6 }}>Send a Message</h3>
                  <p style={{ color: '#9CA3AF', fontSize: 14 }}>Fill in the form below and we&apos;ll respond shortly.</p>
                </div>

                {/* Name + Email */}
                <div className="contact-form-row">
                  <input placeholder="Your Name" value={form.name} onChange={(e) => update('name', e.target.value)} style={inputStyle} required
                    onFocus={(e) => { e.currentTarget.style.borderColor = '#7C3AED'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                    onBlur={(e)  => { e.currentTarget.style.borderColor = '#e8e0f5'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                  <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => update('email', e.target.value)} style={inputStyle} required
                    onFocus={(e) => { e.currentTarget.style.borderColor = '#7C3AED'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                    onBlur={(e)  => { e.currentTarget.style.borderColor = '#e8e0f5'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                </div>

                {/* Phone + Subject */}
                <div className="contact-form-row">
                  <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => update('phone', e.target.value)} style={inputStyle}
                    onFocus={(e) => { e.currentTarget.style.borderColor = '#7C3AED'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                    onBlur={(e)  => { e.currentTarget.style.borderColor = '#e8e0f5'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                  <input placeholder="Subject" value={form.subject} onChange={(e) => update('subject', e.target.value)} style={inputStyle} required
                    onFocus={(e) => { e.currentTarget.style.borderColor = '#7C3AED'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                    onBlur={(e)  => { e.currentTarget.style.borderColor = '#e8e0f5'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                </div>

                <textarea placeholder="Your message..." value={form.message} onChange={(e) => update('message', e.target.value)} rows={5}
                  style={{ ...inputStyle, resize: 'vertical' }} required
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#7C3AED'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                  onBlur={(e)  => { e.currentTarget.style.borderColor = '#e8e0f5'; e.currentTarget.style.boxShadow = 'none'; }}
                />

                <button type="submit" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  padding: '16px', background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
                  color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700,
                  cursor: 'pointer', boxShadow: '0 10px 30px rgba(124,58,237,0.3)',
                  transition: 'all 0.2s', fontFamily: 'inherit',
                }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 16px 40px rgba(124,58,237,0.4)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 10px 30px rgba(124,58,237,0.3)'; }}
                >
                  Send Message <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Floating chat button */}
      <div style={{ position: 'fixed', bottom: 30, right: 30, width: 72, height: 72, background: '#fff', borderRadius: '50%', boxShadow: '0 10px 30px rgba(124,58,237,0.2)', border: '2px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, animation: 'bounce 2s infinite', cursor: 'pointer' }}>
        <div style={{ textAlign: 'center', fontSize: 10, fontWeight: 900, color: '#7C3AED' }}>🤖<br />HELLO</div>
      </div>

      <Footer />

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }

        /* ── Content grid: info + form side by side ── */
        .contact-content-grid {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 40px;
        }

        /* ── Form row: two inputs side by side ── */
        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        /* ── Tablet ── */
        @media (max-width: 1024px) {
          .contact-content-grid {
            grid-template-columns: 1fr 1.4fr;
            gap: 28px;
          }
          .contact-hero-content {
            padding: 50px 36px !important;
          }
        }

        /* ── Mobile ── */
        @media (max-width: 768px) {
          .contact-hero {
            flex-direction: column !important;
            min-height: unset !important;
          }
          .contact-hero-image {
            height: 220px;
            flex: unset !important;
          }
          .contact-hero-content {
            flex: unset !important;
            padding: 32px 20px !important;
          }
          .contact-content-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .contact-form-card {
            padding: 28px 20px !important;
          }
          .contact-form-row {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
}
