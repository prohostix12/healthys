'use client';
import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Users, Award, Dumbbell, AlertCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

interface FitnessCentre {
  _id: string;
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
  status: string;
  createdAt: string;
}

export default function FitnessPanelDashboard() {
  const [centres, setCentres] = useState<FitnessCentre[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCentre, setSelectedCentre] = useState<FitnessCentre | null>(null);
  const [filterType, setFilterType] = useState<string>('');

  const CENTRE_TYPES = ['Gym', 'Yoga Centre', 'Zumba Centre', 'Fitness Studio', 'Personal Training Centre', 'CrossFit Centre', 'Aerobics Centre'];

  useEffect(() => {
    loadCentres();
  }, []);

  const loadCentres = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/fitness-centre?status=Active`);
      if (!res.ok) {
        const errText = await res.text();
        toast.error(`Failed to load fitness centres: ${res.status}`);
        console.error('API error:', errText);
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (data.success) {
        setCentres(data.centres || []);
        if (data.centres && data.centres.length > 0) {
          setSelectedCentre(data.centres[0]);
        }
      }
    } catch (err) {
      toast.error('Failed to load fitness centres');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCentres = filterType 
    ? centres.filter(c => c.centreType === filterType)
    : centres;

  return (
    <div>
      <Toaster position="top-right" />

      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>Fitness Centres Directory 🏋️</h1>
        <p style={{ color: '#94A3B8', fontSize: 14 }}>Explore all available fitness centres and their offerings</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 48, color: '#7C3AED', fontWeight: 700 }}>
          Loading fitness centres...
        </div>
      ) : centres.length === 0 ? (
        <div style={emptyStateStyle}>
          <AlertCircle size={32} style={{ marginBottom: 12, opacity: 0.6 }} />
          <p>No fitness centres available yet.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 24 }}>
          {/* Left Sidebar - Centres List */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Filter by Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                style={selectStyle}
              >
                <option value="">All Centres ({centres.length})</option>
                {CENTRE_TYPES.map((type) => {
                  const count = centres.filter(c => c.centreType === type).length;
                  return <option key={type} value={type}>{type} ({count})</option>;
                })}
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: '600px', overflowY: 'auto' }}>
              {filteredCentres.map((centre) => (
                <button
                  key={centre._id}
                  onClick={() => setSelectedCentre(centre)}
                  style={{
                    ...centreListItemStyle,
                    borderColor: selectedCentre?._id === centre._id ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.12)',
                    background: selectedCentre?._id === centre._id ? 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(236,72,153,0.08))' : 'rgba(255,255,255,0.05)',
                  }}
                >
                  {centre.image && (
                    <img src={centre.image} alt={centre.centreName} style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }} />
                  )}
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{centre.centreName}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{centre.centreType}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Centre Details */}
          {selectedCentre && (
            <div style={detailsContainerStyle}>
              {selectedCentre.image && (
                <div style={{ 
                  height: 300, 
                  borderRadius: 14, 
                  marginBottom: 20, 
                  backgroundImage: `url(${selectedCentre.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(0,0,0,0.6)', padding: '6px 14px', borderRadius: 20, fontSize: 11, fontWeight: 700, color: '#06B6D4' }}>
                    {selectedCentre.centreType}
                  </div>
                </div>
              )}

              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{selectedCentre.centreName}</h2>
              
              <p style={{ color: '#94A3B8', marginBottom: 20, lineHeight: 1.6 }}>
                {selectedCentre.description}
              </p>

              {/* Contact Information */}
              <div style={sectionStyle}>
                <h3 style={sectionTitleStyle}>📍 Contact Information</h3>
                <div style={{ display: 'grid', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <MapPin size={18} color="#EF4444" style={{ flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 2 }}>Address</div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{selectedCentre.address}</div>
                      <div style={{ fontSize: 13, color: '#94A3B8' }}>{selectedCentre.location}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <Phone size={18} color="#10B981" style={{ flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 2 }}>Phone</div>
                      <a href={`tel:${selectedCentre.phone}`} style={{ fontSize: 14, fontWeight: 600, color: '#06B6D4', textDecoration: 'none' }}>
                        {selectedCentre.phone}
                      </a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <Mail size={18} color="#A78BFA" style={{ flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 2 }}>Email</div>
                      <a href={`mailto:${selectedCentre.email}`} style={{ fontSize: 14, fontWeight: 600, color: '#06B6D4', textDecoration: 'none' }}>
                        {selectedCentre.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div style={sectionStyle}>
                <h3 style={sectionTitleStyle}>⏰ Working Hours</h3>
                <div style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span>🕐 {selectedCentre.workingHours.open}</span>
                  <span style={{ color: '#94A3B8' }}>to</span>
                  <span>🕘 {selectedCentre.workingHours.close}</span>
                </div>
              </div>

              {/* Programs */}
              {selectedCentre.programs.length > 0 && (
                <div style={sectionStyle}>
                  <h3 style={sectionTitleStyle}>💪 Available Programs</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedCentre.programs.map((prog, idx) => (
                      <span key={idx} style={tagStyle}>{prog}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Facilities */}
              {selectedCentre.facilities.length > 0 && (
                <div style={sectionStyle}>
                  <h3 style={sectionTitleStyle}>🏢 Facilities</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedCentre.facilities.map((fac, idx) => (
                      <span key={idx} style={facilityTagStyle}>{fac}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Trainers */}
              {selectedCentre.trainers.length > 0 && (
                <div style={sectionStyle}>
                  <h3 style={sectionTitleStyle}><Users size={16} style={{ display: 'inline', marginRight: 6 }} />Trainers & Instructors</h3>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {selectedCentre.trainers.map((trainer, idx) => (
                      trainer.name && (
                        <div key={idx} style={{ padding: 12, background: 'rgba(124,58,237,0.1)', borderRadius: 10, border: '1px solid rgba(124,58,237,0.2)' }}>
                          <div style={{ fontWeight: 700, marginBottom: 4 }}>{trainer.name}</div>
                          <div style={{ fontSize: 12, color: '#94A3B8' }}>Specialty: {trainer.specialty || 'General Fitness'}</div>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}

              {/* Membership Plans */}
              {selectedCentre.membershipPlans.length > 0 && (
                <div style={sectionStyle}>
                  <h3 style={sectionTitleStyle}>💳 Membership Plans</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                    {selectedCentre.membershipPlans.map((plan, idx) => (
                      plan.name && (
                        <div key={idx} style={{ padding: 14, background: 'linear-gradient(135deg, rgba(6,182,212,0.1), rgba(124,58,237,0.1))', borderRadius: 10, border: '1px solid rgba(6,182,212,0.2)' }}>
                          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{plan.name}</div>
                          <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 8 }}>{plan.duration}</div>
                          <div style={{ fontSize: 16, fontWeight: 800, color: '#06B6D4' }}>₹{plan.price}</div>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  marginBottom: 6,
  color: '#E2E8F0',
};

const selectStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.05)',
  color: 'white',
  fontSize: 13,
  fontFamily: 'inherit',
};

const centreListItemStyle: React.CSSProperties = {
  display: 'flex',
  gap: 12,
  padding: 12,
  borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.05)',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'all 0.3s ease',
};

const detailsContainerStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.05)',
  borderRadius: 16,
  padding: 24,
  border: '1px solid rgba(255,255,255,0.1)',
  maxHeight: '800px',
  overflowY: 'auto',
};

const sectionStyle: React.CSSProperties = {
  marginBottom: 24,
  paddingBottom: 24,
  borderBottom: '1px solid rgba(255,255,255,0.08)',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 700,
  marginBottom: 12,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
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

const facilityTagStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '6px 12px',
  background: 'rgba(16, 185, 129, 0.1)',
  color: '#6EE7B7',
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 600,
};

const emptyStateStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: 48,
  background: 'rgba(255,255,255,0.05)',
  borderRadius: 14,
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#94A3B8',
};
