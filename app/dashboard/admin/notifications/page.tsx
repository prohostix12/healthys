/*
  Admin Notifications Page
  Shows pending service submissions as notifications for the admin.
  Uses glassmorphism styling and subtle animations for a premium look.
*/
'use client';

import { useEffect, useState } from 'react';
import { Bell, RefreshCw } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Notification {
  _id: string;
  serviceId: string;
  title: string; // service name
  type: string; // service type
  createdAt: string;
}

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/notifications?type=service&status=Pending');
      if (!res.ok) throw new Error('Failed to fetch notifications');
      const data = await res.json();
      setNotifications(data.notifications ?? []);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Error loading notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center gap-2">
          <Bell className="w-5 h-5" /> Admin Notifications
        </h1>
        <button
          onClick={fetchNotifications}
          className="flex items-center gap-2 bg-white bg-opacity-10 backdrop-blur-lg px-4 py-2 rounded-full hover:bg-opacity-20 transition"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </header>

      <div className="glass rounded-xl overflow-hidden shadow-lg">
        {loading ? (
          <p className="p-4 text-center text-gray-400">Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <p className="p-4 text-center text-gray-400">No pending notifications 🎉</p>
        ) : (
          <ul className="divide-y divide-white divide-opacity-10">
            {notifications.map((n) => (
              <li key={n._id} className="p-4 flex justify-between items-center hover:bg-white hover:bg-opacity-5 transition">
                <div className="flex flex-col">
                  <span className="font-medium text-gray-100">{n.title}</span>
                  <span className="text-sm text-gray-400">{n.type} • {new Date(n.createdAt).toLocaleDateString()}</span>
                </div>
                <a
                  href="/dashboard/admin/services"
                  className="text-indigo-400 hover:underline text-sm"
                >
                  Review
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
