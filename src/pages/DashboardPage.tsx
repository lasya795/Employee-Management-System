import React from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  Clock,
  DollarSign,
  Award,
  ArrowUpRight,
  TrendingUp,
  Calendar,
  Layers,
  ChevronRight,
  ShieldAlert,
  FileSpreadsheet,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export const DashboardPage: React.FC = () => {
  const { stats, employees, attendance, payroll, performance, activities } = useApp();
  const navigate = useNavigate();

  // 1. Calculate attendance trend data across unique dates
  const dates = Array.from(new Set<string>(attendance.map((a) => a.date))).sort().slice(-10);
  const attendanceTrendData = dates.map((date) => {
    const dayRecords = attendance.filter((a) => a.date === date);
    const present = dayRecords.filter((a) => a.status === 'Present').length;
    const absent = dayRecords.filter((a) => a.status === 'Absent').length;
    const leave = dayRecords.filter((a) => a.status === 'Leave').length;
    const formattedDate = date.split('-').slice(1).join('/'); // MM/DD
    return {
      date: formattedDate,
      fullDate: date,
      Present: present,
      Absent: absent,
      Leave: leave,
    };
  });

  // 2. Department payroll summary data
  const deptPayrollMap: Record<string, { totalBasic: number; totalNet: number; count: number }> = {};
  payroll.forEach((p) => {
    if (!deptPayrollMap[p.department]) {
      deptPayrollMap[p.department] = { totalBasic: 0, totalNet: 0, count: 0 };
    }
    deptPayrollMap[p.department].totalBasic += p.basicSalary;
    deptPayrollMap[p.department].totalNet += p.netSalary;
    deptPayrollMap[p.department].count += 1;
  });

  const departmentPayrollData = Object.keys(deptPayrollMap).map((dept) => ({
    department: dept,
    BasicSalary: deptPayrollMap[dept].totalBasic,
    NetDisbursed: deptPayrollMap[dept].totalNet,
    Staff: deptPayrollMap[dept].count,
  }));

  // 3. Performance Score Distribution
  const performanceChartData = performance.map((p) => ({
    name: p.employeeName.split(' ')[0],
    id: p.employeeId,
    Productivity: p.productivityScore,
    Quality: p.qualityScore,
    Overall: p.overallScore,
    rating: p.rating,
  }));

  // Rating color map
  const RATING_COLORS = ['#059669', '#0284c7', '#3b82f6', '#f59e0b', '#ef4444'];
  const ratingCountMap: Record<string, number> = {
    Excellent: 0,
    'Very Good': 0,
    Good: 0,
    Average: 0,
    'Needs Improvement': 0,
  };
  performance.forEach((p) => {
    ratingCountMap[p.rating] = (ratingCountMap[p.rating] || 0) + 1;
  });

  const ratingDistributionData = Object.entries(ratingCountMap)
    .filter(([_, count]) => count > 0)
    .map(([name, value]) => ({ name, value }));

  // Separate recent activities by category
  const attendanceActivities = activities.filter((a) => a.type === 'attendance').slice(0, 4);
  const payrollActivities = activities.filter((a) => a.type === 'payroll').slice(0, 4);
  const performanceActivities = activities.filter((a) => a.type === 'performance' || a.type === 'employee').slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Top Banner / System Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Executive HR Operations Dashboard
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              Live State
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Real-time data flow modeling attendance logs, payroll calculations, and performance matrices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate('/attendance')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Mark Attendance</span>
          </button>
          <button
            onClick={() => navigate('/payroll')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200 flex items-center gap-1.5"
          >
            <DollarSign className="w-3.5 h-3.5 text-slate-600" />
            <span>Compute Payroll</span>
          </button>
          <button
            onClick={() => navigate('/reports')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200 flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-slate-600" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* 6 Core Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* Total Employees */}
        <div
          onClick={() => navigate('/employees')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Employees</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">{stats?.totalEmployees ?? 5}</div>
          <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-emerald-700 font-medium font-mono">100% active</span> records
          </div>
        </div>

        {/* Present Today */}
        <div
          onClick={() => navigate('/attendance')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Present</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-700">{stats?.presentToday ?? 3}</div>
          <div className="text-[11px] text-emerald-700 mt-1 font-medium">Checked in today</div>
        </div>

        {/* Absent Today */}
        <div
          onClick={() => navigate('/attendance')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-rose-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Absent</span>
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <UserX className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-rose-700">{stats?.absentToday ?? 1}</div>
          <div className="text-[11px] text-rose-700 mt-1 font-medium">Unrecorded log</div>
        </div>

        {/* On Leave */}
        <div
          onClick={() => navigate('/attendance')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-amber-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">On Leave</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-700">{stats?.onLeaveToday ?? 1}</div>
          <div className="text-[11px] text-amber-700 mt-1 font-medium">Approved quota</div>
        </div>

        {/* Payroll Processed */}
        <div
          onClick={() => navigate('/payroll')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Payroll Run</span>
            <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-indigo-900">₹{((stats?.totalPayrollAmount ?? 330000) / 1000).toFixed(0)}k</div>
          <div className="text-[11px] text-indigo-700 mt-1 font-medium">{stats?.payrollProcessedCount ?? 13} payouts computed</div>
        </div>

        {/* Avg Performance Score */}
        <div
          onClick={() => navigate('/performance')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Avg Perf.</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-800">{stats?.avgPerformanceScore ?? 89.8}%</div>
          <div className="text-[11px] text-emerald-700 mt-1 font-medium">Tier: Very Good</div>
        </div>
      </div>

      {/* 3 Main Analytical Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: 10-Day Attendance Trend */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>10-Day Attendance Distribution Trend</span>
              </h2>
              <p className="text-xs text-slate-500">
                Daily record breakdown of Present vs Absent vs On Leave across company
              </p>
            </div>
            <button
              onClick={() => navigate('/attendance')}
              className="text-xs font-medium text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
            >
              <span>Full Log</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="presentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="absentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#e11d48" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="leaveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d97706" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#d97706" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} stroke="#cbd5e1" />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    borderColor: '#e2e8f0',
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="Present" stroke="#059669" strokeWidth={2.5} fillOpacity={1} fill="url(#presentGrad)" />
                <Area type="monotone" dataKey="Absent" stroke="#e11d48" strokeWidth={2} fillOpacity={1} fill="url(#absentGrad)" />
                <Area type="monotone" dataKey="Leave" stroke="#d97706" strokeWidth={2} fillOpacity={1} fill="url(#leaveGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Performance Rating Distribution Pie */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-base font-bold text-slate-900">Performance Distribution</h2>
              <button
                onClick={() => navigate('/performance')}
                className="text-xs font-medium text-emerald-700 hover:underline flex items-center"
              >
                Evaluate
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-3">Overall score tier categorization</p>
          </div>

          <div className="h-52 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ratingDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {ratingDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={RATING_COLORS[index % RATING_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value} Employees`, name]}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '10px',
                    borderColor: '#e2e8f0',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-slate-400 font-medium">Avg Score</span>
              <span className="text-base font-bold text-slate-900">{stats?.avgPerformanceScore}%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
            {ratingDistributionData.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: RATING_COLORS[idx % RATING_COLORS.length] }}
                />
                <span className="truncate">{item.name}: <strong>{item.value}</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department Payroll Summary Chart & Staff Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Payroll Bar Chart */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Department Payroll Allocations</h2>
              <p className="text-xs text-slate-500">Basic Salary vs Computed Net Disbursed Payout (INR)</p>
            </div>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
              August 2026 Cycle
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentPayrollData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="department" tick={{ fontSize: 12, fill: '#64748b' }} stroke="#cbd5e1" />
                <YAxis
                  tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  stroke="#cbd5e1"
                />
                <Tooltip
                  formatter={(val: any) => [`₹${Number(val).toLocaleString()}`, '']}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    borderColor: '#e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Bar dataKey="BasicSalary" name="Base Salary" fill="#94a3b8" radius={[4, 4, 0, 0]} maxBarSize={36} />
                <Bar dataKey="NetDisbursed" name="Net Disbursed" fill="#059669" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Staff Roster Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900">Active Staff Roster</h2>
              <button
                onClick={() => navigate('/employees')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
              >
                View All ({employees.length})
              </button>
            </div>

            <div className="space-y-2.5">
              {employees.slice(0, 5).map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => navigate('/employees')}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 border border-slate-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
                      {emp.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{emp.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {emp.id} • {emp.department} • {emp.designation}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                    ₹{emp.basicSalary.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>C++ Stream Status: Synced</span>
            <span className="font-mono text-emerald-700 font-medium">employees.dat (OK)</span>
          </div>
        </div>
      </div>

      {/* 3 "Recent Activity" Feeds (Attendance, Payroll, Performance) */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>Recent System Activity Feeds</span>
            <span className="text-xs font-normal text-slate-500">Synchronized Event Stream</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Feed 1: Attendance Activity */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <UserCheck className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Attendance Feed</h3>
              </div>
              <span className="text-[11px] text-emerald-600 font-medium">Logs</span>
            </div>

            <div className="space-y-3 flex-1">
              {attendanceActivities.length > 0 ? (
                attendanceActivities.map((act) => (
                  <div key={act.id} className="text-xs border-l-2 border-emerald-500 pl-2.5 py-0.5">
                    <div className="font-semibold text-slate-800">{act.title}</div>
                    <div className="text-slate-600 text-[11px]">{act.description}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{act.timestamp}</div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 py-4 text-center">No recent attendance events</div>
              )}
            </div>
          </div>

          {/* Feed 2: Payroll Activity */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <DollarSign className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Payroll Feed</h3>
              </div>
              <span className="text-[11px] text-indigo-600 font-medium">Disbursals</span>
            </div>

            <div className="space-y-3 flex-1">
              {payrollActivities.length > 0 ? (
                payrollActivities.map((act) => (
                  <div key={act.id} className="text-xs border-l-2 border-indigo-500 pl-2.5 py-0.5">
                    <div className="font-semibold text-slate-800">{act.title}</div>
                    <div className="text-slate-600 text-[11px]">{act.description}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{act.timestamp}</div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 py-4 text-center">No recent payroll calculations</div>
              )}
            </div>
          </div>

          {/* Feed 3: Performance Activity */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Performance Feed</h3>
              </div>
              <span className="text-[11px] text-amber-600 font-medium">Appraisals</span>
            </div>

            <div className="space-y-3 flex-1">
              {performanceActivities.length > 0 ? (
                performanceActivities.map((act) => (
                  <div key={act.id} className="text-xs border-l-2 border-amber-500 pl-2.5 py-0.5">
                    <div className="font-semibold text-slate-800">{act.title}</div>
                    <div className="text-slate-600 text-[11px]">{act.description}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{act.timestamp}</div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 py-4 text-center">No recent evaluation records</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
