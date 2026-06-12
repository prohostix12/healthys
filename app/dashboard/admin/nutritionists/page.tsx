'use client';
import { useEffect, useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';
import { CheckCircle, XCircle, Clock, Search, Eye, X } from 'lucide-react';

interface NProfile {
  _id: string;
  name: string;
  email: string;
  phone: string;
  nutritionCategory: string;
  specialization: string;
  qualification: string;
  experience: string;
  bio: string;
  certifications: string[];
  languages: string[];
  profilePhoto?: string;
  availability?: string;
  consultationFee?: number;
  consultationMode?: string;
  location?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  adminRemarks?: string;
  createdAt: string;
}

const STATUS_FILTERS = ['All', 'Pending', 'Approved', 'Rejected'];

export default function AdminNutritionistsPage() {
  const [profiles, setProfiles] = useState<NProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [actionId, setActionId] = useState<string | null>(null);
  const [remarks, setRemarks] = useState('');
  const [viewProfile, setViewProfile] = useState<NProfile | null>(null);

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/nutritionist-profile?all=true');
      const data = await res.json();
      if (res.ok) setProfiles(data.profiles ?? []);
      else toast.error(data.error || 'Failed to load');
    } catch { toast.error('Network error'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProfiles(); }, []);

  const updateStatus = async (id: string, status: 'Approved' | 'Rejected') => {
    try {
      const res = await fetch(`/api/nutritionist-profile/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminRemarks: remarks }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(`Profile ${status}!`);
      setProfiles(prev => prev.map(p => p._id === id ? { ...p, status, adminRemarks: remarks } : p));
      setActionId(null);
      setRemarks('');
    } catch (err: any) { toast.error(err.message); }
  };

  const deleteProfile = async (id: string) => {
    if (!confirm('Delete this profile permanently?')) return;
    try {
      const res = await fetch(`/api/nutritionist-profile/${id}`, { method: 'DELETE' });
      if (res.ok) { toast.success('Deleted'); setProfiles(prev => prev.filter(p => p._id !== id)); }
    } catch { toast.error('Delete failed'); }
  };

  const filtered = profiles.filter(p => {
    const matchFilter = filter === 'All' || p.status === filter;
    const matchSearch = [p.name, p.nutritionCategory, p.specialization, p.email]
      .join(' ').toLowerCase().includes(search.toLowerCase());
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

  const pendingCount = profiles.filter(p => p.status === 'Pending').length;

  return (
    <div>
      <Toaster position="top-center" />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Nutritionist Approvals 🥗</h1>
          <p style={{ color: '#94A3B8', fontSize: 14, margin: 0 }}>
            Review and manage nutritionist profile submissions
            {pendingCount > 0 && (
              <span style={{ marginLeft: 8, background: 'rgba(245,158,11,0.2)', color: '#D97706', padding: '2px 10px', borderRadius: 50, fontWeight: 700, fontSize: 13 }}>
                {pendingCount} pending
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '14px 18px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input
            style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: 10, border: '1px solid rgba(148,163,184,0.24)', background: 'rgba(15,23,42,0.8)', color: 'white', fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
            placeholder="Search by name, category, email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {STATUS_FILTERS.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ padding: '8px 16px', borderRadius: 20, border: `1px solid ${filter === s ? '#7C3AED' : 'rgba(148,163,184,0.24)'}`, background: filter === s ? 'rgba(124,58,237,0.2)' : 'transparent', color: filter === s ? '#D8B4FE' : '#94A3B8', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {loading && <p style={{ color: '#94A3B8', textAlign: 'center', padding: 40 }}>Loading…</p>}

      {!loading && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 48, background: 'rgba(255,255,255,0.03)', borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', color: '#94A3B8' }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🥗</div>
          <p style={{ fontWeight: 600 }}>No profiles found</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map(p => (
          <div key={p._id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: 22, backdropFilter: 'blur(10px)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18, flexWrap: 'wrap' }}>
              {/* Avatar */}
              <div style={{ width: 56, height: 56, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(124,58,237,0.3)', background: 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {p.profilePhoto
                  ? <img src={p.profilePhoto} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span style={{ fontSize: 24 }}>🥗</span>
                }
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{p.name}</h3>
                  {statusBadge(p.status)}
                </div>
                <p style={{ color: '#A78BFA', fontSize: 13, fontWeight: 600, margin: '0 0 4px' }}>{p.nutritionCategory}</p>
                <p style={{ color: '#94A3B8', fontSize: 13, margin: '0 0 4px' }}>
                  {p.specialization} &nbsp;•&nbsp; {p.experience} &nbsp;•&nbsp; {p.qualification}
                </p>
                <p style={{ color: '#64748B', fontSize: 12, margin: 0 }}>{p.email} &nbsp;•&nbsp; {p.phone}</p>
                {p.adminRemarks && (
                  <p style={{ color: '#FBBF24', fontSize: 12, marginTop: 6 }}>💬 Remarks: {p.adminRemarks}</p>
                )}
                <p style={{ color: '#475569', fontSize: 12, marginTop: 4 }}>
                  Submitted: {new Date(p.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </p>
              </div>

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: 8, flexShrink: 0, flexWrap: 'wrap' }}>
                <button onClick={() => setViewProfile(p)}
                  style={{ padding: '8px 14px', borderRadius: 10, border: '1px solid rgba(124,58,237,0.3)', background: 'rgba(124,58,237,0.12)', color: '#D8B4FE', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
                  <Eye size={14} /> View
                </button>
                {p.status !== 'Approved' && (
                  <button onClick={() => updateStatus(p._id, 'Approved')}
                    style={{ padding: '8px 14px', borderRadius: 10, border: '1px solid rgba(16,185,129,0.3)', background: 'rgba(16,185,129,0.12)', color: '#6EE7B7', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
                    <CheckCircle size={14} /> Approve
                  </button>
                )}
                {p.status !== 'Rejected' && (
                  <button onClick={() => setActionId(p._id)}
                    style={{ padding: '8px 14px', borderRadius: 10, border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.12)', color: '#FCA5A5', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
                    <XCircle size={14} /> Reject
                  </button>
                )}
                <button onClick={() => deleteProfile(p._id)}
                  style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.08)', color: '#FCA5A5', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
                  🗑
                </button>
              </div>
            </div>

            {/* Reject remark input */}
            {actionId === p._id && (
              <div style={{ marginTop: 16, padding: 16, background: 'rgba(239,68,68,0.08)', borderRadius: 12, border: '1px solid rgba(239,68,68,0.2)' }}>
                <p style={{ color: '#FCA5A5', fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Reason for rejection (optional):</p>
                <textarea
                  value={remarks}
                  onChange={e => setRemarks(e.target.value)}
                  placeholder="Provide feedback to the nutritionist…"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(15,23,42,0.8)', color: 'white', fontSize: 13, fontFamily: 'inherit', minHeight: 80, resize: 'vertical' }}
                />
                <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                  <button onClick={() => updateStatus(p._id, 'Rejected')}
                    style={{ padding: '9px 18px', borderRadius: 10, border: 'none', background: '#EF4444', color: '#fff', cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>
                    Confirm Reject
                  </button>
                  <button onClick={() => { setActionId(null); setRemarks(''); }}
                    style={{ padding: '9px 18px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: '#94A3B8', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* View Profile Modal */}
      {viewProfile && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={() => setViewProfile(null)}>
          <div style={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20, padding: 32, maxWidth: 600, width: '100%', maxHeight: '85vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>Profile Details</h2>
              <button onClick={() => setViewProfile(null)} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 8, padding: 8, cursor: 'pointer', color: '#fff', display: 'flex' }}><X size={18} /></button>
            </div>

            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              {viewProfile.profilePhoto
                ? <img src={viewProfile.profilePhoto} alt={viewProfile.name} style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid #7C3AED' }} />
                : <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto' }}>🥗</div>
              }
              <h3 style={{ fontSize: 20, fontWeight: 800, margin: '12px 0 4px' }}>{viewProfile.name}</h3>
              <span style={{ fontSize: 12, padding: '4px 14px', borderRadius: 50, background: 'rgba(124,58,237,0.2)', color: '#D8B4FE', fontWeight: 700 }}>{viewProfile.nutritionCategory}</span>
            </div>

            {[
              ['Email', viewProfile.email],
              ['Phone', viewProfile.phone],
              ['Location', viewProfile.location],
              ['Qualification', viewProfile.qualification],
              ['Experience', viewProfile.experience],
              ['Specialization', viewProfile.specialization],
              ['Consultation Mode', viewProfile.consultationMode],
              ['Availability', viewProfile.availability],
              ['Consultation Fee', viewProfile.consultationFee ? `₹${viewProfile.consultationFee}` : '—'],
            ].map(([k, v]) => v && (
              <div key={k} style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: '#94A3B8', minWidth: 140, fontWeight: 600 }}>{k}</span>
                <span style={{ fontSize: 13, color: '#E2E8F0' }}>{v}</span>
              </div>
            ))}

            {viewProfile.bio && (
              <div style={{ marginTop: 16 }}>
                <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 6 }}>Bio</p>
                <p style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.65 }}>{viewProfile.bio}</p>
              </div>
            )}

            {viewProfile.certifications?.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Certifications</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {viewProfile.certifications.map(c => <span key={c} style={{ fontSize: 12, padding: '4px 12px', borderRadius: 50, background: 'rgba(124,58,237,0.2)', color: '#D8B4FE', fontWeight: 600 }}>{c}</span>)}
                </div>
              </div>
            )}

            {viewProfile.languages?.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Languages</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {viewProfile.languages.map(l => <span key={l} style={{ fontSize: 12, padding: '4px 12px', borderRadius: 50, background: 'rgba(16,185,129,0.15)', color: '#6EE7B7', fontWeight: 600 }}>{l}</span>)}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
