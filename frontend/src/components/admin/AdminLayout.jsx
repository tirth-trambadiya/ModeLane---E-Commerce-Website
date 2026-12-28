import React from 'react';
import AdminSidebar from './AdminSidebar';

const AdminLayout = ({ children, title, subtitle }) => {
  return (
    <div className="flex min-h-screen bg-stone-100 font-sans">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Admin Header */}
        <header className="bg-white border-b border-stone-200 px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
                {title}
              </h1>
              {subtitle && <p className="text-xs text-stone-500 mt-1">{subtitle}</p>}
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
                Store Live &middot; ModeLane v1.0
              </span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-8 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
