import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { ToastContainer } from '../ui/ToastContainer';

export const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="md:pl-64 flex flex-col flex-1 min-w-0 transition-all duration-300">
        <Navbar onOpenSidebar={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 bg-white/70 py-4 px-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl w-full mx-auto">
          <div>
            <span className="font-semibold text-slate-700">Intelligent Employee Management System</span> — Academic C++ OOP Project
          </div>
          <div className="flex items-center gap-3 text-slate-400 font-mono text-[11px]">
            <span>OOP Classes: Employee • Attendance • Payroll • FileHandler</span>
            <span>•</span>
            <span className="text-emerald-700 font-medium">Binary Storage (.dat)</span>
          </div>
        </footer>
      </div>

      {/* Global Toast notifications */}
      <ToastContainer />
    </div>
  );
};
