'use client';

import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MapPin, Dumbbell, Loader, Search, Filter } from 'lucide-react';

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
}

const CENTRE_TYPES = ['Gym', 'Yoga Centre', 'Zumba Centre', 'Fitness Studio', 'Personal Training Centre', 'CrossFit Centre', 'Aerobics Centre'];

export default function FitnessCentresPage() {
  const [centres, setCentres] = useState<FitnessCentre[]>([]);
  const [filteredCentres, setFilteredCentres] = useState<FitnessCentre[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');

  useEffect(() => {
    loadCentres();
  }, []);

  const loadCentres = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/fitness-centre?status=Active');
      const data = await res.json();
      if (data.success) {
        setCentres(data.centres || []);
        setFilteredCentres(data.centres || []);
      }
    } catch (err) {
      console.error('Error loading fitness centres:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = [...centres];

    // Filter by type
    if (selectedType) {
      filtered = filtered.filter(c => c.centreType === selectedType);
    }

    // Filter by location
    if (selectedLocation) {
      filtered = filtered.filter(c => c.location.toLowerCase().includes(selectedLocation.toLowerCase()));
    }

    // Search by name or description
    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.centreName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCentres(filtered);
  }, [searchTerm, selectedType, selectedLocation, centres]);

  const locations = Array.from(new Set(centres.map(c => c.location)));

  return (
    <>
      <Navbar />

      <main style={{ minHeight: '100vh', paddingTop: 80 }}>
        {/* Hero Section */}
        <section style={heroStyle}>
          <div style={heroContentStyle}>
            <h1 style={heroTitleStyle}>Find Your Perfect Fitness Centre</h1>
            <p style={heroSubtitleStyle}>
              Explore gyms, yoga studios, zumba centres, and more. Browse all active fitness centres and find the perfect fit for your wellness goals.
            </p>
          </div>
        </section>

        {/* Filters Section */}
        <section style={filterSectionStyle}>
          <div style={containerStyle}>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Search size={20} /> Find a Fitness Centre
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
              {/* Search Input */}
              <div>
                <label style={labelStyle}>Search by Name</label>
                <input
                  type="text"
                  placeholder="e.g., FitHub, Elite Gym..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={inputStyle}
                />
              </div>

              {/* Type Filter */}
              <div>
                <label style={labelStyle}>Centre Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  style={selectStyle}
                >
                  <option value="">All Types ({centres.length})</option>
                  {CENTRE_TYPES.map((type) => {
                    const count = centres.filter(c => c.centreType === type).length;
                    return count > 0 ? <option key={type} value={type}>{type} ({count})</option> : null;
                  })}
                </select>
              </div>

              {/* Location Filter */}
              <div>
                <label style={labelStyle}>Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  style={selectStyle}
                >
                  <option value="">All Locations ({locations.length})</option>
                  {locations.map((loc) => {
                    const count = centres.filter(c => c.location === loc).length;
                    return <option key={loc} value={loc}>{loc} ({count})</option>;
                  })}
                </select>
              </div>
            </div>

            {/* Results Summary */}
            <div style={{ padding: 12, background: 'rgba(124, 58, 237, 0.08)', border: '1px solid rgba(124, 58, 237, 0.2)', borderRadius: 10, fontSize: 13, color: '#D8B4FE' }}>
              Showing <strong>{filteredCentres.length}</strong> fitness centre{filteredCentres.length !== 1 ? 's' : ''}
              {selectedType && ` • Type: ${selectedType}`}
              {selectedLocation && ` • Location: ${selectedLocation}`}
              {searchTerm && ` • Search: "${searchTerm}"`}
            </div>
          </div>
        </section>

        {/* Centres Grid */}
        <section style={centresGridSectionStyle}>
          <div style={containerStyle}>
            {loading ? (
              <div style={loadingStyle}>
                <Loader size={32} style={{ animation: 'spin 1s linear infinite' }} />
                <p style={{ marginTop: 16 }}>Loading fitness centres...</p>
              </div>
            ) : filteredCentres.length === 0 ? (
              <div style={emptyStateStyle}>
                <Filter size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
                <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No fitness centres found</p>
                <p style={{ color: '#94A3B8', fontSize: 14 }}>Try adjusting your filters or search term</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
                {filteredCentres.map((centre) => (
                  <Link key={centre._id} href={`/fitness-centres/${centre._id}`} style={{ textDecoration: 'none' }}>
                    <div style={centreCardStyle}>
                      {centre.image && (
                        <div
                          style={{
                            height: 240,
                            backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${centre.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '12px 12px 0 0',
                            marginBottom: 16,
                            position: 'relative',
                          }}
                        >
                          <span style={typeBadgeStyle(centre.centreType)}>
                            {centre.centreType}
                          </span>
                        </div>
                      )}

                      <div style={{ padding: '0 16px 16px' }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, color: 'white' }}>
                          {centre.centreName}
                        </h3>

                        <p style={{ fontSize: 12, color: '#94A3B8', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <MapPin size={14} color="#EF4444" />
                          {centre.location}
                        </p>

                        <p style={{ fontSize: 13, color: '#CBD5E1', marginBottom: 16, lineHeight: 1.5 }}>
                          {centre.description.substring(0, 100)}...
                        </p>

                        {/* Info Row */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                          {centre.trainers.length > 0 && (
                            <div style={{ fontSize: 12 }}>
                              <div style={{ color: '#94A3B8', marginBottom: 4 }}>Trainers</div>
                              <div style={{ fontWeight: 700 }}>{centre.trainers.length}</div>
                            </div>
                          )}
                          {centre.programs.length > 0 && (
                            <div style={{ fontSize: 12 }}>
                              <div style={{ color: '#94A3B8', marginBottom: 4 }}>Programs</div>
                              <div style={{ fontWeight: 700 }}>{centre.programs.length}</div>
                            </div>
                          )}
                          {centre.facilities.length > 0 && (
                            <div style={{ fontSize: 12 }}>
                              <div style={{ color: '#94A3B8', marginBottom: 4 }}>Facilities</div>
                              <div style={{ fontWeight: 700 }}>{centre.facilities.length}</div>
                            </div>
                          )}
                          {centre.membershipPlans.length > 0 && (
                            <div style={{ fontSize: 12 }}>
                              <div style={{ color: '#94A3B8', marginBottom: 4 }}>Plans</div>
                              <div style={{ fontWeight: 700 }}>{centre.membershipPlans.length}</div>
                            </div>
                          )}
                        </div>

                        {/* Programs Tags */}
                        {centre.programs.length > 0 && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                            {centre.programs.slice(0, 3).map((prog, idx) => (
                              <span key={idx} style={programTagStyle}>
                                {prog}
                              </span>
                            ))}
                            {centre.programs.length > 3 && (
                              <span style={programTagStyle}>+{centre.programs.length - 3}</span>
                            )}
                          </div>
                        )}

                        {/* Button */}
                        <button style={viewDetailsButtonStyle}>
                          View Details <span style={{ marginLeft: 4 }}>→</span>
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        {centres.length > 0 && (
          <section style={ctaSectionStyle}>
            <div style={containerStyle}>
              <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Ready to Start Your Fitness Journey?</h2>
                <p style={{ color: '#94A3B8', marginBottom: 24, fontSize: 15 }}>
                  Visit one of our partner fitness centres and achieve your health goals with professional guidance.
                </p>
                <Link href="/membership" style={{ textDecoration: 'none' }}>
                  <button style={ctaButtonStyle}>
                    Explore Membership Plans
                  </button>
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}

// Styles
const heroStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.12), rgba(236, 72, 153, 0.08))',
  borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
  paddingTop: 60,
  paddingBottom: 60,
  textAlign: 'center',
};

const heroContentStyle: React.CSSProperties = {
  maxWidth: 700,
  margin: '0 auto',
};

const heroTitleStyle: React.CSSProperties = {
  fontSize: 44,
  fontWeight: 800,
  marginBottom: 16,
  background: 'linear-gradient(135deg, #06B6D4, #7C3AED)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: '#06B6D4',
};

const heroSubtitleStyle: React.CSSProperties = {
  fontSize: 16,
  color: '#94A3B8',
  lineHeight: 1.8,
};

const containerStyle: React.CSSProperties = {
  maxWidth: 1200,
  margin: '0 auto',
  padding: '0 20px',
};

const filterSectionStyle: React.CSSProperties = {
  padding: '40px 0',
  borderBottom: '1px solid rgba(124, 58, 237, 0.1)',
};

const centresGridSectionStyle: React.CSSProperties = {
  padding: '60px 0',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  marginBottom: 8,
  color: '#E2E8F0',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid rgba(255, 255, 255, 0.12)',
  background: 'rgba(255, 255, 255, 0.05)',
  color: 'white',
  fontSize: 13,
  fontFamily: 'inherit',
};

const selectStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid rgba(255, 255, 255, 0.12)',
  background: 'rgba(255, 255, 255, 0.05)',
  color: 'white',
  fontSize: 13,
  fontFamily: 'inherit',
};

const centreCardStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 14,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
};

const typeBadgeStyle = (type: string): React.CSSProperties => {
  const colors: Record<string, { bg: string; color: string }> = {
    'Gym': { bg: 'rgba(6, 182, 212, 0.9)', color: '#06B6D4' },
    'Yoga Centre': { bg: 'rgba(167, 139, 250, 0.9)', color: '#A78BFA' },
    'Zumba Centre': { bg: 'rgba(236, 72, 153, 0.9)', color: '#EC4899' },
    'Fitness Studio': { bg: 'rgba(16, 185, 129, 0.9)', color: '#10B981' },
    'Personal Training Centre': { bg: 'rgba(249, 115, 22, 0.9)', color: '#F97316' },
    'CrossFit Centre': { bg: 'rgba(239, 68, 68, 0.9)', color: '#EF4444' },
    'Aerobics Centre': { bg: 'rgba(59, 130, 246, 0.9)', color: '#3B82F6' },
  };

  const style = colors[type] || { bg: 'rgba(124, 58, 237, 0.9)', color: '#A78BFA' };

  return {
    position: 'absolute',
    top: 12,
    right: 12,
    background: style.bg,
    color: 'white',
    padding: '6px 12px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
  };
};

const programTagStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '4px 10px',
  background: 'rgba(124, 58, 237, 0.2)',
  color: '#D8B4FE',
  borderRadius: 6,
  fontSize: 11,
  fontWeight: 600,
};

const viewDetailsButtonStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
  color: 'white',
  border: 'none',
  borderRadius: 10,
  fontWeight: 700,
  cursor: 'pointer',
  fontSize: 14,
  transition: 'all 0.3s ease',
};

const loadingStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: 80,
  color: '#7C3AED',
  fontWeight: 700,
};

const emptyStateStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: 80,
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 14,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: '#94A3B8',
};

const ctaSectionStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(6, 182, 212, 0.08))',
  borderTop: '1px solid rgba(124, 58, 237, 0.2)',
  padding: '60px 0',
};

const ctaButtonStyle: React.CSSProperties = {
  padding: '14px 32px',
  background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
  color: 'white',
  border: 'none',
  borderRadius: 12,
  fontWeight: 700,
  fontSize: 15,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};
