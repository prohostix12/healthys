import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast, Toaster } from 'react-hot-toast';
import { CheckCircle, ArrowRight, X } from 'lucide-react';

const SERVICE_TYPES = ['Gym', 'Yoga Centre', 'Zumba Centre', 'Fitness Studio', 'Personal Training'];

export default function AddServicePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState({
    serviceName: '',
    serviceType: '',
    location: '',
    description: '',
    contactDetails: '',
    image: ''
  });

  const handleChange = (k: keyof typeof service, v: string) => {
    setService((s) => ({ ...s, [k]: v }));
  };

  const submit = async () => {
    const { serviceName, serviceType, location, description, contactDetails, image } = service;
    if (!serviceName || !serviceType || !location || !description || !contactDetails) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceName, serviceType, location, description, contactDetails, image })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      toast.success('Service submitted for approval 🎉');
      router.push('/dashboard/fitness');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-gradient" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
      <div style={{ width: '100%', maxWidth: 500 }}>
        <div className="glass" style={{ padding: '40px 30px', borderRadius: 24 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, textAlign: 'center', marginBottom: 24, color: '#1A1035' }}>Add New Service</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <input placeholder="Service Name" value={service.serviceName} onChange={e => handleChange('serviceName', e.target.value)} style={inputStyle} />
            <select value={service.serviceType} onChange={e => handleChange('serviceType', e.target.value)} style={inputStyle}>
              <option value="">Select Service Type</option>
              {SERVICE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <input placeholder="Location" value={service.location} onChange={e => handleChange('location', e.target.value)} style={inputStyle} />
            <textarea placeholder="Description" rows={4} value={service.description} onChange={e => handleChange('description', e.target.value)} style={inputStyle} />
            <input placeholder="Contact Details (phone/email)" value={service.contactDetails} onChange={e => handleChange('contactDetails', e.target.value)} style={inputStyle} />
            <input placeholder="Image URL (optional)" value={service.image} onChange={e => handleChange('image', e.target.value)} style={inputStyle} />
            <button type="button" onClick={submit} disabled={loading} style={btnPrimary}>
              {loading ? <><Spinner /> Submitting...</> : <>Submit <ArrowRight size={16} /></>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Re‑use styling from register page (mirrored here for consistency)
const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 13px 13px 40px',
  background: 'rgba(255,255,255,0.12)',
  border: '1.5px solid rgba(255,255,255,0.25)',
  borderRadius: 12,
  fontSize: 14,
  color: '#1A1035',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border 0.2s',
  boxSizing: 'border-box'
};

const btnPrimary: React.CSSProperties = {
  width: '100%',
  padding: '14px',
  borderRadius: 12,
  border: 'none',
  cursor: 'pointer',
  background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
  color: 'white',
  fontWeight: 700,
  fontSize: 15,
  fontFamily: 'inherit',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'opacity 0.2s'
};

const Spinner = () => (
  <span style={{
    width: 16, height: 16,
    border: '2px solid rgba(255,255,255,0.4)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite'
  }} />
);

export const styles = `
@keyframes spin { to { transform: rotate(360deg); } }
`;
