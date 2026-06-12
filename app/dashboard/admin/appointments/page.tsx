'use client';
import { useEffect, useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, Search, Loader2 } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface Apt {
  _id: string;
  type: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  nutritionistName?: string;
  userId?: { name: string; email: string };
  appointmentDate: string;
  slot?: string;
  consultationType?: string;
  notes?: string;
  status: string;
  createdAt: string;
}

const statusStyle = (s: string): React.CSSProperties => ({
  fontSize: 11, padding: '3px 10px', borderRadius: 50, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4,
  background: s === 'confirmed' || s === 'completed' ? 'rgba(16,185,129,0.12)' : s === 'cancelled' ? 'rgba(239,68,68,0.12)' : 'rgba(245,158,11,0.12)',
  color:      s === 'confirmed' || s === 'completed' ? '#6EE7B7'              : s === 'cancelled' ? '#FCA5A5'              : '#FCD34D',
});

export default function AdminAppointmentsPage() {
  const [apts, setApts]     = useState<Apt[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res  = await fetch('/api/appointments');
      const data = await res.json();
      if (data.success) setApts(data.appointments ?? []);
      else toast.error(data.error || 'Failed to load');
    } catch { toast.error('Network error'); }
    finally  { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) { toast.success(`Marked as ${status}`); await load(); }
      else toast.error('Update failed');
    } catch { toast.error('Network error'); }
  };

  const patientName = (a: Apt) => a.userName || a.userId?.name || '—';
  const patientEmail = (a: Apt) => a.userEmail || a.userId?.email || '';

  const filtered = apts.filter(a => {
    const q = search.toLowerCase();
    return patientName(a).toLowerCase().includes(q) ||
      (a.nutritionistName || '').toLowerCase().includes(q) ||
      a.type.toLowerCase().includes(q);
  });

  return (
    <div>
      <Toaster />
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Appointments 📅</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>All platform appointment bookings — live data</p>
      </div>

      <div style={{ position: 'relative', marginBottom: 24 }}>
        <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
        <input placeholder="Search by patient, provider or type…" value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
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
          <p style={{ fontWeight: 600 }}>{apts.length === 0 ? 'No appointments booked yet' : 'No results found'}</p>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="glass" style={{ borderRadius: 20, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 700 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {['Patient', 'Provider / Type', 'Date', 'Time', 'Mode', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '13px 14px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{patientName(a)}</div>
                    {patientEmail(a) && <div style={{ fontSize: 11, color: '#64748B' }}>{patientEmail(a)}</div>}
                    {a.userPhone && <div style={{ fontSize: 11, color: '#64748B' }}>{a.userPhone}</div>}
                  </td>
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: a.type === 'nutritionist' ? '#10B981' : '#A78BFA' }}>
                      {a.nutritionistName || a.type}
                    </div>
                    <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 50, background: a.type === 'nutritionist' ? 'rgba(16,185,129,0.12)' : 'rgba(124,58,237,0.12)', color: a.type === 'nutritionist' ? '#6EE7B7' : '#D8B4FE', fontWeight: 700 }}>
                      {a.type}
                    </span>
                  </td>
                  <td style={{ padding: '13px 14px', fontSize: 13, color: '#94A3B8' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={12} /> {new Date(a.appointmentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                  </td>
                  <td style={{ padding: '13px 14px', fontSize: 13, color: '#94A3B8' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={12} /> {a.slot || '—'}
                    </span>
                  </td>
                  <td style={{ padding: '13px 14px', fontSize: 12, color: '#94A3B8' }}>{a.consultationType || '—'}</td>
                  <td style={{ padding: '13px 14px' }}>
                    <span style={statusStyle(a.status)}>
                      {a.status === 'completed' || a.status === 'confirmed' ? <CheckCircle size={10} /> : a.status === 'cancelled' ? <XCircle size={10} /> : <Clock size={10} />}
                      {a.status}
                    </span>
                  </td>
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {a.status === 'pending' && (
                        <button onClick={() => updateStatus(a._id, 'confirmed')}
                          style={{ fontSize: 11, padding: '4px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(16,185,129,0.15)', color: '#6EE7B7', fontWeight: 700 }}>
                          Confirm
                        </button>
                      )}
                      {a.status !== 'cancelled' && a.status !== 'completed' && (
                        <button onClick={() => updateStatus(a._id, 'cancelled')}
                          style={{ fontSize: 11, padding: '4px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(239,68,68,0.12)', color: '#FCA5A5', fontWeight: 700 }}>
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
