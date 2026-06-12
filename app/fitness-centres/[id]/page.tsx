'use client';

import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Users, Award, Zap, ArrowLeft, Loader, AlertCircle } from 'lucide-react';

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

export default function FitnessCentreDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [centre, setCentre] = useState<FitnessCentre | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadCentre();
    }
  }, [id]);

  const loadCentre = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/fitness-centre?id=${id}`);
      const data = await res.json();
      if (data.success && data.centre) {
        setCentre(data.centre);
      } else {
        setError('Fitness centre not found');
      }
    } catch (err) {
      setError('Error loading fitness centre details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '100vh', paddingTop: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', color: '#7C3AED', fontWeight: 700 }}>
            <Loader size={32} style={{ animation: 'spin 1s linear infinite', margin: '0 auto 16px' }} />
            <p>Loading fitness centre details...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !centre) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '100vh', paddingTop: 120 }}>
          <div style={{ maxWidth: 600, margin: '0 auto', padding: 20, textAlign: 'center' }}>
            <AlertCircle size={48} style={{ color: '#EF4444', marginBottom: 16, margin: '0 auto 16px' }} />
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Centre Not Found</h1>
            <p style={{ color: '#94A3B8', marginBottom: 24, fontSize: 15 }}>
              {error || 'The fitness centre you are looking for does not exist or has been removed.'}
            </p>
            <Link href="/fitness-centres" style={{ textDecoration: 'none' }}>
              <button style={backButtonStyle}>
                <ArrowLeft size={18} /> Back to Fitness Centres
              </button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main style={{ minHeight: '100vh', paddingTop: 80 }}>
        {/* Back Button */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px', paddingTop: 30 }}>
          <Link href="/fitness-centres" style={{ textDecoration: 'none' }}>
            <button style={backButtonStyle}>
              <ArrowLeft size={18} /> Back to Centres
            </button>
          </Link>
        </div>

        {/* Hero Image */}
        {centre.image && (
          <div
            style={{
              height: 400,
              backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url(${centre.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              marginBottom: 40,
              position: 'relative',
            }}
          >
            <div style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(0,0,0,0.7)', padding: '8px 16px', borderRadius: 20, fontSize: 12, fontWeight: 700, color: '#06B6D4' }}>
              {centre.centreType}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', marginBottom: 60 }}>
          {/* Header */}
          <div style={{ marginBottom: 40 }}>
            <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 12 }}>{centre.centreName}</h1>
            <p style={{ color: '#94A3B8', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
              <MapPin size={18} color="#EF4444" />
              {centre.location}
            </p>
            <p style={{ color: '#CBD5E1', fontSize: 16, lineHeight: 1.8, maxWidth: 700 }}>
              {centre.description}
            </p>
          </div>

          {/* Two Column Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 40, marginBottom: 60 }}>
            {/* Left Column */}
            <div>
              {/* Contact Information */}
              <section style={sectionStyle}>
                <h2 style={sectionTitleStyle}>📍 Contact Information</h2>
                <div style={{ display: 'grid', gap: 16 }}>
                  <div style={infoBoxStyle}>
                    <Phone size={20} color="#10B981" />
                    <div>
                      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Phone</div>
                      <a href={`tel:${centre.phone}`} style={{ fontSize: 16, fontWeight: 700, color: '#06B6D4', textDecoration: 'none' }}>
                        {centre.phone}
                      </a>
                    </div>
                  </div>
                  <div style={infoBoxStyle}>
                    <Mail size={20} color="#A78BFA" />
                    <div>
                      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Email</div>
                      <a href={`mailto:${centre.email}`} style={{ fontSize: 16, fontWeight: 700, color: '#06B6D4', textDecoration: 'none' }}>
                        {centre.email}
                      </a>
                    </div>
                  </div>
                  <div style={infoBoxStyle}>
                    <MapPin size={20} color="#EF4444" />
                    <div>
                      <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 4 }}>Full Address</div>
                      <div style={{ fontSize: 16, fontWeight: 700 }}>{centre.address}</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Working Hours */}
              <section style={sectionStyle}>
                <h2 style={sectionTitleStyle}>⏰ Working Hours</h2>
                <div style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.1))', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: 12, padding: 20 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span style={{ fontSize: 18 }}>🕐</span>
                    <span>{centre.workingHours.open}</span>
                    <span style={{ color: '#94A3B8' }}>to</span>
                    <span style={{ fontSize: 18 }}>🕘</span>
                    <span>{centre.workingHours.close}</span>
                  </div>
                </div>
              </section>

              {/* Programs */}
              {centre.programs.length > 0 && (
                <section style={sectionStyle}>
                  <h2 style={sectionTitleStyle}>💪 Available Programs</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12 }}>
                    {centre.programs.map((prog, idx) => (
                      <div key={idx} style={programCardStyle}>
                        <Zap size={16} color="#F59E0B" style={{ marginBottom: 6 }} />
                        <div style={{ fontWeight: 700, fontSize: 14, textAlign: 'center' }}>{prog}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Facilities */}
              {centre.facilities.length > 0 && (
                <section style={sectionStyle}>
                  <h2 style={sectionTitleStyle}>🏢 Facilities</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                    {centre.facilities.map((facility, idx) => (
                      <div key={idx} style={facilityItemStyle}>
                        <span style={{ marginRight: 8 }}>✓</span>
                        {facility}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Trainers */}
              {centre.trainers.length > 0 && (
                <section style={sectionStyle}>
                  <h2 style={sectionTitleStyle}><Users size={18} style={{ display: 'inline', marginRight: 6 }} />Trainers & Instructors</h2>
                  <div style={{ display: 'grid', gap: 12 }}>
                    {centre.trainers.map((trainer, idx) => (
                      trainer.name && (
                        <div key={idx} style={trainerCardStyle}>
                          <Award size={18} color="#A78BFA" />
                          <div>
                            <div style={{ fontWeight: 700, marginBottom: 4 }}>{trainer.name}</div>
                            <div style={{ fontSize: 13, color: '#94A3B8' }}>
                              Specialty: {trainer.specialty || 'General Fitness'}
                            </div>
                          </div>
                        </div>
                      )
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Column - Membership Plans */}
            {centre.membershipPlans.length > 0 && (
              <div>
                <div style={{ position: 'sticky', top: 100 }}>
                  <h2 style={sectionTitleStyle}>💳 Membership Plans</h2>
                  <div style={{ display: 'grid', gap: 16 }}>
                    {centre.membershipPlans.map((plan, idx) => (
                      plan.name && (
                        <div key={idx} style={membershipPlanStyle}>
                          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{plan.name}</div>
                          <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 12 }}>{plan.duration}</div>
                          <div style={{ fontSize: 28, fontWeight: 800, color: '#06B6D4', marginBottom: 12 }}>
                            ₹{plan.price}
                          </div>
                          <button style={choosePlanButtonStyle(idx)}>
                            Select Plan
                          </button>
                        </div>
                      )
                    ))}
                  </div>

                  {/* CTA */}
                  <div style={{ marginTop: 24, padding: 16, background: 'rgba(124, 58, 237, 0.1)', border: '1px solid rgba(124, 58, 237, 0.2)', borderRadius: 12 }}>
                    <p style={{ fontSize: 12, color: '#D8B4FE', marginBottom: 12 }}>
                      Interested in joining? Get in touch with the centre directly.
                    </p>
                    <a href={`tel:${centre.phone}`} style={{ textDecoration: 'none' }}>
                      <button style={contactButtonStyle}>
                        <Phone size={16} /> Call Now
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Related Centres */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 40 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>
              Explore Other Fitness Centres
            </h2>
            <Link href="/fitness-centres" style={{ textDecoration: 'none' }}>
              <button style={exploreCentresButtonStyle}>
                Browse All Centres
              </button>
            </Link>
          </div>
        </div>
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
const backButtonStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 16px',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 10,
  color: 'white',
  fontWeight: 600,
  fontSize: 14,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};

const sectionStyle: React.CSSProperties = {
  marginBottom: 40,
  paddingBottom: 40,
  borderBottom: '1px solid rgba(255,255,255,0.08)',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 800,
  marginBottom: 20,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
};

const infoBoxStyle: React.CSSProperties = {
  display: 'flex',
  gap: 16,
  padding: 16,
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 12,
};

const programCardStyle: React.CSSProperties = {
  padding: 16,
  background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(236, 72, 153, 0.1))',
  border: '1px solid rgba(245, 158, 11, 0.2)',
  borderRadius: 12,
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8,
};

const facilityItemStyle: React.CSSProperties = {
  padding: 12,
  background: 'rgba(16, 185, 129, 0.1)',
  border: '1px solid rgba(16, 185, 129, 0.2)',
  borderRadius: 10,
  fontSize: 14,
  color: '#6EE7B7',
};

const trainerCardStyle: React.CSSProperties = {
  display: 'flex',
  gap: 14,
  padding: 14,
  background: 'rgba(167, 139, 250, 0.1)',
  border: '1px solid rgba(167, 139, 250, 0.2)',
  borderRadius: 12,
};

const membershipPlanStyle: React.CSSProperties = {
  padding: 20,
  background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(124, 58, 237, 0.08))',
  border: '1px solid rgba(6, 182, 212, 0.2)',
  borderRadius: 14,
};

const choosePlanButtonStyle = (idx: number): React.CSSProperties => ({
  width: '100%',
  padding: '12px',
  background: idx === 0 ? 'linear-gradient(135deg, #06B6D4, #7C3AED)' : 'rgba(255,255,255,0.1)',
  border: idx === 0 ? 'none' : '1px solid rgba(255,255,255,0.2)',
  color: 'white',
  borderRadius: 10,
  fontWeight: 700,
  cursor: 'pointer',
  fontSize: 13,
});

const contactButtonStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
  border: 'none',
  color: 'white',
  borderRadius: 10,
  fontWeight: 700,
  fontSize: 13,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
};

const exploreCentresButtonStyle: React.CSSProperties = {
  padding: '14px 32px',
  background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
  border: 'none',
  color: 'white',
  borderRadius: 12,
  fontWeight: 700,
  fontSize: 15,
  cursor: 'pointer',
};
