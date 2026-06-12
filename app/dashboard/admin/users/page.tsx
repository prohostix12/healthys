'use client';
import { Search, Shield, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const roleColors: Record<string, string> = { user: '#7C3AED', nutritionist: '#10B981', trainer: '#F59E0B', admin: '#EF4444', fitness: '#06B6D4' };

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/users').then(res => res.json()).then(data => setUsers(data.users || [])).catch(console.error);
  }, []);

  const filtered = users.filter(u => u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase()));

  const removeUser = async (id: string) => {
    if (!confirm('Delete this user?')) return;
    const res = await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) return alert(data.error || 'Failed to delete user');
    fetch('/api/users').then(res => res.json()).then(data => setUsers(data.users || [])).catch(console.error);
  };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>User Management 👤</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Manage all users, roles, and memberships</p>
      </div>

      <div style={{ position: 'relative', marginBottom: 24 }}>
        <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
        <input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: 14, outline: 'none' }} />
      </div>

      <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['User', 'Role', 'Phone', 'Joined', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: `linear-gradient(135deg,${roleColors[u.role] || '#7C3AED'},#EC4899)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{u.name?.[0] || 'U'}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8' }}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 16px' }}><span style={{ fontSize: 12, fontWeight: 600, color: roleColors[u.role] || '#7C3AED' }}>{u.role}</span></td>
                <td style={{ padding: '14px 16px', fontSize: 13 }}>{u.phone || '—'}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: '#94A3B8' }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '14px 16px' }}><span className="badge badge-green" style={{ fontSize: 11 }}>{u.isActive ? 'active' : 'inactive'}</span></td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ background: 'rgba(124,58,237,0.15)', border: 'none', borderRadius: 8, padding: '6px 8px', cursor: 'pointer' }}><Shield size={14} color="#7C3AED" /></button>
                    <button onClick={() => removeUser(u._id)} style={{ background: 'rgba(239,68,68,0.15)', border: 'none', borderRadius: 8, padding: '6px 8px', cursor: 'pointer' }}><Trash2 size={14} color="#EF4444" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
