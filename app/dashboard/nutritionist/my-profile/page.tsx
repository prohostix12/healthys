'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast, Toaster } from 'react-hot-toast';
import {
  PlusCircle, Edit2, Trash2, CheckCircle, Clock, XCircle, Search,
} from 'lucide-react';

interface NProfile {
  _id: string;
  name: string;
  nutritionCategory: string;
  specialization: string;
  experience: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  profilePhoto?: string;
  adminRemarks?: string;
  createdAt: string;
}

const STATUS_FILTERS = ['All', 'Pending', 'Approved', 'Rejected'];

export default function MyNutritionistProfilesPage() {
  const [profiles, setProfiles] = useState<NProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/nutritionist-profile?mine=true');
      const data = await res.json();
      if (res.ok) setProfiles(data.profiles ?? []);
      else toast.error(data.error || 'Failed to load profiles');
    } catch {
      toast.error('Network error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProfiles(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this profile submission?')) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/nutritionist-profile/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        toast.success('Profile deleted');
        setProfiles(prev => prev.filter(p => p._id !== id));
      } else toast.error(data.error || 'Delete failed');
    } catch {
      toast.error('Network error');
    } finally {
      setDeleting(null);
    }
  };

  const filtered = profiles.filter(p => {
    const matchFilter = filter === 'All' || p.status === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
      || p.nutritionCategory.toLowerCase().includes(search.toLowerCase())
      || p.specialization.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const statusBadge = (status: string) => {
    const map: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
      Pending:  { bg: 'rgba(245,158,11,0.12)',  color: '#D97706', icon: <Clock size={11} /> },
      Approved: { bg: 'rgba(16,185,129,0.12)',  color: '#059669', icon: <CheckCircle size={11} /> },
      Rejected: { bg: 'rgba(239,68,68,0.12)',   color: '#DC2626', icon: <XCircle size={11} /> },
    };
    const s = map[status];
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 12px', borderRadius: 50, fontSize: 12, fontWeight: 600, background: s.bg, color: s.color }}>
        {s.icon} {status}
      </span>
    );
  };

  return (
    <div>
      <Toaster position="top-center" />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E1B4B', margin: 0 }}>My Nutritionist Profiles</h1>
          <p style={{ color: '#6B7280', fontSize: 13 }}>{profiles.length} profile(s) submitted</p>
        </div>
        <Link href="/dashboard/nutritionist/my-profile/add">
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, padding: '11px 20px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <PlusCircle size={16} /> Add Profile
            </span>
          </button>
        </Link>
      </div>

      {/* Filters */}
      <div className="white-card" style={{ padding: '16px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input
            style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: 10, border: '2px solid rgba(124,58,237,0.12)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
            placeholder="Search profiles…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {STATUS_FILTERS.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: '8px 16px', borderRadius: 20, border: `2px solid ${filter === s ? '#7C3AED' : 'rgba(124,58,237,0.15)'}`, background: filter === s ? 'rgba(124,58,237,0.1)' : '#fff', color: filter === s ? '#7C3AED' : '#6B7280', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {loading && <div style={{ textAlign: 'center', padding: 40, color: '#94A3B8' }}>Loading...</div>}

      {!loading && filtered.length === 0 && (
        <div className="white-card" style={{ padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🥗</div>
          <p style={{ color: '#6B7280', fontWeight: 600 }}>No profiles found</p>
          <Link href="/dashboard/nutritionist/my-profile/add" style={{ display: 'inline-block', marginTop: 16 }}>
            <button className="btn-primary" style={{ fontSize: 14 }}>
              <span>+ Add First Profile</span>
            </button>
          </Link>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map(p => (
          <div key={p._id} className="white-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
            {/* Avatar */}
            <div style={{ width: 56, height: 56, borderRadius: '50%', flexShrink: 0, overflow: 'hidden', border: '2px solid rgba(124,58,237,0.2)', background: 'rgba(124,58,237,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {p.profilePhoto
                ? <img src={p.profilePhoto} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontSize: 22 }}>🥗</span>
              }
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', margin: 0 }}>{p.name}</h3>
                {statusBadge(p.status)}
              </div>
              <p style={{ color: '#6B7280', fontSize: 13, margin: 0 }}>
                {p.nutritionCategory} &nbsp;•&nbsp; {p.specialization} &nbsp;•&nbsp; {p.experience}
              </p>
              {p.adminRemarks && p.status === 'Rejected' && (
                <p style={{ color: '#EF4444', fontSize: 12, marginTop: 6, background: 'rgba(239,68,68,0.06)', padding: '6px 10px', borderRadius: 8, display: 'inline-block' }}>
                  ⚠️ Admin note: {p.adminRemarks}
                </p>
              )}
              {p.status === 'Approved' && (
                <p style={{ color: '#059669', fontSize: 12, marginTop: 6, background: 'rgba(16,185,129,0.06)', padding: '6px 10px', borderRadius: 8, display: 'inline-block' }}>
                  ✅ Your profile is live on the website
                </p>
              )}
              <p style={{ color: '#94A3B8', fontSize: 12, marginTop: 4 }}>
                Submitted: {new Date(p.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </p>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              <Link href={`/dashboard/nutritionist/my-profile/${p._id}/edit`}>
                <button style={{ padding: '8px 14px', borderRadius: 10, border: '2px solid rgba(124,58,237,0.2)', background: 'rgba(124,58,237,0.06)', color: '#7C3AED', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
                  <Edit2 size={14} /> Edit
                </button>
              </Link>
              <button
                disabled={deleting === p._id}
                onClick={() => handleDelete(p._id)}
                style={{ padding: '8px 14px', borderRadius: 10, border: '2px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.06)', color: '#DC2626', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13, opacity: deleting === p._id ? 0.6 : 1 }}>
                <Trash2 size={14} /> {deleting === p._id ? '…' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
