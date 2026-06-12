'use client';
import { useState, useEffect } from 'react';
import { Award, Sparkles, Eye, Plus, X, Star, Calendar, ShieldAlert } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

export default function TrainerProfilePage() {
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [exp, setExp] = useState('');
  const [rating, setRating] = useState(4.8);
  const [clients, setClients] = useState(15);
  const [color, setColor] = useState('#7C3AED');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Helper to extract JWT details on client
  const getOwnerId = () => {
    if (typeof document === 'undefined') return '64d1f278eb072e9a68000006'; // fallback trainer ID
    const match = document.cookie.match(/(^| )healthiys-token=([^;]*)/);
    if (!match) return '64d1f278eb072e9a68000006';
    try {
      const payload = match[2].split('.')[1];
      const parsed = JSON.parse(atob(payload));
      return parsed.id || '64d1f278eb072e9a68000006';
    } catch {
      return '64d1f278eb072e9a68000006';
    }
  };

  useEffect(() => {
    const ownerId = getOwnerId();
    fetch(`/api/trainers?ownerId=${ownerId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.trainer) {
          const t = data.trainer;
          setName(t.name || '');
          setSpecialty(t.specialty || '');
          setExp(t.exp || '');
          setRating(t.rating || 4.8);
          setClients(t.clients || 0);
          setColor(t.color || '#7C3AED');
          setTags(t.tags || []);
          setImage(t.image || '');
        } else {
          // Initialize defaults from JWT if possible
          if (typeof document !== 'undefined') {
            const match = document.cookie.match(/(^| )healthiys-token=([^;]*)/);
            if (match) {
              try {
                const payload = match[2].split('.')[1];
                const parsed = JSON.parse(atob(payload));
                if (parsed.name) setName(parsed.name);
              } catch (_) {}
            }
          }
          if (!specialty) setSpecialty('Strength & Conditioning');
          if (!exp) setExp('5 years');
          if (!image) setImage('https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400');
          if (tags.length === 0) setTags(['Weight Training', 'HIIT']);
        }
      })
      .catch((err) => {
        console.error('Error fetching trainer details:', err);
        toast.error('Failed to load profile details');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !specialty || !exp) {
      toast.error('Name, Specialty, and Experience are required');
      return;
    }

    setSaving(true);
    const ownerId = getOwnerId();

    try {
      const res = await fetch('/api/trainers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerId,
          name,
          specialty,
          exp,
          rating,
          clients,
          color,
          tags,
          image: image || 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400'
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Trainer profile updated successfully!');
      } else {
        throw new Error(data.error || 'Failed to save');
      }
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong while saving');
    } finally {
      setSaving(false);
    }
  };

  const addTag = () => {
    if (!newTag.trim()) return;
    if (tags.includes(newTag.trim())) {
      toast.error('Tag already added');
      return;
    }
    setTags([...tags, newTag.trim()]);
    setNewTag('');
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const getAvatar = () => {
    return name ? name.charAt(0).toUpperCase() : 'T';
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center', color: '#7C3AED', fontWeight: 700 }}>
        Loading Trainer Profile...
      </div>
    );
  }

  return (
    <div>
      <Toaster position="top-right" />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>My Trainer Profile 🏅</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Customize your specialties, details, and cards displayed on the public page</p>
        </div>
        <div style={{ display: 'flex', gap: 10, background: 'rgba(124,58,237,0.1)', padding: '6px 16px', borderRadius: 20, border: '1px solid rgba(124,58,237,0.2)', fontSize: 13, color: '#7C3AED', fontWeight: 700 }}>
          <Sparkles size={16} /> Publicly Shared
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 24 }}>
        
        {/* Profile Configuration Form */}
        <form onSubmit={handleSave} className="glass" style={{ padding: 28, borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 12 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Trainer Card Settings</h3>
            <p style={{ color: '#94A3B8', fontSize: 12, margin: 0 }}>Configure personal details and specialties.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Full Name</label>
              <input 
                type="text" 
                placeholder="e.g. Vikram Sharma" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="input-glass" 
                required
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Specialty Title</label>
              <input 
                type="text" 
                placeholder="e.g. Strength & Conditioning" 
                value={specialty} 
                onChange={(e) => setSpecialty(e.target.value)} 
                className="input-glass" 
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Experience (Years)</label>
              <input 
                type="text" 
                placeholder="e.g. 8 years" 
                value={exp} 
                onChange={(e) => setExp(e.target.value)} 
                className="input-glass" 
                required
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Theme Accent Color</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input 
                  type="color" 
                  value={color} 
                  onChange={(e) => setColor(e.target.value)} 
                  style={{ width: 48, height: 48, border: 'none', borderRadius: 8, cursor: 'pointer', padding: 0, background: 'none' }}
                />
                <input 
                  type="text" 
                  value={color} 
                  onChange={(e) => setColor(e.target.value)} 
                  className="input-glass" 
                  placeholder="#7C3AED"
                  style={{ flex: 1 }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Initial Rating</label>
              <input 
                type="number" 
                step="0.1"
                min="1"
                max="5"
                value={rating} 
                onChange={(e) => setRating(parseFloat(e.target.value) || 4.8)} 
                className="input-glass" 
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Total Clients Count</label>
              <input 
                type="number" 
                value={clients} 
                onChange={(e) => setClients(parseInt(e.target.value) || 0)} 
                className="input-glass" 
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Profile Image URL</label>
            <input 
              type="text" 
              placeholder="e.g. https://images.unsplash.com/..." 
              value={image} 
              onChange={(e) => setImage(e.target.value)} 
              className="input-glass" 
            />
          </div>

          {/* Tags / Sub-Specialties Section */}
          <div>
            <label style={{ fontSize: 12, color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 6 }}>Specialty Tags / Subskills</label>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input 
                type="text" 
                placeholder="e.g. HIIT, Pilates, Powerlifting, Hatha Yoga" 
                value={newTag} 
                onChange={(e) => setNewTag(e.target.value)} 
                className="input-glass"
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
              />
              <button 
                type="button" 
                onClick={addTag} 
                className="btn-primary" 
                style={{ width: 'auto', padding: '0 20px', borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}
              >
                <Plus size={16} /> Add
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tags.length === 0 ? (
                <div style={{ fontSize: 13, color: '#64748B', fontStyle: 'italic', padding: '4px 0' }}>
                  No tags added yet. Add skills or tags above.
                </div>
              ) : (
                tags.map((tag) => (
                  <span 
                    key={tag} 
                    style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: 6, 
                      padding: '6px 12px', 
                      borderRadius: 20, 
                      background: `${color}15`, 
                      border: `1px solid ${color}30`, 
                      color: color, 
                      fontSize: 12,
                      fontWeight: 600 
                    }}
                  >
                    {tag}
                    <X 
                      size={13} 
                      onClick={() => removeTag(tag)} 
                      style={{ cursor: 'pointer', opacity: 0.7 }} 
                    />
                  </span>
                ))
              )}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={saving} 
            className="btn-primary" 
            style={{ marginTop: 12, padding: '14px', fontSize: 14, fontWeight: 700 }}
          >
            <span>{saving ? 'Updating Profile...' : 'Save Profile Details'}</span>
          </button>
        </form>

        {/* Real-time Preview Card */}
        <div>
          <div className="glass" style={{ padding: 24, borderRadius: 20, position: 'sticky', top: 32 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Eye size={18} color="#7C3AED" /> Frontend Card Preview
            </h3>
            
            {/* The Preview Card */}
            <div style={{ 
              background: '#fff', 
              borderRadius: 24, 
              overflow: 'hidden', 
              boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
              border: '1px solid rgba(124,58,237,0.08)',
              color: '#1E1B4B'
            }}>
              {/* Image */}
              <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                <img 
                  src={image || 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400'} 
                  alt={name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${color}60, transparent)` }} />
              </div>
              
              {/* Content */}
              <div style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: `linear-gradient(135deg,${color},${color}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: '#fff', flexShrink: 0 }}>
                    {getAvatar()}
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 3, color: '#1E1B4B' }}>{name || 'Trainer Name'}</h3>
                    <div style={{ fontSize: 13, color: color, fontWeight: 600 }}>{specialty || 'Specialty Title'}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Star size={14} color="#F59E0B" fill="#F59E0B" />
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#1E1B4B' }}>{rating}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Award size={14} color="#9CA3AF" />
                    <span style={{ fontSize: 13, color: '#6B7280' }}>{exp || '0 years'}</span>
                  </div>
                  <div style={{ fontSize: 13, color: '#6B7280' }}>{clients} clients</div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                  {tags.length === 0 ? (
                    <span style={{ color: '#9CA3AF', fontSize: 11, fontStyle: 'italic' }}>No tags specified</span>
                  ) : (
                    tags.map((tag) => (
                      <span key={tag} style={{ padding: '4px 12px', background: `${color}15`, color: color, borderRadius: 50, fontSize: 11, fontWeight: 700, border: `1px solid ${color}30` }}>{tag}</span>
                    ))
                  )}
                </div>

                <button style={{ width: '100%', padding: '12px', borderRadius: 12, border: 'none', cursor: 'default', background: `linear-gradient(135deg,${color},${color}cc)`, color: 'white', fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <Calendar size={14} /> Book Session
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 20, padding: 12, background: 'rgba(124,58,237,0.05)', border: '1px solid rgba(124,58,237,0.15)', borderRadius: 12, fontSize: 12, color: '#475569' }}>
              <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 2, color: '#7C3AED' }} />
              <div>
                <strong>Info:</strong> Once saved, this card is dynamically generated and listed in the public trainers directory.
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
