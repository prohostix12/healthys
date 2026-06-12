import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, XCircle, Eye } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

// Styles (reuse from existing design)
const cardStyle = {
  background: 'rgba(255,255,255,0.08)',
  borderRadius: 12,
  padding: '20px',
  marginBottom: '16px',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.12)',
};

const btnPrimary = {
  padding: '10px 16px',
  borderRadius: 8,
  background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
  color: 'white',
  border: 'none',
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 13,
};

const btnDanger = {
  ...btnPrimary,
  background: 'linear-gradient(135deg,#DC2626,#EF4444)',
};

export default function ManageServices() {
  const [services, setServices] = useState([] as any[]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load services belonging to current user
  useEffect(() => {
    const fetchMyServices = async () => {
      try {
        const res = await fetch('/api/services?status=Pending', {
          method: 'GET',
        });
        const data = await res.json();
        if (res.ok) setServices(data.services);
        else toast.error(data.error || 'Failed to load services');
      } catch (e) {
        toast.error('Network error');
      } finally {
        setLoading(false);
      }
    };
    fetchMyServices();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        toast.success('Deleted');
        setServices(prev => prev.filter(s => s._id !== id));
      } else toast.error(data.error || 'Delete failed');
    } catch {
      toast.error('Network error');
    }
  };

  const handleApprove = async (id: string) => {
    // only admin can call; placeholder for future admin UI
  };

  return (
    <div className="auth-gradient" style={{ minHeight: '100vh', padding: '40px 20px' }}>
      <Toaster position="top-center" />
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <button onClick={() => router.back()} style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: 6, background: 'transparent', border: 'none', color: '#7C3AED', fontWeight: 600, cursor: 'pointer' }}>
          <ArrowLeft size={16} /> Back
        </button>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 24 }}>My Service Submissions</h1>
        {loading && <p style={{ color: '#94A3B8' }}>Loading...</p>}
        {!loading && services.length === 0 && (
          <p style={{ color: '#94A3B8' }}>You have no pending services.</p>
        )}
        {services.map(s => (
          <div key={s._id} style={cardStyle}>
            <h2 style={{ fontSize: 20, color: '#fff', marginBottom: 8 }}>{s.serviceName}</h2>
            <p style={{ color: '#cbd5e1' }}>Type: {s.serviceType}</p>
            <p style={{ color: '#cbd5e1' }}>Location: {s.location}</p>
            <p style={{ color: '#cbd5e1' }}>Status: {s.status}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button style={btnDanger} onClick={() => handleDelete(s._id)}>
                <XCircle size={14} style={{ marginRight: 4 }} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
