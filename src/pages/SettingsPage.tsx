import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Settings as SettingsIcon,
  User,
  Building,
  DollarSign,
  Calendar,
  RefreshCw,
  Save,
  Shield,
  Sliders,
  Terminal,
  CheckCircle2,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, resetDemoData, showToast } = useApp();

  const [companyName, setCompanyName] = useState('Nexus Enterprise Technologies');
  const [workingDaysDefault, setWorkingDaysDefault] = useState(22);
  const [currencySymbol, setCurrencySymbol] = useState('INR (₹)');
  const [allowancePercentage, setAllowancePercentage] = useState(15);
  const [cppSocketPort, setCppSocketPort] = useState(8080);
  const [autoSyncBinary, setAutoSyncBinary] = useState(true);

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('System preferences saved successfully.', 'success', 'Settings Updated');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              System Settings & Configuration
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              C++ Engine Config
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Configure organization payroll baselines, evaluation weightings, and simulated C++ backend connectivity.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <SettingsIcon className="w-4 h-4 text-emerald-600" />
          <span>Config Status: Valid</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Organization & Engine Config (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Building className="w-5 h-5 text-emerald-600" />
              <span>Organizational & Payroll Constants</span>
            </h2>

            <form onSubmit={handleSavePreferences} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Company / Entity Name</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Currency Format</label>
                  <select
                    value={currencySymbol}
                    onChange={(e) => setCurrencySymbol(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                  >
                    <option value="INR (₹)">Indian Rupee (INR - ₹)</option>
                    <option value="USD ($)">US Dollar (USD - $)</option>
                    <option value="EUR (€)">Euro (EUR - €)</option>
                    <option value="GBP (£)">British Pound (GBP - £)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Standard Monthly Working Days</label>
                  <input
                    type="number"
                    min="10"
                    max="31"
                    value={workingDaysDefault}
                    onChange={(e) => setWorkingDaysDefault(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Statutory Allowance Rate (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={allowancePercentage}
                    onChange={(e) => setAllowancePercentage(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold shadow-xs flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Organization Preferences</span>
                </button>
              </div>
            </form>
          </div>

          {/* C++ Socket / IPC Simulation Settings */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-600" />
              <span>C++ Backend Executable Bridge</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">IPC Socket Port (Localhost)</label>
                  <input
                    type="number"
                    value={cppSocketPort}
                    onChange={(e) => setCppSocketPort(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Serialization Mode</label>
                  <input
                    type="text"
                    disabled
                    value="std::fstream (Binary Record Structs)"
                    className="w-full px-3 py-2 text-xs border border-slate-200 bg-slate-50 rounded-xl font-mono text-slate-600"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="autoSync"
                  checked={autoSyncBinary}
                  onChange={(e) => setAutoSyncBinary(e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <label htmlFor="autoSync" className="text-slate-700 font-medium cursor-pointer">
                  Auto-sync memory structs to <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">.dat</code> binary files on every mutating action.
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: User Profile & Demo Reset (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Active Admin Profile Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-100">
              <img
                src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt={user?.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-500/20"
              />
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{user?.name}</h3>
                <p className="text-xs text-slate-500">{user?.role}</p>
                <span className="text-[10px] font-mono text-emerald-700 font-semibold">@{user?.username}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-400">Access Level:</span>
                <span className="font-semibold text-slate-800">Super Administrator</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-400">Environment:</span>
                <span className="font-mono text-emerald-700 font-semibold">Demo Evaluation</span>
              </div>
            </div>
          </div>

          {/* Reset Demo Data Card */}
          <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-200 shadow-xs">
            <h3 className="text-sm font-bold text-rose-950 mb-1 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-rose-600" />
              <span>Reset Demo Seed Records</span>
            </h3>
            <p className="text-xs text-rose-800 mb-4 leading-relaxed">
              Restore the original 5 seed employees (EMP001–EMP005), 18-day attendance logs, and clean binary file states.
            </p>

            <button
              onClick={resetDemoData}
              className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset to Clean 5 Seed Records</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
