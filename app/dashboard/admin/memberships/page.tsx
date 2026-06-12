'use client';
import { useEffect, useState } from 'react';
import {
  CreditCard, Users, TrendingUp, DollarSign,
  Plus, Edit, Trash2, Check, X, ToggleLeft, ToggleRight, AlertCircle,
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

/* ── Types ────────────────────────────────────────────────── */
interface Plan {
  _id: string;
  name: string;
  price: string;
  starLabel: string;
  starColor: string;
  features: string[];
  isActive: boolean;
  sortOrder: number;
}

const emptyPlan: Omit<Plan, '_id'> = {
  name: '', price: '', starLabel: '', starColor: '#CD7F32',
  features: [], isActive: true, sortOrder: 0,
};

/* ── Style constants (dark dashboard theme) ──────────────── */
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', borderRadius: 10,
  border: '1px solid rgba(148,163,184,0.24)',
  background: 'rgba(15,23,42,0.9)', color: 'white',
  fontSize: 13, fontFamily: 'inherit',
};
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6, color: '#E2E8F0',
};
const btnPrimary: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 18px',
  borderRadius: 10, border: 'none', cursor: 'pointer',
  background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff',
  fontWeight: 700, fontSize: 13,
};
const btnSecondary: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 14px',
  borderRadius: 10, border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.05)', color: '#fff', fontWeight: 600, fontSize: 12, cursor: 'pointer',
};
const btnDanger: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 12px',
  borderRadius: 8, border: '1px solid rgba(239,68,68,0.22)',
  background: 'rgba(239,68,68,0.12)', color: '#FCA5A5', cursor: 'pointer', fontSize: 12, fontWeight: 600,
};
const formBox: React.CSSProperties = {
  background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: 16, padding: 24, marginBottom: 24,
  backdropFilter: 'blur(12px)', boxShadow: '0 20px 50px rgba(15,23,42,0.25)',
};

/* ── Component ────────────────────────────────────────────── */
export default function AdminMembershipsPage() {
  const [plans, setPlans]         = useState<Plan[]>([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [editId, setEditId]       = useState<string | null>(null);
  const [form, setForm]           = useState({ ...emptyPlan });
  const [featureInput, setFeatureInput] = useState('');

  /* ── Load ── */
  const load = async () => {
    setLoading(true);
    try {
      const res  = await fetch('/api/memberships?all=true');
      const data = await res.json();
      if (data.success) setPlans(data.memberships ?? []);
    } catch { toast.error('Failed to load plans'); }
    finally  { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  /* ── Submit (create / update) ── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.starLabel) {
      toast.error('Name, price and tier label are required'); return;
    }

    // Auto-flush any pending feature that hasn't been added yet
    let finalFeatures = form.features;
    if (featureInput.trim()) {
      finalFeatures = [...form.features, featureInput.trim()];
      setFeatureInput('');
    }

    try {
      const payload = { ...form, features: finalFeatures };
      const body    = editId ? { _id: editId, ...payload } : payload;
      const method  = editId ? 'PUT' : 'POST';
      const res     = await fetch('/api/memberships', {
        method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Save failed'); return; }
      toast.success(editId ? 'Plan updated' : 'Plan created');
      setShowForm(false); setEditId(null); setForm({ ...emptyPlan }); setFeatureInput('');
      await load();
    } catch { toast.error('Network error'); }
  };

  /* ── Delete ── */
  const handleDelete = async (id: string) => {
    if (!confirm('Delete this plan permanently?')) return;
    try {
      const res = await fetch(`/api/memberships?id=${id}`, { method: 'DELETE' });
      if (res.ok) { toast.success('Deleted'); await load(); }
      else { const d = await res.json(); toast.error(d.error || 'Delete failed'); }
    } catch { toast.error('Network error'); }
  };

  /* ── Toggle active ── */
  const toggleActive = async (plan: Plan) => {
    try {
      const res = await fetch('/api/memberships', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: plan._id, isActive: !plan.isActive }),
      });
      if (res.ok) { toast.success(plan.isActive ? 'Plan deactivated' : 'Plan activated'); await load(); }
    } catch { toast.error('Network error'); }
  };

  /* ── Edit prefill ── */
  const startEdit = (p: Plan) => {
    setForm({ name: p.name, price: p.price, starLabel: p.starLabel, starColor: p.starColor, features: [...p.features], isActive: p.isActive, sortOrder: p.sortOrder });
    setEditId(p._id); setShowForm(true);
  };

  /* ── Feature helpers ── */
  const addFeature = () => {
    const t = featureInput.trim();
    if (t) { setForm(f => ({ ...f, features: [...f.features, t] })); setFeatureInput(''); }
  };
  const removeFeature = (i: number) => setForm(f => ({ ...f, features: f.features.filter((_, idx) => idx !== i) }));

  /* ── Summary stats ── */
  const activeCount = plans.filter(p => p.isActive).length;

  return (
    <div>
      <Toaster />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Membership Plans 💳</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Create and manage membership plans shown on the website</p>
        </div>
        <button style={btnPrimary} onClick={() => { setForm({ ...emptyPlan }); setEditId(null); setShowForm(!showForm); }}>
          <Plus size={18} /> {showForm ? 'Cancel' : 'Add Plan'}
        </button>
      </div>

      {/* Stats strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18, marginBottom: 28 }}>
        {[
          { icon: Users,      color: '#7C3AED', label: 'Total Plans',   value: plans.length.toString() },
          { icon: CreditCard, color: '#10B981', label: 'Active Plans',  value: activeCount.toString() },
          { icon: TrendingUp, color: '#F59E0B', label: 'Inactive',      value: (plans.length - activeCount).toString() },
          { icon: DollarSign, color: '#EC4899', label: 'Paid Plans',    value: plans.filter(p => p.price !== 'FREE' && p.price !== '$0').length.toString() },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="stat-card" style={{ textAlign: 'center' }}>
              <div style={{ width: 46, height: 46, borderRadius: 13, background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                <Icon size={20} color={s.color} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* ── Create / Edit Form ── */}
      {showForm && (
        <div style={formBox}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: '#E2E8F0' }}>
            {editId ? '✏️ Edit Plan' : '➕ New Membership Plan'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16, marginBottom: 16 }}>
              {/* Name */}
              <div>
                <label style={labelStyle}>Plan Name *</label>
                <input style={inputStyle} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Gold Plan" />
              </div>
              {/* Price */}
              <div>
                <label style={labelStyle}>Price *</label>
                <input style={inputStyle} value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder='e.g. $200 or FREE' />
              </div>
              {/* Star Label */}
              <div>
                <label style={labelStyle}>Tier Label *</label>
                <input style={inputStyle} value={form.starLabel} onChange={e => setForm(f => ({ ...f, starLabel: e.target.value }))} placeholder="e.g. GOLD" />
              </div>
              {/* Star / accent colour */}
              <div>
                <label style={labelStyle}>Accent Colour</label>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <input type="color" value={form.starColor} onChange={e => setForm(f => ({ ...f, starColor: e.target.value }))}
                    style={{ width: 46, height: 40, borderRadius: 8, border: '1px solid rgba(148,163,184,0.24)', cursor: 'pointer', background: 'transparent' }} />
                  <input style={{ ...inputStyle, flex: 1 }} value={form.starColor} onChange={e => setForm(f => ({ ...f, starColor: e.target.value }))} placeholder="#FFC107" />
                </div>
              </div>
              {/* Sort order */}
              <div>
                <label style={labelStyle}>Sort Order</label>
                <input type="number" style={inputStyle} value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: Number(e.target.value) }))} placeholder="0 = first" />
              </div>
              {/* Active toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 24 }}>
                <label style={{ ...labelStyle, margin: 0 }}>Active on website</label>
                <button type="button" onClick={() => setForm(f => ({ ...f, isActive: !f.isActive }))}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                  {form.isActive
                    ? <ToggleRight size={32} color="#10B981" />
                    : <ToggleLeft  size={32} color="#94A3B8" />
                  }
                </button>
                <span style={{ fontSize: 13, color: form.isActive ? '#10B981' : '#94A3B8', fontWeight: 600 }}>
                  {form.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>

            {/* Features */}
            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Features</label>
              <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                <input
                  style={{ ...inputStyle, flex: 1, borderColor: featureInput.trim() ? 'rgba(124,58,237,0.5)' : 'rgba(148,163,184,0.24)' }}
                  value={featureInput}
                  onChange={e => setFeatureInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addFeature(); } }}
                  placeholder="Type a feature and press Enter or click +"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  disabled={!featureInput.trim()}
                  style={{ ...btnSecondary, background: featureInput.trim() ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.05)', opacity: featureInput.trim() ? 1 : 0.5 }}
                >
                  <Plus size={16} /> Add
                </button>
              </div>
              {featureInput.trim() && (
                <p style={{ fontSize: 11, color: '#FBBF24', marginBottom: 8, marginTop: -4 }}>
                  ⚠️ Press Enter or click Add before saving — otherwise this feature will be auto-added on save.
                </p>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {form.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)' }}>
                    <span style={{ fontSize: 13, color: '#CBD5E1' }}>{f}</span>
                    <button type="button" onClick={() => removeFeature(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#FCA5A5', display: 'flex' }}><X size={14} /></button>
                  </div>
                ))}
                {form.features.length === 0 && (
                  <p style={{ fontSize: 12, color: '#475569', fontStyle: 'italic' }}>No features added yet.</p>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button type="submit" style={btnPrimary}><Check size={16} /> {editId ? 'Update Plan' : 'Create Plan'}</button>
              <button type="button" style={btnSecondary} onClick={() => { setShowForm(false); setEditId(null); setForm({ ...emptyPlan }); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* ── Plans List ── */}
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>All Plans ({plans.length})</h2>

      {loading && <p style={{ color: '#A78BFA' }}>Loading plans…</p>}

      {!loading && plans.length === 0 && (
        <div style={{ textAlign: 'center', padding: 48, background: 'rgba(255,255,255,0.03)', borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', color: '#94A3B8' }}>
          <AlertCircle size={32} style={{ marginBottom: 12, opacity: 0.6 }} />
          <p>No plans yet — create one to display it on the membership page.</p>
        </div>
      )}

      {!loading && plans.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: 18 }}>
          {plans.map(p => (
            <div key={p._id} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${p.isActive ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, padding: 20, backdropFilter: 'blur(10px)', opacity: p.isActive ? 1 : 0.6 }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${p.starColor}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 20 }}>⭐</span>
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: '#E2E8F0' }}>{p.name}</h3>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: p.starColor }}>{p.price}</span>
                    <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 50, background: `${p.starColor}22`, color: p.starColor, fontWeight: 700 }}>{p.starLabel}</span>
                  </div>
                </div>
                <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, fontWeight: 700, background: p.isActive ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)', color: p.isActive ? '#6EE7B7' : '#FCA5A5' }}>
                  {p.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              {/* Features preview */}
              <div style={{ marginBottom: 16 }}>
                {p.features.slice(0, 4).map((f, i) => (
                  <div key={i} style={{ fontSize: 12, color: '#94A3B8', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Check size={11} color="#10B981" /> {f}
                  </div>
                ))}
                {p.features.length > 4 && <div style={{ fontSize: 12, color: '#64748B' }}>+{p.features.length - 4} more…</div>}
                {p.features.length === 0 && <div style={{ fontSize: 12, color: '#64748B', fontStyle: 'italic' }}>No features added</div>}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ ...btnSecondary, flex: 1, justifyContent: 'center' }} onClick={() => startEdit(p)}>
                  <Edit size={13} /> Edit
                </button>
                <button onClick={() => toggleActive(p)}
                  style={{ ...btnSecondary, flex: 1, justifyContent: 'center', color: p.isActive ? '#FCD34D' : '#6EE7B7' }}>
                  {p.isActive ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                  {p.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button style={btnDanger} onClick={() => handleDelete(p._id)}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
