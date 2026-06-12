'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { Leaf, Mail, Lock, Eye, EyeOff, Phone, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [tab,         setTab]         = useState<'otp' | 'email'>('otp');
  const [showPass,    setShowPass]    = useState(false);
  const [otpSent,     setOtpSent]     = useState(false);
  const [phone,       setPhone]       = useState('');
  const [otp,         setOtp]         = useState('');
  const [email,       setEmail]       = useState('');
  const [password,    setPassword]    = useState('');
  const [loading,     setLoading]     = useState(false);

  // Role-based redirect
  const getRedirectPath = (role: string) => {
    if (role === 'fitness') return '/dashboard/fitness';
    if (role === 'admin')   return '/dashboard/admin';
    return `/dashboard/${role}`;
  };

  const handleOtpSend = async () => {
    if (!phone) {
      toast.error('Please enter your mobile number');
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      setOtpSent(true);
      toast.success('Mock OTP sent successfully! Try 123456');
    } catch (err: any) {
      toast.error('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async () => {
    if (!otp) {
      toast.error('Please enter the OTP');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }
      toast.success(`Welcome back, ${data.user.name}! 👋`, { duration: 1500 });
      router.push(getRedirectPath(data.user.role));
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async () => {
    if (!email || !password) {
      toast.error('Email and password are required');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }
      toast.success(`Welcome back, ${data.user.name}! 👋`, { duration: 1500 });
      router.push(getRedirectPath(data.user.role));
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const socialProviders = [
    { label: 'Google',    icon: '🔵', color: '#4285F4' },
    { label: 'Facebook',  icon: '📘', color: '#1877F2' },
    { label: 'Instagram', icon: '📸', color: '#E1306C' },
    { label: 'Apple',     icon: '🍎', color: '#999' },
    { label: 'E-mail',    icon: '✉️', color: '#7C3AED' },
  ];

  return (
    <div className="auth-gradient" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 460 }}>

        {/* Polaroid image card */}
        <div style={{
          background: '#FDF6EC', padding: '14px 14px 40px',
          borderRadius: 8, boxShadow: '0 8px 40px rgba(0,0,0,0.3)',
          transform: 'rotate(-2deg)', marginBottom: 28, width: 220, margin: '0 auto 28px',
        }}>
          <div style={{
            width: '100%', height: 180, borderRadius: 4,
            background: 'linear-gradient(135deg, #F59E0B20, #EC489920)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
          }}>
            <div style={{ fontSize: 60 }}>🍓🍊🫐</div>
          </div>
        </div>

        {/* Auth Card */}
        <div className="glass" style={{ padding: '36px 32px', borderRadius: 24, textAlign: 'center' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 6 }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 50, padding: '6px 24px' }}>
              <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#1A1035' }}>HEALTHIYS</span>
            </div>
          </div>
          <p style={{ color: '#475569', fontSize: 13, marginBottom: 28 }}>Healthy lifestyle in a single platform</p>

          {/* Tab Switch */}
          <div style={{ display: 'flex', background: 'rgba(0,0,0,0.08)', borderRadius: 12, padding: 4, marginBottom: 24 }}>
            {(['otp', 'email'] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                style={{
                  flex: 1, padding: '9px', borderRadius: 9, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13,
                  background: tab === t ? 'white' : 'transparent',
                  color: tab === t ? '#7C3AED' : '#64748B',
                  transition: 'all 0.2s',
                  boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                }}
              >{t === 'otp' ? 'Mobile OTP' : 'Email'}</button>
            ))}
          </div>

          {/* OTP Tab */}
          {tab === 'otp' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ position: 'relative' }}>
                <input
                  type="tel" placeholder="Enter your mobile number"
                  value={phone} onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: '100%', padding: '14px 44px 14px 16px',
                    background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: 50, fontSize: 14, color: '#1A1035', outline: 'none',
                    fontFamily: 'inherit',
                  }}
                />
                <Phone size={16} color="#64748B" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)' }} />
              </div>

              {!otpSent ? (
                <button onClick={handleOtpSend} disabled={loading}
                  style={{
                    padding: '13px', borderRadius: 50, border: 'none', cursor: 'pointer',
                    background: 'rgba(255,255,255,0.2)', color: '#1A1035', fontWeight: 700, fontSize: 15,
                    fontFamily: 'inherit', opacity: loading ? 0.6 : 1
                  }}
                >{loading ? 'Sending OTP...' : 'Get OTP'}</button>
              ) : (
                <>
                  <input
                    type="text" placeholder="Enter 6-digit OTP" maxLength={6}
                    value={otp} onChange={(e) => setOtp(e.target.value)}
                    style={{
                      width: '100%', padding: '14px 16px',
                      background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(124,58,237,0.5)',
                      borderRadius: 50, fontSize: 14, color: '#1A1035', outline: 'none',
                      fontFamily: 'inherit', letterSpacing: 6, textAlign: 'center',
                    }}
                  />
                  <button onClick={handleOtpVerify} disabled={loading} style={{
                    width: '100%', padding: '13px', borderRadius: 50, border: 'none', cursor: 'pointer',
                    background: 'rgba(255,255,255,0.2)', color: '#1A1035', fontWeight: 700, fontSize: 15,
                    fontFamily: 'inherit', opacity: loading ? 0.6 : 1
                  }}>{loading ? 'Verifying...' : 'Verify & Login'}</button>
                </>
              )}
            </div>
          )}

          {/* Email Tab */}
          {tab === 'email' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ position: 'relative' }}>
                <input type="email" placeholder="Email address"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%', padding: '14px 44px 14px 16px',
                    background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: 12, fontSize: 14, color: '#1A1035', outline: 'none', fontFamily: 'inherit',
                  }}
                />
                <Mail size={16} color="#64748B" style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)' }} />
              </div>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} placeholder="Password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%', padding: '14px 44px 14px 16px',
                    background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: 12, fontSize: 14, color: '#1A1035', outline: 'none', fontFamily: 'inherit',
                  }}
                />
                <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  {showPass ? <EyeOff size={16} color="#64748B" /> : <Eye size={16} color="#64748B" />}
                </button>
              </div>
              <div style={{ textAlign: 'right' }}>
                <Link href="/auth/forgot-password" style={{ color: '#7C3AED', fontSize: 13, fontWeight: 600 }}>Forgot Password?</Link>
              </div>
              <button onClick={handleEmailLogin} disabled={loading} style={{
                width: '100%', padding: '13px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: 'white', fontWeight: 700, fontSize: 15, fontFamily: 'inherit',
                opacity: loading ? 0.8 : 1
              }}>{loading ? 'Signing In...' : 'Sign In'} <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /></button>
              <p style={{ color: '#64748B', fontSize: 11, marginTop: 4 }}>Admin demo: admin@healthy.com / Admin@12345</p>
            </div>
          )}

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.2)' }} />
            <span style={{ color: '#94A3B8', fontSize: 13 }}>or connect with</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.2)' }} />
          </div>

          {/* Social Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {socialProviders.map((p) => (
              <button key={p.label}
                style={{
                  padding: '12px 20px', borderRadius: 50, border: 'none', cursor: 'pointer',
                  background: 'rgba(255,255,255,0.15)', color: '#1A1035',
                  fontWeight: 600, fontSize: 14, fontFamily: 'inherit',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.25)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
              >
                <span>Continue with {p.label}</span>
                <span style={{ fontSize: 18 }}>{p.icon}</span>
              </button>
            ))}
          </div>

          <p style={{ marginTop: 24, color: '#64748B', fontSize: 13 }}>
            Already have an account?{' '}
            <Link href="/auth/register" style={{ color: '#1A1035', fontWeight: 700 }}>Sign up</Link>
          </p>
          <p style={{ marginTop: 8, color: '#94A3B8', fontSize: 11 }}>Agree and continue — all privacy and policy</p>
        </div>
      </div>
    </div>
  );
}
