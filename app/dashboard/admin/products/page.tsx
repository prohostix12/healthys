'use client';
import { useEffect, useState } from 'react';
import {
  Package, Plus, Search, Edit, Trash2,
  Check, X, ToggleLeft, ToggleRight, AlertCircle,
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import ImageUploadField from '@/components/ImageUploadField/ImageUploadField';

/* ── Types ────────────────────────────────────────────────── */
interface Product {
  _id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  price: number;
  stock: number;
  badge: string;
  color: string;
  rating: number;
  reviews: number;
  isActive: boolean;
}

const CATEGORIES = ['Nutrition', 'Supplements', 'Equipment', 'Medical', 'Wearables'];
const BADGE_OPTIONS = ['', 'Best Seller', 'New', 'Organic', 'Sale', 'Hot', 'Limited'];
const COLORS = ['#7C3AED', '#EC4899', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#94A3B8', '#8B5CF6'];

const emptyProduct = {
  name: '', description: '', image: '', category: 'Supplements',
  price: 0, stock: 0, badge: '', color: '#7C3AED', rating: 4.5, reviews: 0, isActive: true,
};

/* ── Styles ───────────────────────────────────────────────── */
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', borderRadius: 10,
  border: '1px solid rgba(148,163,184,0.24)',
  background: 'rgba(15,23,42,0.9)', color: 'white',
  fontSize: 13, fontFamily: 'inherit', outline: 'none',
};
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6, color: '#E2E8F0',
};
const btnPrimary: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 18px',
  borderRadius: 10, border: 'none', cursor: 'pointer',
  background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff', fontWeight: 700, fontSize: 13,
};
const btnSecondary: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 14px',
  borderRadius: 10, border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.05)', color: '#fff', fontWeight: 600, fontSize: 12, cursor: 'pointer',
};

/* ── Component ────────────────────────────────────────────── */
export default function AdminProductsPage() {
  const [products, setProducts]   = useState<Product[]>([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [showForm, setShowForm]   = useState(false);
  const [editId, setEditId]       = useState<string | null>(null);
  const [form, setForm]           = useState({ ...emptyProduct });

  const up = (k: string, v: unknown) => setForm(f => ({ ...f, [k]: v }));

  /* ── Load ── */
  const load = async () => {
    setLoading(true);
    try {
      const res  = await fetch('/api/products?all=true');
      const data = await res.json();
      if (data.success) setProducts(data.products ?? []);
    } catch { toast.error('Failed to load products'); }
    finally  { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  /* ── Submit ── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.category || form.price === undefined) {
      toast.error('Name, category and price are required'); return;
    }
    try {
      const body   = editId ? { _id: editId, ...form } : form;
      const method = editId ? 'PUT' : 'POST';
      const res    = await fetch('/api/products', {
        method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Save failed'); return; }
      toast.success(editId ? 'Product updated' : 'Product created');
      setShowForm(false); setEditId(null); setForm({ ...emptyProduct });
      await load();
    } catch { toast.error('Network error'); }
  };

  /* ── Delete ── */
  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: 'DELETE' });
      if (res.ok) { toast.success('Deleted'); await load(); }
      else { const d = await res.json(); toast.error(d.error || 'Delete failed'); }
    } catch { toast.error('Network error'); }
  };

  /* ── Toggle active ── */
  const toggleActive = async (p: Product) => {
    try {
      const res = await fetch('/api/products', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: p._id, isActive: !p.isActive }),
      });
      if (res.ok) { toast.success(p.isActive ? 'Deactivated' : 'Activated'); await load(); }
    } catch { toast.error('Network error'); }
  };

  /* ── Edit prefill ── */
  const startEdit = (p: Product) => {
    setForm({ name: p.name, description: p.description || '', image: p.image || '', category: p.category, price: p.price, stock: p.stock, badge: p.badge || '', color: p.color || '#7C3AED', rating: p.rating || 4.5, reviews: p.reviews || 0, isActive: p.isActive });
    setEditId(p._id); setShowForm(true);
    setTimeout(() => document.getElementById('product-form')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  /* ── Stock status helper ── */
  const stockStatus = (stock: number) => {
    if (stock === 0)  return { label: 'out-of-stock', bg: 'rgba(239,68,68,0.12)',   color: '#FCA5A5' };
    if (stock < 10)   return { label: 'low-stock',    bg: 'rgba(245,158,11,0.12)',  color: '#FCD34D' };
    return              { label: 'in-stock',     bg: 'rgba(16,185,129,0.12)',  color: '#6EE7B7' };
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Toaster />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Products 📦</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Manage shop products and inventory</p>
        </div>
        <button style={btnPrimary} onClick={() => { setForm({ ...emptyProduct }); setEditId(null); setShowForm(!showForm); }}>
          <Plus size={16} /> {showForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {/* ── Form ── */}
      {showForm && (
        <div id="product-form" style={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: 24, marginBottom: 28, backdropFilter: 'blur(12px)' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: '#E2E8F0' }}>
            {editId ? '✏️ Edit Product' : '➕ New Product'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16, marginBottom: 16 }}>
              {/* Name */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Product Name *</label>
                <input style={inputStyle} value={form.name} onChange={e => up('name', e.target.value)} placeholder="e.g. Whey Protein 1kg" />
              </div>
              {/* Category */}
              <div>
                <label style={labelStyle}>Category *</label>
                <select style={inputStyle} value={form.category} onChange={e => up('category', e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              {/* Price */}
              <div>
                <label style={labelStyle}>Price (₹) *</label>
                <input type="number" min="0" style={inputStyle} value={form.price} onChange={e => up('price', Number(e.target.value))} placeholder="e.g. 1499" />
              </div>
              {/* Stock */}
              <div>
                <label style={labelStyle}>Stock Quantity</label>
                <input type="number" min="0" style={inputStyle} value={form.stock} onChange={e => up('stock', Number(e.target.value))} placeholder="e.g. 100" />
              </div>
              {/* Badge */}
              <div>
                <label style={labelStyle}>Badge</label>
                <select style={inputStyle} value={form.badge} onChange={e => up('badge', e.target.value)}>
                  {BADGE_OPTIONS.map(b => <option key={b} value={b}>{b || '— None —'}</option>)}
                </select>
              </div>
              {/* Rating */}
              <div>
                <label style={labelStyle}>Rating (0–5)</label>
                <input type="number" min="0" max="5" step="0.1" style={inputStyle} value={form.rating} onChange={e => up('rating', Number(e.target.value))} />
              </div>
              {/* Reviews */}
              <div>
                <label style={labelStyle}>Review Count</label>
                <input type="number" min="0" style={inputStyle} value={form.reviews} onChange={e => up('reviews', Number(e.target.value))} />
              </div>
              {/* Colour */}
              <div>
                <label style={labelStyle}>Accent Colour</label>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  {COLORS.map(c => (
                    <button key={c} type="button" onClick={() => up('color', c)}
                      style={{ width: 28, height: 28, borderRadius: '50%', background: c, border: form.color === c ? '3px solid #fff' : '2px solid transparent', cursor: 'pointer', transition: 'transform 0.15s', transform: form.color === c ? 'scale(1.25)' : 'scale(1)' }} />
                  ))}
                  <input style={{ ...inputStyle, width: 110 }} value={form.color} onChange={e => up('color', e.target.value)} placeholder="#hex" />
                </div>
              </div>
              {/* Active */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <label style={{ ...labelStyle, margin: 0 }}>Visible on shop</label>
                <button type="button" onClick={() => up('isActive', !form.isActive)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}>
                  {form.isActive ? <ToggleRight size={30} color="#10B981" /> : <ToggleLeft size={30} color="#94A3B8" />}
                </button>
                <span style={{ fontSize: 12, color: form.isActive ? '#10B981' : '#94A3B8', fontWeight: 600 }}>{form.isActive ? 'Active' : 'Hidden'}</span>
              </div>
              {/* Description */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Description</label>
                <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.description} onChange={e => up('description', e.target.value)} placeholder="Product description…" />
              </div>
              {/* Image */}
              <div style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField label="Product Image" value={form.image} onChange={url => up('image', url)} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button type="submit" style={btnPrimary}><Check size={16} /> {editId ? 'Update Product' : 'Create Product'}</button>
              <button type="button" style={btnSecondary} onClick={() => { setShowForm(false); setEditId(null); setForm({ ...emptyProduct }); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 24 }}>
        <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
        <input placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)}
          style={{ ...inputStyle, paddingLeft: 40 }} />
      </div>

      {/* ── Table ── */}
      {loading && <p style={{ color: '#A78BFA' }}>Loading products…</p>}

      {!loading && filteredProducts.length === 0 && (
        <div style={{ textAlign: 'center', padding: 48, background: 'rgba(255,255,255,0.03)', borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', color: '#94A3B8' }}>
          <AlertCircle size={32} style={{ marginBottom: 12, opacity: 0.6 }} />
          <p>No products found. Create one to display it in the shop.</p>
        </div>
      )}

      {!loading && filteredProducts.length > 0 && (
        <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {['Product', 'Category', 'Price', 'Stock', 'Status', 'Visible', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(p => {
                const ss = stockStatus(p.stock);
                return (
                  <tr key={p._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', opacity: p.isActive ? 1 : 0.5 }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {p.image
                          ? <img src={p.image} alt={p.name} style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
                          : <div style={{ width: 36, height: 36, borderRadius: 10, background: `${p.color || '#7C3AED'}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Package size={16} color={p.color || '#7C3AED'} /></div>
                        }
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</div>
                          {p.badge && <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 50, background: `${p.color || '#7C3AED'}22`, color: p.color || '#7C3AED', fontWeight: 700 }}>{p.badge}</span>}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: '#94A3B8' }}>{p.category}</td>
                    <td style={{ padding: '14px 16px', fontSize: 14, fontWeight: 700, color: p.color || '#E2E8F0' }}>₹{p.price}</td>
                    <td style={{ padding: '14px 16px', fontSize: 14 }}>{p.stock}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, fontWeight: 600, background: ss.bg, color: ss.color }}>{ss.label}</span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <button onClick={() => toggleActive(p)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                        {p.isActive ? <ToggleRight size={24} color="#10B981" /> : <ToggleLeft size={24} color="#94A3B8" />}
                      </button>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => startEdit(p)} style={{ background: 'rgba(124,58,237,0.15)', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, color: '#D8B4FE', fontSize: 12, fontWeight: 600 }}>
                          <Edit size={13} /> Edit
                        </button>
                        <button onClick={() => handleDelete(p._id)} style={{ background: 'rgba(239,68,68,0.15)', border: 'none', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, color: '#FCA5A5', fontSize: 12, fontWeight: 600 }}>
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
