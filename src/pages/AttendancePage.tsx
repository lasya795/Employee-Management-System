import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { AttendanceStatus } from '../types';
import {
  CalendarCheck2,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Filter,
  Calendar,
  UserCheck,
  Percent,
  Plus,
  RefreshCw,
  Info,
} from 'lucide-react';

export const AttendancePage: React.FC = () => {
  const { employees, attendance, refreshAllData, showToast } = useApp();

  // Mark Attendance Form state
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || 'EMP001');
  const [selectedDate, setSelectedDate] = useState('2026-08-18');
  const [selectedStatus, setSelectedStatus] = useState<AttendanceStatus>('Present');
  const [remarks, setRemarks] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filters for Table
  const [filterDate, setFilterDate] = useState('');
  const [filterEmployeeId, setFilterEmployeeId] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle Mark Attendance
  const handleMarkAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId || !selectedDate) {
      showToast('Please select both employee and date.', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      await apiService.markAttendance({
        employeeId: selectedEmpId,
        date: selectedDate,
        status: selectedStatus,
        remarks: remarks.trim() || undefined,
      });

      await refreshAllData();
      showToast(
        `Attendance updated successfully: ${selectedEmpId} marked ${selectedStatus} for ${selectedDate}.`,
        'success',
        'C++ Attendance Synchronized'
      );
      setRemarks('');
    } catch (err: any) {
      showToast(err.message || 'Failed to record attendance.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calculate per-employee statistics
  const employeeAttendanceStats = employees.map((emp) => {
    const empRecords = attendance.filter((a) => a.employeeId === emp.id);
    const totalLogged = empRecords.length;
    const presentCount = empRecords.filter((a) => a.status === 'Present').length;
    const absentCount = empRecords.filter((a) => a.status === 'Absent').length;
    const leaveCount = empRecords.filter((a) => a.status === 'Leave').length;
    const rate = totalLogged > 0 ? Math.round((presentCount / totalLogged) * 100) : 0;

    return {
      ...emp,
      totalLogged,
      presentCount,
      absentCount,
      leaveCount,
      rate,
    };
  });

  // Filtered attendance table
  const filteredAttendance = attendance.filter((record) => {
    const matchesEmp = filterEmployeeId === 'All' || record.employeeId === filterEmployeeId;
    const matchesStatus = filterStatus === 'All' || record.status === filterStatus;
    const matchesDate = !filterDate || record.date === filterDate;
    const matchesSearch =
      record.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.department.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesEmp && matchesStatus && matchesDate && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Attendance Management
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              {attendance.length} Total Logs
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Log daily employee check-ins, record absences, and monitor attendance metrics for dynamic payroll deduction.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <CalendarCheck2 className="w-4 h-4 text-emerald-600" />
          <span>Stream: attendance.dat</span>
        </div>
      </div>

      {/* Per-Employee Attendance Summary Rate Bars */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Percent className="w-4 h-4 text-emerald-600" />
            <span>Employee Attendance Rates (Last 18-20 Days)</span>
          </span>
          <span className="text-xs font-normal text-slate-500">Auto-calculated from logged records</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {employeeAttendanceStats.map((item) => {
            let progressColor = 'bg-emerald-500';
            if (item.rate < 75) progressColor = 'bg-rose-500';
            else if (item.rate < 85) progressColor = 'bg-amber-500';

            return (
              <div key={item.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-xs text-slate-900 truncate">{item.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{item.id} • {item.department}</div>
                  </div>
                  <span className="font-bold text-xs font-mono text-slate-800">{item.rate}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div className={`h-full ${progressColor} transition-all duration-500`} style={{ width: `${item.rate}%` }} />
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
                  <span className="text-emerald-700 font-medium">{item.presentCount}P</span>
                  <span className="text-rose-700 font-medium">{item.absentCount}A</span>
                  <span className="text-amber-700 font-medium">{item.leaveCount}L</span>
                  <span className="text-slate-400">Tot: {item.totalLogged}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Left = Mark Attendance Form, Right = Attendance Log Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Mark Attendance Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Mark Attendance</h2>
                <p className="text-[11px] text-slate-500">Record daily presence or leave</p>
              </div>
            </div>

            <form onSubmit={handleMarkAttendance} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Employee *
                </label>
                <select
                  value={selectedEmpId}
                  onChange={(e) => setSelectedEmpId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.id} - {emp.name} ({emp.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Attendance Status *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedStatus('Present')}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${
                      selectedStatus === 'Present'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Present</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedStatus('Absent')}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${
                      selectedStatus === 'Absent'
                        ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Absent</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedStatus('Leave')}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border flex flex-col items-center gap-1 transition-all ${
                      selectedStatus === 'Leave'
                        ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span>Leave</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Remarks / Reason (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Regular shift / Sick leave approval"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="submit-attendance-btn"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSubmitting ? 'Recording...' : 'Submit Attendance Entry'}</span>
                </button>
              </div>
            </form>
          </div>

          <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-500 flex items-start gap-2">
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span>
              Attendance status is linked to the <strong>Payroll Engine</strong> to dynamically calculate monthly leave & salary deductions.
            </span>
          </div>
        </div>

        {/* Attendance Records Table */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Attendance Log History</h2>
              <p className="text-xs text-slate-500">Filtered sequential check-in ledger</p>
            </div>

            {/* Quick filters */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={filterEmployeeId}
                onChange={(e) => setFilterEmployeeId(e.target.value)}
                className="text-xs rounded-xl border border-slate-200 px-2.5 py-1.5 bg-slate-50 hover:bg-white"
              >
                <option value="All">All Staff</option>
                {employees.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.id} ({e.name.split(' ')[0]})
                  </option>
                ))}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs rounded-xl border border-slate-200 px-2.5 py-1.5 bg-slate-50 hover:bg-white"
              >
                <option value="All">All Statuses</option>
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Leave">On Leave</option>
              </select>

              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="text-xs rounded-xl border border-slate-200 px-2.5 py-1.5 bg-slate-50 hover:bg-white"
              />

              {filterDate && (
                <button
                  onClick={() => setFilterDate('')}
                  className="text-xs text-slate-500 hover:text-slate-700 underline px-1"
                >
                  Clear Date
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold uppercase text-[11px] border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Employee</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 hidden sm:table-cell">Check-In</th>
                  <th className="py-2.5 px-3 hidden md:table-cell">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredAttendance.length > 0 ? (
                  filteredAttendance.slice(0, 15).map((att) => (
                    <tr key={att.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-medium text-slate-800">{att.date}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{att.employeeName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{att.employeeId} • {att.department}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            att.status === 'Present'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : att.status === 'Absent'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {att.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 hidden sm:table-cell font-mono text-slate-500">
                        {att.checkInTime || '—'}
                      </td>
                      <td className="py-2.5 px-3 hidden md:table-cell text-slate-500 text-[11px] truncate max-w-xs">
                        {att.remarks || '—'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      No attendance records match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
