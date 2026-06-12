'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit, Eye, X, Check, AlertCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import ImageUploadField from '@/components/ImageUploadField/ImageUploadField';

interface CentreFormData {
  _id?: string;
  centreType: string;
  centreName: string;
  description: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  trainers: { name: string; specialty: string }[];
  programs: string[];
  workingHours: { open: string; close: string };
  membershipPlans: { name: string; duration: string; price: number }[];
  facilities: string[];
  image: string;
  status: 'Active' | 'Inactive';
}

const CENTRE_TYPES = ['Gym', 'Yoga Centre', 'Zumba Centre', 'Fitness Studio', 'Personal Training Centre', 'CrossFit Centre', 'Aerobics Centre'];

const emptyFormData: CentreFormData = {
  centreType: 'Gym',
  centreName: '',
  description: '',
  location: '',
  address: '',
  phone: '',
  email: '',
  trainers: [{ name: '', specialty: '' }],
  programs: [],
  workingHours: { open: '06:00', close: '22:00' },
  membershipPlans: [{ name: '', duration: '', price: 0 }],
  facilities: [],
  image: '',
  status: 'Active',
};

export default function FitnessCentresManagement() {
  const [centres, setCentres] = useState<CentreFormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CentreFormData>(emptyFormData);
  const [newProgram, setNewProgram] = useState('');
  const [newFacility, setNewFacility] = useState('');
  const [adminId, setAdminId] = useState('');

  const loadCentres = async (adminIdToUse?: string) => {
    setLoading(true);
    try {
      const adminParam = adminIdToUse ? `?adminId=${adminIdToUse}` : '';
      const res = await fetch(`/api/fitness-centre${adminParam}`);
      const data = await res.json();
      if (data.success) {
        setCentres(data.centres || []);
      }
    } catch (err) {
      toast.error('Failed to load fitness centres');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadAdmin = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.success && data.user?.id) {
        setAdminId(data.user.id);
        await loadCentres(data.user.id);
        return;
      }
    } catch (err) {
      console.error('Failed to load admin info:', err);
    }

    await loadCentres();
  };

  useEffect(() => {
    loadAdmin();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.centreName || !formData.location || !formData.address || !formData.phone || !formData.email) {
      toast.error('Please fill all required fields');
      return;
    }

    if (!adminId) {
      toast.error('Unable to identify admin. Please sign in again and retry.');
      return;
    }

    try {
      const res = await fetch('/api/fitness-centre', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, adminId }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to save fitness centre');
        return;
      }

      toast.success(editingId ? 'Fitness centre updated successfully' : 'Fitness centre created successfully');
      setFormData(emptyFormData);
      setEditingId(null);
      setShowForm(false);
      await loadCentres(adminId);
    } catch (err) {
      toast.error('Error saving fitness centre');
      console.error(err);
    }
  };

  const handleEdit = (centre: CentreFormData) => {
    setFormData(centre);
    setEditingId(centre._id || null);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this fitness centre?')) return;
    try {
      const res = await fetch(`/api/fitness-centre?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to delete fitness centre');
        return;
      }
      toast.success('Fitness centre deleted successfully');
      await loadCentres();
    } catch (err) {
      toast.error('Error deleting fitness centre');
      console.error(err);
    }
  };

  const handleAddProgram = () => {
    if (newProgram.trim()) {
      setFormData({ ...formData, programs: [...formData.programs, newProgram] });
      setNewProgram('');
    }
  };

  const handleAddFacility = () => {
    if (newFacility.trim()) {
      setFormData({ ...formData, facilities: [...formData.facilities, newFacility] });
      setNewFacility('');
    }
  };

  return (
    <div>
      <Toaster />
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Fitness Centres Management 🏋️</h1>
            <p style={{ color: '#94A3B8', fontSize: 14 }}>Manage all fitness centres - Gyms, Yoga, Zumba, CrossFit, and more.</p>
          </div>
          <button onClick={() => { setFormData(emptyFormData); setEditingId(null); setShowForm(!showForm); }} style={buttonPrimaryStyle}>
            <Plus size={20} /> {showForm ? 'Cancel' : 'Add Centre'}
          </button>
        </div>

        {showForm && (
          <div style={formContainerStyle}>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={labelStyle}>Centre Type *</label>
                  <select
                    value={formData.centreType}
                    onChange={(e) => setFormData({ ...formData, centreType: e.target.value })}
                    style={inputStyle}
                  >
                    {CENTRE_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Centre Name *</label>
                  <input
                    type="text"
                    value={formData.centreName}
                    onChange={(e) => setFormData({ ...formData, centreName: e.target.value })}
                    placeholder="e.g., FitHub Gym"
                    style={inputStyle}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle}>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe your fitness centre..."
                    style={{ ...inputStyle, minHeight: 100, fontFamily: 'inherit' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Location *</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., Downtown"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Full Address *</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Street address"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="contact@centre.com"
                    style={inputStyle}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <ImageUploadField
                    label="Centre Image"
                    value={formData.image}
                    onChange={(url) => setFormData({ ...formData, image: url })}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Active' | 'Inactive' })}
                    style={inputStyle}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Opening Hours</label>
                  <input
                    type="time"
                    value={formData.workingHours.open}
                    onChange={(e) => setFormData({ ...formData, workingHours: { ...formData.workingHours, open: e.target.value } })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Closing Hours</label>
                  <input
                    type="time"
                    value={formData.workingHours.close}
                    onChange={(e) => setFormData({ ...formData, workingHours: { ...formData.workingHours, close: e.target.value } })}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Trainers Section */}
              <div style={sectionStyle}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Trainers/Instructors</h3>
                {formData.trainers.map((trainer, idx) => (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 10, marginBottom: 10 }}>
                    <input
                      type="text"
                      placeholder="Trainer name"
                      value={trainer.name}
                      onChange={(e) => {
                        const updated = [...formData.trainers];
                        updated[idx].name = e.target.value;
                        setFormData({ ...formData, trainers: updated });
                      }}
                      style={inputStyle}
                    />
                    <input
                      type="text"
                      placeholder="Specialty"
                      value={trainer.specialty}
                      onChange={(e) => {
                        const updated = [...formData.trainers];
                        updated[idx].specialty = e.target.value;
                        setFormData({ ...formData, trainers: updated });
                      }}
                      style={inputStyle}
                    />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, trainers: formData.trainers.filter((_, i) => i !== idx) })}
                      style={dangerButtonSmall}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, trainers: [...formData.trainers, { name: '', specialty: '' }] })}
                  style={buttonSecondaryStyle}
                >
                  <Plus size={16} /> Add Trainer
                </button>
              </div>

              {/* Programs Section */}
              <div style={sectionStyle}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Programs</h3>
                <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                  <input
                    type="text"
                    placeholder="Add program (e.g., CrossFit, Yoga, HIIT)"
                    value={newProgram}
                    onChange={(e) => setNewProgram(e.target.value)}
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <button type="button" onClick={handleAddProgram} style={buttonSecondaryStyle}>
                    <Plus size={16} />
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {formData.programs.map((program, idx) => (
                    <span key={idx} style={tagStyle}>
                      {program}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, programs: formData.programs.filter((_, i) => i !== idx) })}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: 8, color: 'inherit' }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Facilities Section */}
              <div style={sectionStyle}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Facilities</h3>
                <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                  <input
                    type="text"
                    placeholder="Add facility (e.g., Swimming Pool, Sauna, Locker)"
                    value={newFacility}
                    onChange={(e) => setNewFacility(e.target.value)}
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <button type="button" onClick={handleAddFacility} style={buttonSecondaryStyle}>
                    <Plus size={16} />
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {formData.facilities.map((facility, idx) => (
                    <span key={idx} style={tagStyle}>
                      {facility}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, facilities: formData.facilities.filter((_, i) => i !== idx) })}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: 8, color: 'inherit' }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Membership Plans Section */}
              <div style={sectionStyle}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Membership Plans</h3>
                {formData.membershipPlans.map((plan, idx) => (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 10, marginBottom: 10 }}>
                    <input
                      type="text"
                      placeholder="Plan name (e.g., Basic)"
                      value={plan.name}
                      onChange={(e) => {
                        const updated = [...formData.membershipPlans];
                        updated[idx].name = e.target.value;
                        setFormData({ ...formData, membershipPlans: updated });
                      }}
                      style={inputStyle}
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g., 1 month)"
                      value={plan.duration}
                      onChange={(e) => {
                        const updated = [...formData.membershipPlans];
                        updated[idx].duration = e.target.value;
                        setFormData({ ...formData, membershipPlans: updated });
                      }}
                      style={inputStyle}
                    />
                    <input
                      type="number"
                      placeholder="Price"
                      value={plan.price}
                      onChange={(e) => {
                        const updated = [...formData.membershipPlans];
                        updated[idx].price = parseFloat(e.target.value) || 0;
                        setFormData({ ...formData, membershipPlans: updated });
                      }}
                      style={inputStyle}
                    />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, membershipPlans: formData.membershipPlans.filter((_, i) => i !== idx) })}
                      style={dangerButtonSmall}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, membershipPlans: [...formData.membershipPlans, { name: '', duration: '', price: 0 }] })}
                  style={buttonSecondaryStyle}
                >
                  <Plus size={16} /> Add Plan
                </button>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <button type="submit" style={buttonPrimaryStyle}>
                  <Check size={18} /> {editingId ? 'Update Centre' : 'Create Centre'}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setFormData(emptyFormData); setEditingId(null); }}
                  style={buttonSecondaryStyle}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Centres List */}
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
          All Fitness Centres ({centres.length})
        </h2>

        {loading ? (
          <p style={{ color: '#A78BFA' }}>Loading fitness centres...</p>
        ) : centres.length === 0 ? (
          <div style={emptyStateStyle}>
            <AlertCircle size={32} style={{ marginBottom: 12, opacity: 0.6 }} />
            <p>No fitness centres added yet. Create one to get started!</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {centres.map((centre) => (
              <div key={centre._id} style={centreCardStyle}>
                {centre.image && (
                  <img src={centre.image} alt={centre.centreName} style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }} />
                )}
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{centre.centreName}</h3>
                <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 8 }}>
                  <span style={{ color: '#7C3AED', fontWeight: 600 }}>{centre.centreType}</span> • {centre.location}
                </p>
                <p style={{ fontSize: 12, color: '#94A3B8', marginBottom: 12, lineHeight: 1.5 }}>
                  {centre.description.substring(0, 80)}...
                </p>
                <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                  <span style={statusBadgeStyle(centre.status)}>
                    {centre.status}
                  </span>
                  <span style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(99, 102, 241, 0.1)', color: '#6366F1', borderRadius: 6 }}>
                    {centre.programs.length} Programs
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => handleEdit(centre)} style={buttonSmallStyle}>
                    <Edit size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(centre._id!)} style={dangerButtonStyle}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Styles
const buttonPrimaryStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  padding: '12px 20px',
  borderRadius: 12,
  border: 'none',
  cursor: 'pointer',
  background: 'linear-gradient(135deg,#7C3AED,#EC4899)',
  color: 'white',
  fontWeight: 700,
  fontSize: 14,
};

const buttonSecondaryStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.05)',
  color: 'white',
  fontWeight: 600,
  fontSize: 13,
  cursor: 'pointer',
};

const dangerButtonStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
  padding: '8px 12px',
  borderRadius: 8,
  border: '1px solid rgba(239,68,68,0.22)',
  background: 'rgba(239,68,68,0.12)',
  color: '#FCA5A5',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600,
};

const dangerButtonSmall: React.CSSProperties = {
  padding: '8px 10px',
  borderRadius: 8,
  border: '1px solid rgba(239,68,68,0.22)',
  background: 'rgba(239,68,68,0.12)',
  color: '#FCA5A5',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const buttonSmallStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
  padding: '8px 12px',
  borderRadius: 8,
  border: '1px solid rgba(124,58,237,0.22)',
  background: 'rgba(124,58,237,0.12)',
  color: '#D8B4FE',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600,
  flex: 1,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 10,
  border: '1px solid rgba(148, 163, 184, 0.24)',
  background: 'rgba(15, 23, 42, 0.9)',
  color: 'white',
  fontSize: 13,
  fontFamily: 'inherit',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  marginBottom: 6,
  color: '#E2E8F0',
};

const formContainerStyle: React.CSSProperties = {
  background: 'rgba(15, 23, 42, 0.95)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: 16,
  padding: 24,
  marginBottom: 24,
  backdropFilter: 'blur(12px)',
  boxShadow: '0 20px 50px rgba(15, 23, 42, 0.25)',
};

const sectionStyle: React.CSSProperties = {
  marginBottom: 24,
  paddingBottom: 24,
  borderBottom: '1px solid rgba(255,255,255,0.08)',
};

const tagStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '6px 12px',
  background: 'rgba(124, 58, 237, 0.2)',
  color: '#D8B4FE',
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 600,
};

const centreCardStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 14,
  padding: 16,
  backdropFilter: 'blur(10px)',
};

const statusBadgeStyle = (status: string): React.CSSProperties => ({
  fontSize: 11,
  padding: '4px 10px',
  background: status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
  color: status === 'Active' ? '#6EE7B7' : '#FCA5A5',
  borderRadius: 6,
  fontWeight: 600,
});

const emptyStateStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: 48,
  background: 'rgba(255,255,255,0.05)',
  borderRadius: 14,
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#94A3B8',
};
