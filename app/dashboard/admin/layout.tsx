'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Users, CreditCard, Package, Calendar, FileText, BarChart2, Settings, LogOut, Leaf, Dumbbell, Bell } from 'lucide-react';

const links = [
  { href: '/dashboard/admin',                icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/admin/users',          icon: Users,           label: 'User Management' },
  { href: '/dashboard/admin/nutritionists',       icon: Users,           label: 'Nutritionists' },
  { href: '/dashboard/admin/fitness-centres',     icon: Dumbbell,        label: 'Fitness Centres' },
  { href: '/dashboard/admin/memberships',    icon: CreditCard,      label: 'Memberships' },
  { href: '/dashboard/admin/products',       icon: Package,         label: 'Products' },
  { href: '/dashboard/admin/appointments',   icon: Calendar,        label: 'Appointments' },
  { href: '/dashboard/admin/content',        icon: FileText,        label: 'Content' },
  { href: '/dashboard/admin/reports',        icon: BarChart2,       label: 'Reports' },
  { href: '/dashboard/admin/settings',       icon: Settings,        label: 'Settings' },
  { href: '/dashboard/admin/services',       icon: Package,         label: 'Service Approvals' },
  { href: '/dashboard/admin/notifications',  icon: Bell,            label: 'Notifications' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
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
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#EF4444,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Leaf size={16} color="white" />
            </div>
            <span style={{ fontSize: 16, fontWeight: 800 }} className="gradient-text">HEALTHIYS</span>
          </Link>
        </div>
        <div style={{ padding: '0 12px' }}>
          <p style={{ fontSize: 11, color: '#475569', fontWeight: 600, letterSpacing: 1, padding: '8px 12px', marginBottom: 4 }}>ADMIN PANEL</p>
          {links.map(({ href, icon: Icon, label }) => (
            <Link key={href} href={href} className={`sidebar-link ${path === href ? 'active' : ''}`}>
              <Icon size={18} /> {label}
            </Link>
          ))}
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
