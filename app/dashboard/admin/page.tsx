'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users, IndianRupee, CreditCard, ShoppingBag, Calendar,
  UserCheck, Package, ArrowUpRight, Dumbbell, LogOut, Globe,
  Loader2,
} from 'lucide-react';

/* ── Types ──────────────────────────────────────────────── */
interface RecentUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}
interface TopProduct {
  _id: string;
  name: string;
  price: number;
  stock: number;
}

const roleColors: Record<string, string> = {
  user: '#7C3AED', nutritionist: '#10B981',
  trainer: '#F59E0B', admin: '#EF4444', fitness: '#06B6D4',
};

/* ── timeAgo helper ─────────────────────────────────────── */
function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)   return 'Just now';
  if (m < 60)  return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24)  return `${h} hr${h > 1 ? 's' : ''} ago`;
  const d = Math.floor(h / 24);
  return `${d} day${d > 1 ? 's' : ''} ago`;
}

/* ── Component ──────────────────────────────────────────── */
export default function AdminDashboard() {
  const router = useRouter();

  /* stat counts */
  const [userCount,        setUserCount]        = useState<number | null>(null);
  const [orderCount,       setOrderCount]       = useState<number | null>(null);
  const [appointmentCount, setAppointmentCount] = useState<number | null>(null);
  const [membershipCount,  setMembershipCount]  = useState<number | null>(null);
  const [centreCount,      setCentreCount]      = useState<number | null>(null);
  const [productCount,     setProductCount]     = useState<number | null>(null);

  /* lists */
  const [recentUsers,  setRecentUsers]  = useState<RecentUser[]>([]);
  const [topProducts,  setTopProducts]  = useState<TopProduct[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingProds, setLoadingProds] = useState(true);

  useEffect(() => {
    // Total users
    fetch('/api/users')
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setUserCount(d.users.length);
          setRecentUsers(d.users.slice(0, 5));
        }
      })
      .catch(() => setUserCount(0))
      .finally(() => setLoadingUsers(false));

    // Orders
    fetch('/api/orders')
      .then(r => r.json())
      .then(d => setOrderCount(d.success ? d.orders.length : 0))
      .catch(() => setOrderCount(0));

    // Appointments
    fetch('/api/appointments')
      .then(r => r.json())
      .then(d => setAppointmentCount(d.success ? d.appointments.length : 0))
      .catch(() => setAppointmentCount(0));

    // Memberships (active plans)
    fetch('/api/memberships?all=true')
      .then(r => r.json())
      .then(d => setMembershipCount(d.success ? d.memberships.length : 0))
      .catch(() => setMembershipCount(0));

    // Fitness centres (approved)
    fetch('/api/fitness-centre?status=Approved')
      .then(r => r.json())
      .then(d => setCentreCount(d.success ? (d.centres?.length ?? 0) : 0))
      .catch(() => setCentreCount(0));

    // Products
    fetch('/api/products?all=true')
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setProductCount(d.products.length);
          setTopProducts(d.products.slice(0, 4));
        }
      })
      .catch(() => setProductCount(0))
      .finally(() => setLoadingProds(false));
  }, []);

  const handleSignOut = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) { router.push('/auth/login'); router.refresh(); }
    } catch (err) { console.error('Logout error:', err); }
  };

  const fmt = (v: number | null) => v === null ? <Loader2 size={16} style={{ animation: 'spin-slow 0.8s linear infinite' }} /> : v.toLocaleString('en-IN');

  const stats = [
    { icon: Users,       color: '#7C3AED', label: 'Total Users',      value: fmt(userCount) },
    { icon: ShoppingBag, color: '#F59E0B', label: 'Total Orders',     value: fmt(orderCount) },
    { icon: CreditCard,  color: '#EC4899', label: 'Membership Plans', value: fmt(membershipCount) },
    { icon: Calendar,    color: '#06B6D4', label: 'Appointments',     value: fmt(appointmentCount) },
    { icon: Dumbbell,    color: '#10B981', label: 'Fitness Centres',  value: fmt(centreCount) },
    { icon: Package,     color: '#8B5CF6', label: 'Products',         value: fmt(productCount) },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Admin Dashboard 🛡️</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Platform overview — live data</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 18px', borderRadius: 50, border: '2px solid rgba(124,58,237,0.25)', background: 'rgba(124,58,237,0.06)', color: '#7C3AED', fontSize: 13, fontWeight: 700, textDecoration: 'none', transition: 'all 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(124,58,237,0.14)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(124,58,237,0.06)')}
          >
            <Globe size={15} /> Back to Website
          </Link>
          <button onClick={handleSignOut}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 18px', borderRadius: 50, border: '2px solid rgba(239,68,68,0.25)', background: 'rgba(239,68,68,0.06)', color: '#EF4444', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.14)')}
            onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.06)')}
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginBottom: 28 }}>
        {stats.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="stat-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} color={s.color} />
                </div>
                <div className="badge badge-green" style={{ fontSize: 11, padding: '3px 10px' }}>
                  <ArrowUpRight size={11} /> Live
                </div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center' }}>{s.value}</div>
              <div style={{ fontSize: 13, color: '#94A3B8', marginTop: 4 }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Bottom panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Recent Registrations */}
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Recent Registrations</h3>
            <div className="badge badge-purple" style={{ fontSize: 11 }}><UserCheck size={11} /> Live</div>
          </div>

          {loadingUsers && (
            <div style={{ textAlign: 'center', padding: '24px 0', color: '#94A3B8' }}>
              <Loader2 size={20} style={{ animation: 'spin-slow 0.8s linear infinite', margin: '0 auto 8px' }} />
              <p style={{ fontSize: 13 }}>Loading users…</p>
            </div>
          )}

          {!loadingUsers && recentUsers.length === 0 && (
            <div style={{ textAlign: 'center', padding: '24px 0', color: '#64748B', fontSize: 13 }}>
              No registered users yet.
            </div>
          )}

          {!loadingUsers && recentUsers.map(u => (
            <div key={u._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${roleColors[u.role] || '#7C3AED'}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: roleColors[u.role] || '#7C3AED', flexShrink: 0 }}>
                  {u.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>{u.email}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="badge" style={{ fontSize: 10, padding: '2px 10px', background: `${roleColors[u.role] || '#7C3AED'}20`, color: roleColors[u.role] || '#7C3AED', border: `1px solid ${roleColors[u.role] || '#7C3AED'}40`, marginBottom: 4 }}>{u.role}</div>
                <div style={{ fontSize: 11, color: '#475569' }}>{timeAgo(u.createdAt)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Products Overview */}
        <div className="glass" style={{ padding: 24, borderRadius: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Products Overview</h3>
            <Package size={18} color="#94A3B8" />
          </div>

          {loadingProds && (
            <div style={{ textAlign: 'center', padding: '24px 0', color: '#94A3B8' }}>
              <Loader2 size={20} style={{ animation: 'spin-slow 0.8s linear infinite', margin: '0 auto 8px' }} />
              <p style={{ fontSize: 13 }}>Loading products…</p>
            </div>
          )}

          {!loadingProds && topProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '24px 0', color: '#64748B', fontSize: 13 }}>
              No products added yet.{' '}
              <Link href="/dashboard/admin/products" style={{ color: '#A78BFA', textDecoration: 'none', fontWeight: 600 }}>Add one →</Link>
            </div>
          )}

          {!loadingProds && topProducts.map((p, i) => (
            <div key={p._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#A78BFA' }}>
                  #{i + 1}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>{p.stock} in stock</div>
                </div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#10B981' }}>₹{p.price.toLocaleString('en-IN')}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
