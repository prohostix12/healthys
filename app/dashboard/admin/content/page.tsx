'use client';
import { FileText, Plus, Edit, Trash2, Eye } from 'lucide-react';

const contentItems = [
  { id: 1, title: 'Welcome to Healthiys', type: 'Page', author: 'Admin', updated: 'Jun 1, 2026', status: 'published' },
  { id: 2, title: '10 Tips for Healthy Eating', type: 'Blog', author: 'Dr. Priya', updated: 'May 28, 2026', status: 'published' },
  { id: 3, title: 'Beginner Workout Guide', type: 'Blog', author: 'Rahul T.', updated: 'May 25, 2026', status: 'published' },
  { id: 4, title: 'Summer Fitness Challenge', type: 'Announcement', author: 'Admin', updated: 'Jun 3, 2026', status: 'draft' },
  { id: 5, title: 'Terms of Service', type: 'Page', author: 'Admin', updated: 'Apr 10, 2026', status: 'published' },
  { id: 6, title: 'Privacy Policy', type: 'Page', author: 'Admin', updated: 'Apr 10, 2026', status: 'published' },
];

export default function AdminContentPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Content Management 📝</h1>
          <p style={{ color: '#94A3B8', fontSize: 14 }}>Manage pages, blogs, and announcements</p>
        </div>
        <button className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Plus size={16} /> New Content</span>
        </button>
      </div>

      <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['Title', 'Type', 'Author', 'Last Updated', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {contentItems.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <FileText size={16} color="#7C3AED" />
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{c.title}</span>
                  </div>
                </td>
                <td style={{ padding: '14px 16px' }}><span className="badge badge-purple" style={{ fontSize: 11 }}>{c.type}</span></td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: '#94A3B8' }}>{c.author}</td>
                <td style={{ padding: '14px 16px', fontSize: 13, color: '#94A3B8' }}>{c.updated}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span className={`badge ${c.status === 'published' ? 'badge-green' : ''}`}
                    style={{ fontSize: 11, ...(c.status === 'draft' ? { background: 'rgba(245,158,11,0.15)', color: '#F59E0B' } : {}) }}>
                    {c.status}
                  </span>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{ background: 'rgba(16,185,129,0.15)', border: 'none', borderRadius: 8, padding: '6px 8px', cursor: 'pointer' }}><Eye size={14} color="#10B981" /></button>
                    <button style={{ background: 'rgba(124,58,237,0.15)', border: 'none', borderRadius: 8, padding: '6px 8px', cursor: 'pointer' }}><Edit size={14} color="#7C3AED" /></button>
                    <button style={{ background: 'rgba(239,68,68,0.15)', border: 'none', borderRadius: 8, padding: '6px 8px', cursor: 'pointer' }}><Trash2 size={14} color="#EF4444" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
