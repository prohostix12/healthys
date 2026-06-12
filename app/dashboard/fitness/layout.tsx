'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, PlusCircle, ClipboardList, LogOut, Leaf } from 'lucide-react';

const links = [
  { href: '/dashboard/fitness',                icon: LayoutDashboard, label: 'Services Dashboard' },
  { href: '/dashboard/fitness/centres/add',    icon: PlusCircle,      label: 'Add Centre' },
  { href: '/dashboard/fitness/centres',        icon: ClipboardList,   label: 'Manage Centres' },
];

export default function FitnessLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();

  const handleSignOut = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        router.push('/auth/login');
        router.refresh();
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <aside className="sidebar">
        <div style={{ padding: '0 24px 24px', borderBottom: '1px solid rgba(124,58,237,0.2)', marginBottom: 16 }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#06B6D4,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Leaf size={16} color="white" />
            </div>
            <span style={{ fontSize: 16, fontWeight: 800 }} className="gradient-text">HEALTHIYS</span>
          </Link>
        </div>
        <div style={{ padding: '0 12px', flex: 1 }}>
          <p style={{ fontSize: 11, color: '#475569', fontWeight: 600, letterSpacing: 1, padding: '8px 12px', marginBottom: 4 }}>SERVICES PANEL</p>
          {links.map(({ href, icon: Icon, label }) => {
            const isActive = path === href || (href !== '/dashboard/fitness' && path.startsWith(href));
            return (
              <Link key={href} href={href} className={`sidebar-link ${isActive ? 'active' : ''}`}>
                <Icon size={18} /> {label}
              </Link>
            );
          })}
        </div>
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(124,58,237,0.2)', marginTop: 16 }}>
          <a href="/auth/login" onClick={handleSignOut} className="sidebar-link" style={{ color: '#EF4444', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LogOut size={18} /> Sign Out
          </a>
        </div>
      </aside>
      <main className="dash-content">{children}</main>
    </div>
  );
}
