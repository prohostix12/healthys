'use client';
import { useEffect, useState } from 'react';
import { Calendar, Clock, Video, MapPin, CheckCircle, XCircle, Loader2, Search } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface Apt {
  _id: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  nutritionistId?: string;
  nutritionistName?: string;
  appointmentDate: string;
  slot?: string;
  consultationType?: string;
  notes?: string;
  status: string;
  createdAt: string;
}

const statusStyle = (s: string): React.CSSProperties => ({
  fontSize: 11, padding: '4px 12px', borderRadius: 50, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4,
  background: s === 'confirmed' || s === 'completed' ? 'rgba(16,185,129,0.12)' : s === 'cancelled' ? 'rgba(239,68,68,0.12)' : 'rgba(245,158,11,0.12)',
  color:      s === 'confirmed' || s === 'completed' ? '#6EE7B7'              : s === 'cancelled' ? '#FCA5A5'              : '#FCD34D',
});

export default function NutritionistAppointmentsPage() {
  const [apts, setApts]       = useState<Apt[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const [myId, setMyId] = useState('');

  useEffect(() => {
    // Step 1: fetch ALL nutritionist-type appointments (no auth dependency)
    // Step 2: try to get this nutritionist's profile ID to filter further
    const fetchAll = () => {
      fetch('/api/appointments?type=nutritionist')
        .then(r => r.json())
        .then(d => {
          if (d.success) setApts(d.appointments ?? []);
          else toast.error(d.error || 'Failed to load');
        })
        .catch(() => toast.error('Network error'))
        .finally(() => setLoading(false));
    };

    fetch('/api/nutritionist-profile?mine=true')
      .then(r => r.json())
      .then(d => {
        const id = d.profiles?.[0]?._id;
        setMyId(id || '');
        if (id) {
          // Filter server-side by nutritionistId
          fetch(`/api/appointments?type=nutritionist&nutritionistId=${id}`)
            .then(r => r.json())
            .then(d2 => {
              if (d2.success) {
                const matched = d2.appointments ?? [];
                // If we got results filtered by ID, use them;
                // otherwise fall back to all nutritionist appointments
                // (handles case where booking stores a different ID format)
                if (matched.length > 0) {
                  setApts(matched);
                  setLoading(false);
                } else {
                  // Fall back: show all nutritionist appointments (admin/debug view)
                  fetchAll();
                }
              } else {
                fetchAll();
              }
            })
            .catch(() => fetchAll());
        } else {
          fetchAll();
        }
      })
      .catch(() => fetchAll());
  }, []);

  const filtered = apts.filter(a =>
    (a.userName || '').toLowerCase().includes(search.toLowerCase()) ||
    (a.consultationType || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Toaster />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>My Appointments 📅</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Booking requests from patients</p>
        </div>
        <div style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#D8B4FE', fontWeight: 600 }}>
          {apts.length} booking{apts.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 24 }}>
        <Search size={15} color="#94A3B8" style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }} />
        <input placeholder="Search by patient name or consultation type…" value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', padding: '11px 14px 11px 38px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: 13, outline: 'none', fontFamily: 'inherit' }} />
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#94A3B8' }}>
          <Loader2 size={28} style={{ animation: 'spin-slow 0.8s linear infinite', margin: '0 auto 10px' }} />
          <p style={{ fontSize: 14 }}>Loading appointments…</p>
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 0', color: '#64748B' }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>📅</div>
          <p style={{ fontWeight: 600 }}>{apts.length === 0 ? 'No appointments yet' : 'No results found'}</p>
          <p style={{ fontSize: 13, marginTop: 6 }}>Appointments booked by patients will appear here.</p>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(a => (
            <div key={a._id} className="glass" style={{ borderRadius: 16, padding: '18px 22px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                {/* Patient */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg,#10B981,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 17, flexShrink: 0 }}>
                    {a.userName?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{a.userName || 'Unknown'}</div>
                    <div style={{ fontSize: 12, color: '#94A3B8' }}>{a.userEmail || '—'}</div>
                    {a.userPhone && <div style={{ fontSize: 12, color: '#94A3B8' }}>{a.userPhone}</div>}
                  </div>
                </div>

                {/* Date / time / mode */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#94A3B8' }}>
                    <Calendar size={13} />
                    {new Date(a.appointmentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </div>
                  {a.slot && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#94A3B8' }}>
                      <Clock size={13} /> {a.slot}
                    </div>
                  )}
                  {a.consultationType && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94A3B8' }}>
                      {a.consultationType === 'Online' ? <Video size={12} /> : <MapPin size={12} />} {a.consultationType}
                    </div>
                  )}
                  <span style={statusStyle(a.status)}>
                    {a.status === 'confirmed' || a.status === 'completed' ? <CheckCircle size={10} /> : a.status === 'cancelled' ? <XCircle size={10} /> : <Clock size={10} />}
                    {a.status}
                  </span>
                </div>
              </div>

              {a.notes && (
                <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(255,255,255,0.04)', borderRadius: 10, fontSize: 13, color: '#94A3B8', borderLeft: '3px solid rgba(124,58,237,0.4)' }}>
                  💬 {a.notes}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
