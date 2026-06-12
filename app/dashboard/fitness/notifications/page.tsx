'use client';

import { useEffect, useState } from 'react';
import { Bell, CheckCheck, RefreshCw, Info, AlertCircle, CheckCircle } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

interface Notification {
  _id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export default function ServicePanelNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/notifications/mine');
      const data = await res.json();
      if (res.ok) setNotifications(data.notifications ?? []);
      else toast.error(data.error || 'Failed to load notifications');
    } catch {
      toast.error('Network error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotifications(); }, []);

  const markRead = async (id: string) => {
    try {
      await fetch('/api/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isRead: true }),
      });
      setNotifications(prev =>
        prev.map(n => n._id === id ? { ...n, isRead: true } : n)
      );
    } catch {
      toast.error('Failed to mark read');
    }
  };

  const markAllRead = async () => {
    const unread = notifications.filter(n => !n.isRead);
    await Promise.all(unread.map(n => markRead(n._id)));
    toast.success('All marked as read');
  };

  const notifIcon = (type: string, title: string) => {
    if (title.toLowerCase().includes('approved')) return <CheckCircle size={18} color="#10B981" />;
    if (title.toLowerCase().includes('rejected')) return <AlertCircle size={18} color="#EF4444" />;
    return <Info size={18} color="#7C3AED" />;
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div>
      <Toaster position="top-center" />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1E1B4B', margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Bell size={22} color="#7C3AED" /> Notifications
            {unreadCount > 0 && (
              <span style={{ background: 'linear-gradient(135deg,#7C3AED,#EC4899)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '2px 10px', borderRadius: 50 }}>
                {unreadCount} new
              </span>
            )}
          </h1>
          <p style={{ color: '#6B7280', fontSize: 13, margin: '4px 0 0' }}>Updates about your service submissions</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {unreadCount > 0 && (
            <button onClick={markAllRead}
              style={{ padding: '9px 16px', borderRadius: 10, border: '2px solid rgba(124,58,237,0.2)', background: 'rgba(124,58,237,0.06)', color: '#7C3AED', fontWeight: 600, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCheck size={15} /> Mark All Read
            </button>
          )}
          <button onClick={fetchNotifications}
            style={{ padding: '9px 14px', borderRadius: 10, border: '2px solid rgba(124,58,237,0.15)', background: '#fff', color: '#7C3AED', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: 60, color: '#94A3B8' }}>Loading notifications...</div>
      )}

      {!loading && notifications.length === 0 && (
        <div className="white-card" style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 14 }}>🔔</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1E1B4B', marginBottom: 8 }}>All caught up!</h3>
          <p style={{ color: '#6B7280' }}>No notifications yet. We'll notify you when the admin reviews your service.</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {notifications.map(n => (
          <div key={n._id} className="white-card"
            style={{ padding: '18px 24px', display: 'flex', alignItems: 'flex-start', gap: 16, opacity: n.isRead ? 0.7 : 1, transition: 'opacity 0.3s', borderLeft: n.isRead ? '3px solid transparent' : '3px solid #7C3AED' }}>
            {/* Icon */}
            <div style={{ width: 40, height: 40, borderRadius: 12, background: n.title.toLowerCase().includes('approved') ? 'rgba(16,185,129,0.1)' : n.title.toLowerCase().includes('rejected') ? 'rgba(239,68,68,0.1)' : 'rgba(124,58,237,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {notifIcon(n.type, n.title)}
            </div>

            {/* Content */}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1E1B4B', margin: 0 }}>{n.title}</h3>
                <span style={{ fontSize: 11, color: '#94A3B8', flexShrink: 0, marginLeft: 12 }}>
                  {new Date(n.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>{n.message}</p>
            </div>

            {/* Mark read button */}
            {!n.isRead && (
              <button onClick={() => markRead(n._id)}
                style={{ padding: '6px 12px', borderRadius: 8, border: '1px solid rgba(124,58,237,0.2)', background: 'rgba(124,58,237,0.06)', color: '#7C3AED', cursor: 'pointer', fontSize: 12, fontWeight: 600, flexShrink: 0 }}>
                Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
