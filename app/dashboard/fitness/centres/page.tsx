'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast, Toaster } from 'react-hot-toast';
import {
  PlusCircle, Edit2, Trash2, Eye, CheckCircle, Clock, XCircle,
  Dumbbell, Activity, Music, Star, Search, Filter,
} from 'lucide-react';

interface Centre {
  _id: string;
  centreName: string;
  centreType: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  location: string;
  description: string;
  contactDetails: string;
  createdAt: string;
  adminRemarks?: string;
}

const typeConfig: Record<string, { icon: any; color: string }> = {
  'Gym':               { icon: Dumbbell, color: '#7C3AED' },
  'Yoga Centre':       { icon: Activity, color: '#10B981' },
  'Zumba Centre':      { icon: Music,    color: '#EC4899' },
  'Fitness Studio':    { icon: Star,     color: '#F59E0B' },
  'Personal Training': { icon: Dumbbell, color: '#06B6D4' },
};

const STATUS_FILTER = ['All', 'Pending', 'Approved', 'Rejected'];

export default function MyCentresPage() {
  const [centres, setCentres] = useState<Centre[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchCentres = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/fitness-centre?mine=true');
      const data = await res.json();
      if (res.ok) setCentres(data.centres ?? []);
      else toast.error(data.error || 'Failed to load');
    } catch {
      toast.error('Network error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCentres(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this centre submission?')) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/fitness-centre/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        toast.success('Centre deleted');
        setCentres(prev => prev.filter(c => c._id !== id));
      } else toast.error(data.error || 'Delete failed');
    } catch {
      toast.error('Network error');
    } finally {
      setDeleting(null);
    }
  };

  const filtered = centres.filter(c => {
    const matchFilter = filter === 'All' || c.status === filter;
    const matchSearch = c.centreName.toLowerCase().includes(search.toLowerCase())
      || c.centreType.toLowerCase().includes(search.toLowerCase())
      || c.location.toLowerCase().includes(search.toLowerCase());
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
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E1B4B', margin: 0 }}>My Centres</h1>
          <p style={{ color: '#6B7280', fontSize: 13 }}>{centres.length} centre(s) submitted</p>
        </div>
        <Link href="/dashboard/fitness/centres/add">
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, padding: '11px 20px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <PlusCircle size={16} /> Add Centre
            </span>
          </button>
        </Link>
      </div>

      {/* Filters */}
      <div className="white-card" style={{ padding: '16px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        {/* Search */}
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input
            style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: 10, border: '2px solid rgba(124,58,237,0.12)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
            placeholder="Search centres…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        {/* Status filter */}
        <div style={{ display: 'flex', gap: 8 }}>
          {STATUS_FILTER.map(s => (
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
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <p style={{ color: '#6B7280', fontWeight: 600 }}>No centres found</p>
          <Link href="/dashboard/fitness/centres/add" style={{ display: 'inline-block', marginTop: 16 }}>
            <button className="btn-primary" style={{ fontSize: 14 }}>
              <span>+ Add First Centre</span>
            </button>
          </Link>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map(c => {
          const cfg = typeConfig[c.centreType] || typeConfig['Gym'];
          const Icon = cfg.icon;
          return (
            <div key={c._id} className="white-card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
              {/* Icon */}
              <div style={{ width: 52, height: 52, borderRadius: 14, background: `${cfg.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={22} color={cfg.color} />
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1E1B4B', margin: 0 }}>{c.centreName}</h3>
                  {statusBadge(c.status)}
                </div>
                <p style={{ color: '#6B7280', fontSize: 13, margin: 0 }}>
                  {c.centreType} &nbsp;•&nbsp; 📍 {c.location}
                </p>
                {c.adminRemarks && c.status === 'Rejected' && (
                  <p style={{ color: '#EF4444', fontSize: 12, marginTop: 6, background: 'rgba(239,68,68,0.06)', padding: '6px 10px', borderRadius: 8, display: 'inline-block' }}>
                    ⚠️ Admin note: {c.adminRemarks}
                  </p>
                )}
                <p style={{ color: '#94A3B8', fontSize: 12, marginTop: 4 }}>
                  Submitted: {new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </p>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <Link href={`/dashboard/fitness/centres/${c._id}/edit`}>
                  <button style={{ padding: '8px 14px', borderRadius: 10, border: '2px solid rgba(124,58,237,0.2)', background: 'rgba(124,58,237,0.06)', color: '#7C3AED', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
                    <Edit2 size={14} /> Edit
                  </button>
                </Link>
                <button
                  disabled={deleting === c._id}
                  onClick={() => handleDelete(c._id)}
                  style={{ padding: '8px 14px', borderRadius: 10, border: '2px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.06)', color: '#DC2626', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13, opacity: deleting === c._id ? 0.6 : 1 }}>
                  <Trash2 size={14} /> {deleting === c._id ? '…' : 'Delete'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
