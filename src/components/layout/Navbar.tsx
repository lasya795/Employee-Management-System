import React from 'react';
import { Menu, LogOut, RefreshCw, Shield, Sparkles, Terminal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  onOpenSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSidebar }) => {
  const { user, logout, resetDemoData } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header
      id="top-navbar"
      className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shadow-xs"
    >
      {/* Left section: Hamburger & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-slate-800 font-semibold text-sm">
          <span className="text-emerald-700">Academic Project</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-600 font-normal">C++ OOP Management Suite</span>
        </div>
      </div>

      {/* Center / Right: Demo Mode badge + Actions + User Profile */}
      <div className="flex items-center gap-2.5 sm:gap-4">
        {/* MANDATORY DEMO MODE BADGE - Visible across all screens */}
        <div
          id="demo-mode-badge"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-300/80 shadow-xs"
          title="This web dashboard simulates communication with the C++ OOP backend core."
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping shrink-0" />
          <span className="font-mono tracking-tight">DEMO MODE</span>
          <span className="hidden md:inline text-amber-700 font-normal">| C++ OOP Simulation</span>
        </div>

        {/* Quick Reset Demo Button */}
        <button
          onClick={resetDemoData}
          title="Reset data to 5 initial C++ seed records"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset Demo</span>
        </button>

        {/* C++ Terminal / Code link */}
        <button
          onClick={() => navigate('/oop-concepts')}
          title="View C++ OOP source code architecture"
          className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-200"
        >
          <Terminal className="w-3.5 h-3.5 text-emerald-600" />
          <span>C++ Classes</span>
        </button>

        <div className="h-6 w-px bg-slate-200 hidden sm:block" />

        {/* User Info & Logout */}
        {user ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200"
              />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-slate-800 leading-tight flex items-center gap-1">
                  {user.name.split(' ')[0]} {user.name.split(' ')[1] || ''}
                  <Shield className="w-3 h-3 text-emerald-600 inline" />
                </div>
                <div className="text-[11px] text-slate-500">{user.username}</div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Sign out"
              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="text-xs font-semibold px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors shadow-xs"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};
