import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  ExternalLink,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminSidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Product Inventory', path: '/admin/products', icon: Package },
    { label: 'Customer Orders', path: '/admin/orders', icon: ShoppingCart },
    { label: 'Registered Clients', path: '/admin/users', icon: Users },
  ];

  return (
    <aside className="w-64 bg-stone-950 text-stone-300 min-h-screen flex flex-col justify-between p-6 border-r border-stone-800">
      <div>
        {/* Brand header */}
        <div className="pb-8 border-b border-stone-800">
          <Link to="/" className="inline-block">
            <span className="font-editorial text-2xl font-bold tracking-widest text-white uppercase">
              ModeLane
            </span>
            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-amber-400 font-sans mt-0.5 font-semibold">
              <Sparkles className="w-3 h-3" /> Management Portal
            </span>
          </Link>
        </div>

        {/* Navigation list */}
        <nav className="mt-8 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-900/20'
                      : 'text-stone-400 hover:text-white hover:bg-stone-900'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User profile footer & links */}
      <div className="pt-6 border-t border-stone-800 space-y-4">
        <Link
          to="/"
          className="flex items-center justify-between text-xs text-stone-400 hover:text-white transition-colors py-2 px-1"
        >
          <span>View Public Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover border border-stone-700"
            />
            <div className="truncate">
              <p className="text-xs font-medium text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-amber-400 font-mono uppercase">Admin</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-1.5 text-stone-500 hover:text-rose-400 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
