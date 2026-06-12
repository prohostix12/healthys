'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Eye, RefreshCw, X, Users, CreditCard, Box, MapPin } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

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
  adminId: string;
  createdAt: string;
}

export default function AdminApprovalsPage() {
  const [centres, setCentres] = useState<FitnessCentre[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<FitnessCentre | null>(null);

  const fetchPending = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/fitness-centre?status=Pending');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setCentres(data.centres || []);
    } catch (err: any) {
      toast.error(err.message || 'Error loading centres');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPending(); }, []);

  const handleDecision = async (id: string, status: 'Approved' | 'Rejected') => {
    if (!confirm(`Are you sure you want to ${status.toLowerCase()} this centre?`)) return;
    try {
      const res = await fetch(`/api/fitness-centre/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error(`Failed to update status`);
      toast.success(`Centre ${status}`);
      setCentres(prev => prev.filter(c => c._id !== id));
      if (selected?._id === id) setSelected(null);
    } catch (err: any) {
      toast.error(err.message || 'Action failed');
    }
  };

  return (
    <div className="p-6">
      <Toaster position="top-center" />
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
          Fitness Centre Approvals
        </h1>
        <button onClick={fetchPending} className="flex items-center gap-2 bg-white bg-opacity-10 backdrop-blur-lg px-4 py-2 rounded-full hover:bg-opacity-20 transition text-sm">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </header>

      <div className="glass rounded-xl overflow-hidden shadow-lg">
        {loading ? (
          <p className="p-8 text-center text-gray-400">Loading pending submissions...</p>
        ) : centres.length === 0 ? (
          <p className="p-8 text-center text-gray-400 font-medium">No pending approvals 🎉</p>
        ) : (
          <table className="w-full table-auto">
            <thead className="bg-white bg-opacity-10">
              <tr>
                {['Centre Name', 'Type', 'Location', 'Submitted', 'Actions'].map(h => (
                  <th key={h} className="p-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {centres.map(c => (
                <tr key={c._id} className="border-b border-white border-opacity-10 hover:bg-white hover:bg-opacity-5 transition">
                  <td className="p-4 font-medium text-gray-100">{c.centreName}</td>
                  <td className="p-4 text-gray-300">{c.centreType}</td>
                  <td className="p-4 text-gray-300">{c.location}</td>
                  <td className="p-4 text-gray-300">{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => setSelected(c)} className="flex items-center gap-1 bg-indigo-600 bg-opacity-30 hover:bg-opacity-60 text-indigo-200 px-3 py-1.5 rounded transition text-sm">
                      <Eye className="w-4 h-4" /> View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm">
          <div className="bg-[#0f172a] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-gray-700 shadow-2xl relative">
            
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white transition">
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="inline-block px-3 py-1 bg-indigo-900 text-indigo-200 text-xs font-bold rounded-full mb-2 uppercase tracking-wide">
                    {selected.centreType}
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-1">{selected.centreName}</h2>
                  <p className="text-gray-400 flex items-center gap-1 text-sm"><MapPin className="w-4 h-4"/> {selected.location} ({selected.address})</p>
                </div>
              </div>

              {selected.image && (
                <div className="w-full h-64 rounded-xl overflow-hidden mb-6">
                  <img src={selected.image} alt="Banner" className="w-full h-full object-cover" />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2 mb-4">Overview</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">{selected.description}</p>
                  
                  <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2 mb-4 mt-6">Contact Info</h3>
                  <div className="space-y-2 text-sm text-gray-300">
                    <p><strong className="text-gray-400">Phone:</strong> {selected.phone}</p>
                    <p><strong className="text-gray-400">Email:</strong> {selected.email}</p>
                    <p><strong className="text-gray-400">Working Hours:</strong> {selected.workingHours?.open} - {selected.workingHours?.close}</p>
                    <p><strong className="text-gray-400">Submitted by ID:</strong> {selected.adminId}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2 mb-4 flex items-center gap-2">
                      <Box className="w-5 h-5 text-green-400" /> Programs & Facilities
                    </h3>
                    <div className="mb-3">
                      <strong className="text-xs text-gray-500 uppercase tracking-wider block mb-2">Programs</strong>
                      <div className="flex flex-wrap gap-2">
                        {selected.programs.map((p, i) => <span key={i} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-md">{p}</span>)}
                        {selected.programs.length === 0 && <span className="text-gray-500 text-sm">None</span>}
                      </div>
                    </div>
                    <div>
                      <strong className="text-xs text-gray-500 uppercase tracking-wider block mb-2">Facilities</strong>
                      <div className="flex flex-wrap gap-2">
                        {selected.facilities.map((f, i) => <span key={i} className="px-2 py-1 bg-green-900 bg-opacity-30 text-green-300 border border-green-800 text-xs rounded-md">{f}</span>)}
                        {selected.facilities.length === 0 && <span className="text-gray-500 text-sm">None</span>}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2 mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5 text-cyan-400" /> Trainers
                    </h3>
                    <div className="space-y-2">
                      {selected.trainers.map((t, i) => (
                        <div key={i} className="bg-gray-800 p-3 rounded-lg flex justify-between items-center">
                          <span className="font-medium text-gray-200">{t.name}</span>
                          <span className="text-xs text-gray-400">{t.specialty}</span>
                        </div>
                      ))}
                      {selected.trainers.length === 0 && <span className="text-gray-500 text-sm">No trainers listed.</span>}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2 mb-4 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-amber-400" /> Membership Plans
                    </h3>
                    <div className="space-y-2">
                      {selected.membershipPlans.map((p, i) => (
                        <div key={i} className="bg-gray-800 p-3 rounded-lg flex justify-between items-center border-l-2 border-amber-500">
                          <div>
                            <span className="font-medium text-gray-200 block">{p.name}</span>
                            <span className="text-xs text-gray-400">{p.duration}</span>
                          </div>
                          <span className="font-bold text-amber-400">₹{p.price}</span>
                        </div>
                      ))}
                      {selected.membershipPlans.length === 0 && <span className="text-gray-500 text-sm">No plans listed.</span>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8 pt-6 border-t border-gray-700 bg-[#0f172a] sticky bottom-0">
                <button
                  onClick={() => handleDecision(selected._id, 'Approved')}
                  className="flex-1 flex justify-center items-center gap-2 bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-bold transition shadow-lg shadow-green-900/20"
                >
                  <CheckCircle className="w-5 h-5" /> Approve Centre
                </button>
                <button
                  onClick={() => handleDecision(selected._id, 'Rejected')}
                  className="flex-1 flex justify-center items-center gap-2 bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl font-bold transition shadow-lg shadow-red-900/20"
                >
                  <XCircle className="w-5 h-5" /> Reject Centre
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
