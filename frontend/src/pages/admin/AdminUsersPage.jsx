import React, { useEffect, useState } from 'react';
import { Users, Shield, User, Check, ShieldAlert } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import Loader from '../../components/common/Loader';
import api from '../../services/api';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (err) {
      console.error('Failed to load registered patrons:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleRole = async (user) => {
    const newRole = user.role === 'admin' ? 'customer' : 'admin';
    if (
      !window.confirm(
        `Are you sure you want to change ${user.name}'s role to "${newRole.toUpperCase()}"?`
      )
    ) {
      return;
    }

    setUpdatingId(user._id);
    try {
      const { data } = await api.put(`/admin/users/${user._id}/role`, {
        role: newRole,
      });
      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? { ...u, role: data.role } : u))
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update user role');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <AdminLayout
      title="Registered Client Directory"
      subtitle="View user credentials, customer profiles, and administrative privileges."
    >
      {loading ? (
        <Loader text="Loading patron directory..." />
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-stone-50/80 border-b border-stone-200 text-stone-500 font-semibold uppercase tracking-wider">
                  <th className="py-3.5 px-6">Patron</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Privilege Role</th>
                  <th className="py-3.5 px-4">Member Since</th>
                  <th className="py-3.5 px-6 text-right">Access Management</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-4 px-6 flex items-center gap-3">
                      <img
                        src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'}
                        alt={u.name}
                        className="w-8 h-8 rounded-full object-cover border border-stone-200"
                      />
                      <span className="font-semibold text-stone-900">{u.name}</span>
                    </td>

                    <td className="py-4 px-4 text-stone-600 font-mono">
                      {u.email}
                    </td>

                    <td className="py-4 px-4">
                      {u.role === 'admin' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900">
                          <Shield className="w-3 h-3 text-amber-700" />
                          Administrator
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-stone-100 text-stone-700">
                          <User className="w-3 h-3 text-stone-500" />
                          Customer
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-4 text-stone-500">
                      {new Date(u.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>

                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => handleToggleRole(u)}
                        disabled={updatingId === u._id}
                        className="px-3 py-1.5 border border-stone-300 rounded text-stone-700 hover:text-black hover:border-stone-500 text-[11px] font-semibold transition-colors disabled:opacity-40"
                      >
                        {u.role === 'admin' ? 'Revoke Admin' : 'Grant Admin'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminUsersPage;
