import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Truck, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import Loader from '../../components/common/Loader';
import api from '../../services/api';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const url = statusFilter === 'All' ? '/admin/orders' : `/admin/orders?status=${statusFilter}`;
      const { data } = await api.get(url);
      setOrders(data);
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const { data } = await api.put(`/admin/orders/${orderId}/status`, {
        status: newStatus,
        note: `Status updated to ${newStatus} from the Admin Operations Console.`,
      });
      setOrders((prev) => prev.map((o) => (o._id === orderId ? data : o)));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  const tabs = ['All', 'Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  return (
    <AdminLayout
      title="Customer Order Management"
      subtitle="Track transactions, inspect shipping coordinates, and update fulfillment milestones."
    >
      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusFilter(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
              statusFilter === tab
                ? 'bg-stone-900 text-white shadow-md'
                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader text="Loading order records..." />
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-xl border border-stone-200 p-12 text-center text-xs text-stone-500">
          No customer orders found in this fulfillment stage.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-stone-50/80 border-b border-stone-200 text-stone-500 font-semibold uppercase tracking-wider">
                  <th className="py-3.5 px-6">Order ID</th>
                  <th className="py-3.5 px-4">Patron & Destination</th>
                  <th className="py-3.5 px-4">Items</th>
                  <th className="py-3.5 px-4">Invoiced Total</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Fulfillment Status</th>
                  <th className="py-3.5 px-6 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-stone-900">
                      #{order._id.slice(-6).toUpperCase()}
                      <span className="block text-[10px] text-stone-400 font-sans font-normal">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-stone-700">
                      <p className="font-semibold text-stone-900">{order.shippingAddress?.fullName}</p>
                      <p className="text-[11px] text-stone-500">
                        {order.shippingAddress?.city}, {order.shippingAddress?.state}
                      </p>
                    </td>

                    <td className="py-4 px-4 text-stone-600">
                      {order.orderItems.length} {order.orderItems.length === 1 ? 'item' : 'items'}
                    </td>

                    <td className="py-4 px-4 font-mono font-bold text-stone-900">
                      ${order.totalPrice.toFixed(2)}
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          order.isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.isPaid ? 'Paid' : 'Pending'}
                      </span>
                      <span className="block text-[10px] text-stone-400 mt-0.5">
                        {order.paymentMethod}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <select
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`text-xs font-semibold py-1 px-2 rounded-md border focus:outline-none ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : order.status === 'Shipped'
                            ? 'bg-sky-50 text-sky-800 border-sky-300'
                            : order.status === 'Processing'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : order.status === 'Cancelled'
                            ? 'bg-rose-50 text-rose-800 border-rose-300'
                            : 'bg-stone-50 text-stone-800 border-stone-300'
                        }`}
                      >
                        <option value="Placed">Placed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="py-4 px-6 text-right">
                      <Link
                        to={`/orders/${order._id}`}
                        className="inline-flex items-center gap-1 text-amber-800 hover:text-amber-950 font-semibold text-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </Link>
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

export default AdminOrdersPage;
