'use client';
import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import Link from 'next/link';

export default function PartnerLocations() {
  const [centres, setCentres] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch both Active and Approved centres so admin-created (Active) and
    // platform-approved (Approved) centres all appear here.
    Promise.all([
      fetch('/api/fitness-centre?status=Active', { cache: 'no-store' }).then((r) => r.json()),
      fetch('/api/fitness-centre?status=Approved', { cache: 'no-store' }).then((r) => r.json()),
    ])
      .then(([activeData, approvedData]) => {
        const active = (activeData.success && activeData.centres) ? activeData.centres : [];
        const approved = (approvedData.success && approvedData.centres) ? approvedData.centres : [];
        // Merge and deduplicate by _id
        const seen = new Set<string>();
        const merged: any[] = [];
        for (const c of [...active, ...approved]) {
          if (!seen.has(c._id)) { seen.add(c._id); merged.push(c); }
        }
        setCentres(merged);
      })
      .catch((err) => console.error('Failed to fetch fitness centres:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section style={{ padding: '80px 20px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div style={{ display: 'inline-flex', marginBottom: 16, background: 'rgba(6,182,212,0.1)', color: '#06B6D4', padding: '6px 16px', borderRadius: 20, fontWeight: 700, fontSize: 13, border: '1px solid rgba(6,182,212,0.2)' }}>
          Partner Locations
        </div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1E1B4B', marginBottom: 12 }}>
          Find a <span style={{ background: 'linear-gradient(135deg,#06B6D4,#7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Fitness Centre</span> Near You
        </h2>
        <p style={{ color: '#6B7280', fontSize: 17, maxWidth: 500, margin: '0 auto' }}>Explore our network of certified fitness centres and their unique services.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>Loading fitness centres...</div>
      ) : centres.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>No fitness centres found. Check back later!</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 30 }}>
          {centres.map((centre) => {
            // Support both old field names (name/type/services) and current model fields
            // (centreName/centreType/programs) so legacy and new records both render.
            const displayName = centre.centreName || centre.name || '';
            const displayType = centre.centreType || centre.type || 'Gym';
            const displayLocation = centre.location || '';
            const displayPrograms: string[] = centre.programs?.length
              ? centre.programs
              : centre.services?.length
                ? centre.services
                : centre.facilities?.length
                  ? centre.facilities
                  : [];
            const displayImage = centre.image || '';

            return (
              <Link
                key={centre._id}
                href={`/fitness-centres/${centre._id}`}
                style={{ textDecoration: 'none' }}
              >
                <div style={{
                  background: '#18122B', borderRadius: 16, overflow: 'hidden',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', flexDirection: 'column', cursor: 'pointer',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.5)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.4)'; }}
                >
                  <div style={{
                    height: 180,
                    width: '100%',
                    background: displayImage
                      ? `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.6)), url(${displayImage})`
                      : 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative',
                  }}>
                    <span style={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      background: displayType.toLowerCase().includes('yoga')
                        ? 'linear-gradient(135deg, #A78BFA, #7C3AED)'
                        : displayType.toLowerCase().includes('zumba')
                          ? 'linear-gradient(135deg, #EC4899, #D946EF)'
                          : 'linear-gradient(135deg, #06B6D4, #7C3AED)',
                      color: 'white',
                      fontSize: 11,
                      fontWeight: 800,
                      padding: '4px 12px',
                      borderRadius: 20,
                    }}>
                      {displayType.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ fontSize: 18, fontWeight: 800, color: 'white', marginBottom: 6 }}>
                      {displayName}
                    </h4>
                    <p style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#94A3B8', fontSize: 12, marginBottom: 16 }}>
                      <MapPin size={14} color="#EF4444" /> {displayLocation}
                    </p>

                    <div style={{ flex: 1 }}>
                      <h5 style={{ fontSize: 12, fontWeight: 700, color: '#A78BFA', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
                        Offered Services & Amenities
                      </h5>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {displayPrograms.length > 0 ? (
                          displayPrograms.slice(0, 5).map((item: string, idx: number) => (
                            <span key={idx} style={{
                              padding: '3px 8px',
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              color: '#E2E8F0',
                              fontSize: 11,
                              borderRadius: 6,
                            }}>
                              {item}
                            </span>
                          ))
                        ) : (
                          <span style={{ color: '#475569', fontSize: 12, fontStyle: 'italic' }}>No specific services listed</span>
                        )}
                      </div>
                    </div>

                    <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 13,
                        fontWeight: 700,
                        color: '#06B6D4',
                      }}>
                        View Full Details →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
