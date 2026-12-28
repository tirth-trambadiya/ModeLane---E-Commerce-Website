import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Truck,
  Plus,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import Loader from '../../components/common/Loader';
import api from '../../services/api';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <AdminLayout title="Dashboard Overview" subtitle="Analytics and business metrics">
        <Loader text="Compiling metrics..." />
      </AdminLayout>
    );
  }

  const kpis = [
    {
      label: 'Gross Sales Volume',
      value: `$${(stats?.totalSales || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Customer Orders',
      value: stats?.totalOrders || 0,
      icon: ShoppingCart,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Curated Products',
      value: stats?.totalProducts || 0,
      icon: Package,
      color: 'bg-stone-100 text-stone-800',
    },
    {
      label: 'Registered Patrons',
      value: stats?.totalUsers || 0,
      icon: Users,
      color: 'bg-sky-50 text-sky-700',
    },
  ];

  return (
    <AdminLayout
      title="Store Operations & Metrics"
      subtitle="Comprehensive overview of revenue, inventory, and fulfillment."
    >
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 block">
                  {kpi.label}
                </span>
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 mt-1 block">
                  {kpi.value}
                </span>
              </div>
              <div className={`p-3.5 rounded-xl ${kpi.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Shortcuts */}
      <div className="mt-8 bg-gradient-to-r from-stone-900 to-stone-800 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div>
          <span className="text-xs uppercase tracking-widest text-amber-300 font-bold">
            Executive Controls
          </span>
          <h2 className="font-editorial text-2xl font-bold text-white mt-1">
            Manage Catalog & Order Fulfillment
          </h2>
          <p className="text-xs text-stone-300 mt-1 max-w-lg">
            Add new high-fashion collections, update inventory stock, or verify customer orders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/products/new"
            className="px-5 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </Link>

          <Link
            to="/admin/orders"
            className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Review Orders
          </Link>
        </div>
      </div>

      {/* Order Status Breakdown & Recent Transactions */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Status Breakdown */}
        <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
          <h3 className="font-editorial text-lg font-bold text-stone-900 pb-4 border-b border-stone-100">
            Fulfillment Pipeline
          </h3>

          <div className="mt-6 space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-lg bg-stone-50 border border-stone-200">
              <span className="font-semibold text-stone-700 flex items-center gap-2">
                <Clock className="w-4 h-4 text-stone-500" />
                Pending Confirmation
              </span>
              <span className="font-mono font-bold text-stone-900 px-2 py-0.5 bg-white rounded border">
                {stats?.statusCounts?.pending || 0}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
              <span className="font-semibold flex items-center gap-2">
                <Package className="w-4 h-4 text-amber-700" />
                Processing in Atelier
              </span>
              <span className="font-mono font-bold px-2 py-0.5 bg-white rounded border border-amber-300">
                {stats?.statusCounts?.processing || 0}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-sky-50 border border-sky-200 text-sky-900">
              <span className="font-semibold flex items-center gap-2">
                <Truck className="w-4 h-4 text-sky-700" />
                Dispatched / In Transit
              </span>
              <span className="font-mono font-bold px-2 py-0.5 bg-white rounded border border-sky-300">
                {stats?.statusCounts?.shipped || 0}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
              <span className="font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Successfully Delivered
              </span>
              <span className="font-mono font-bold px-2 py-0.5 bg-white rounded border border-emerald-300">
                {stats?.statusCounts?.delivered || 0}
              </span>
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-stone-100">
            <h3 className="font-editorial text-lg font-bold text-stone-900">
              Recent Customer Transactions
            </h3>
            <Link
              to="/admin/orders"
              className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 font-semibold uppercase tracking-wider">
                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {stats?.recentOrders?.map((ord) => (
                  <tr key={ord._id} className="hover:bg-stone-50">
                    <td className="py-3 font-mono font-semibold text-stone-900">
                      #{ord._id.slice(-6).toUpperCase()}
                    </td>
                    <td className="py-3 text-stone-700">
                      {ord.user?.name || ord.shippingAddress?.fullName}
                    </td>
                    <td className="py-3 font-mono font-bold text-stone-900">
                      ${ord.totalPrice.toFixed(2)}
                    </td>
                    <td className="py-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-stone-100 text-stone-800">
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        to={`/orders/${ord._id}`}
                        className="text-amber-800 hover:underline font-semibold"
                      >
                        Inspect
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;
