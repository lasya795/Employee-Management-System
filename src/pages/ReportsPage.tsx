import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ReportType } from '../types';
import {
  FileText,
  Printer,
  Download,
  FileSpreadsheet,
  Users,
  CalendarCheck2,
  DollarSign,
  Award,
  Eye,
  FileDown,
  Building,
  CheckCircle2,
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { employees, attendance, payroll, performance, showToast } = useApp();
  const [activeReport, setActiveReport] = useState<ReportType>('employee');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const departments = ['All', 'IT', 'HR', 'Finance', 'Operations'];

  // Handle CSV Export
  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    let filename = 'report.csv';

    if (activeReport === 'employee') {
      filename = 'employee_directory_report.csv';
      csvContent += 'ID,Name,Department,Designation,Phone,Email,BasicSalary,Status\n';
      employees.forEach((e) => {
        csvContent += `"${e.id}","${e.name}","${e.department}","${e.designation}","${e.phone}","${e.email}",${e.basicSalary},"${e.status}"\n`;
      });
    } else if (activeReport === 'attendance') {
      filename = 'attendance_summary_report.csv';
      csvContent += 'Date,EmployeeID,Name,Department,Status,CheckIn,Remarks\n';
      attendance.forEach((a) => {
        csvContent += `"${a.date}","${a.employeeId}","${a.employeeName}","${a.department}","${a.status}","${a.checkInTime || ''}","${a.remarks || ''}"\n`;
      });
    } else if (activeReport === 'payroll') {
      filename = 'payroll_disbursal_report.csv';
      csvContent += 'ID,Name,Department,Month,BasicSalary,PresentDays,AbsentDays,Allowances,Deductions,NetSalary,Status\n';
      payroll.forEach((p) => {
        csvContent += `"${p.employeeId}","${p.employeeName}","${p.department}","${p.month}",${p.basicSalary},${p.presentDays},${p.absentDays},${p.allowances},${p.deductions},${p.netSalary},"${p.status}"\n`;
      });
    } else if (activeReport === 'performance') {
      filename = 'performance_evaluation_report.csv';
      csvContent += 'ID,Name,Department,Period,Productivity,Attendance,Quality,Teamwork,OverallScore,Rating\n';
      performance.forEach((pf) => {
        csvContent += `"${pf.employeeId}","${pf.employeeName}","${pf.department}","${pf.period}",${pf.productivityScore},${pf.attendanceScore},${pf.qualityScore},${pf.teamworkScore},${pf.overallScore},"${pf.rating}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Exported ${filename} successfully.`, 'success', 'CSV Generated');
  };

  // PDF Export stub requested by prompt
  const handleExportPDF = () => {
    showToast('Connect C++ backend to enable PDF export.', 'info', 'Academic C++ Engine');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs print:hidden">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Reports & Audit Documentation
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              4 Module Formats
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Generate printable audit statements and raw structured CSV export data across HR modules.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200 flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span>Print Report</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors border border-emerald-200 flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Report Selection Tabs */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveReport('employee')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeReport === 'employee'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>1. Employee Directory</span>
          </button>

          <button
            onClick={() => setActiveReport('attendance')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeReport === 'attendance'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <CalendarCheck2 className="w-3.5 h-3.5" />
            <span>2. Attendance Summary</span>
          </button>

          <button
            onClick={() => setActiveReport('payroll')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeReport === 'payroll'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>3. Payroll Register</span>
          </button>

          <button
            onClick={() => setActiveReport('performance')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeReport === 'performance'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>4. Performance Matrix</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500 font-medium">Department:</span>
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs"
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Printable Report Paper Sheet Container */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm print:border-none print:shadow-none print:p-0">
        
        {/* Report Official Header */}
        <div className="border-b-2 border-slate-900 pb-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 uppercase tracking-tight">
              Enterprise Employee Management Suite
            </h2>
            <p className="text-xs text-slate-600">
              Department of Human Resources & Automated OOP Operations
            </p>
            <p className="text-[11px] font-mono text-emerald-700 mt-1">
              Data Layer: C++ Binary Serialization (.dat)
            </p>
          </div>

          <div className="text-right text-xs text-slate-600">
            <div><strong>Report Type:</strong> {activeReport.toUpperCase()} STATEMENT</div>
            <div><strong>Generated Date:</strong> {new Date().toLocaleDateString()}</div>
            <div><strong>Status:</strong> Validated & Audited</div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* REPORT 1: EMPLOYEE DIRECTORY */}
        {/* ========================================================================= */}
        {activeReport === 'employee' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Official Employee Directory Registry
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200">
                <thead className="bg-slate-100 text-slate-800 font-bold uppercase text-[10px]">
                  <tr className="border-b border-slate-200">
                    <th className="p-2.5">ID</th>
                    <th className="p-2.5">Full Name</th>
                    <th className="p-2.5">Department</th>
                    <th className="p-2.5">Designation</th>
                    <th className="p-2.5">Basic Salary (₹)</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5">Join Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {employees
                    .filter((e) => departmentFilter === 'All' || e.department === departmentFilter)
                    .map((emp) => (
                      <tr key={emp.id} className="hover:bg-slate-50">
                        <td className="p-2.5 font-mono font-bold text-slate-900">{emp.id}</td>
                        <td className="p-2.5 font-semibold text-slate-800">{emp.name}</td>
                        <td className="p-2.5">{emp.department}</td>
                        <td className="p-2.5 text-slate-600">{emp.designation}</td>
                        <td className="p-2.5 font-mono">₹{emp.basicSalary.toLocaleString()}</td>
                        <td className="p-2.5 font-medium">{emp.status}</td>
                        <td className="p-2.5 font-mono text-slate-500">{emp.joinDate}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* REPORT 2: ATTENDANCE SUMMARY */}
        {/* ========================================================================= */}
        {activeReport === 'attendance' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Daily Attendance & Presence Log Audit
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200">
                <thead className="bg-slate-100 text-slate-800 font-bold uppercase text-[10px]">
                  <tr className="border-b border-slate-200">
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5">Employee ID</th>
                    <th className="p-2.5">Staff Name</th>
                    <th className="p-2.5">Department</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5">Check In</th>
                    <th className="p-2.5">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {attendance
                    .filter((a) => departmentFilter === 'All' || a.department === departmentFilter)
                    .slice(0, 20)
                    .map((att) => (
                      <tr key={att.id} className="hover:bg-slate-50">
                        <td className="p-2.5 font-mono text-slate-800">{att.date}</td>
                        <td className="p-2.5 font-mono font-semibold">{att.employeeId}</td>
                        <td className="p-2.5 font-semibold text-slate-800">{att.employeeName}</td>
                        <td className="p-2.5">{att.department}</td>
                        <td className="p-2.5 font-bold">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] ${
                              att.status === 'Present'
                                ? 'bg-emerald-100 text-emerald-800'
                                : att.status === 'Absent'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {att.status}
                          </span>
                        </td>
                        <td className="p-2.5 font-mono text-slate-500">{att.checkInTime || '—'}</td>
                        <td className="p-2.5 text-slate-500 text-[11px]">{att.remarks || '—'}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* REPORT 3: PAYROLL DISBURSAL */}
        {/* ========================================================================= */}
        {activeReport === 'payroll' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Monthly Payroll Disbursal & Deduction Statement
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200">
                <thead className="bg-slate-100 text-slate-800 font-bold uppercase text-[10px]">
                  <tr className="border-b border-slate-200">
                    <th className="p-2.5">ID</th>
                    <th className="p-2.5">Staff Name</th>
                    <th className="p-2.5">Month</th>
                    <th className="p-2.5">Basic (₹)</th>
                    <th className="p-2.5">Attendance</th>
                    <th className="p-2.5">Allowances</th>
                    <th className="p-2.5">Deductions</th>
                    <th className="p-2.5 font-bold">Net Disbursed (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payroll
                    .filter((p) => departmentFilter === 'All' || p.department === departmentFilter)
                    .map((pay) => (
                      <tr key={pay.id} className="hover:bg-slate-50">
                        <td className="p-2.5 font-mono font-bold text-slate-900">{pay.employeeId}</td>
                        <td className="p-2.5 font-semibold text-slate-800">{pay.employeeName}</td>
                        <td className="p-2.5 text-slate-600">{pay.month}</td>
                        <td className="p-2.5 font-mono">₹{pay.basicSalary.toLocaleString()}</td>
                        <td className="p-2.5 font-mono">
                          {pay.presentDays}P / {pay.absentDays}A / {pay.leaveDays}L
                        </td>
                        <td className="p-2.5 font-mono text-emerald-700">+₹{pay.allowances.toLocaleString()}</td>
                        <td className="p-2.5 font-mono text-rose-700">-₹{pay.deductions.toLocaleString()}</td>
                        <td className="p-2.5 font-mono font-bold text-emerald-800">₹{pay.netSalary.toLocaleString()}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* REPORT 4: PERFORMANCE EVALUATION */}
        {/* ========================================================================= */}
        {activeReport === 'performance' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Performance Appraisal & Rating Matrix
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200">
                <thead className="bg-slate-100 text-slate-800 font-bold uppercase text-[10px]">
                  <tr className="border-b border-slate-200">
                    <th className="p-2.5">ID</th>
                    <th className="p-2.5">Staff Name</th>
                    <th className="p-2.5">Department</th>
                    <th className="p-2.5">Productivity (35%)</th>
                    <th className="p-2.5">Attendance (25%)</th>
                    <th className="p-2.5">Quality (25%)</th>
                    <th className="p-2.5">Teamwork (15%)</th>
                    <th className="p-2.5 font-bold">Overall Score</th>
                    <th className="p-2.5">Rating Tier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {performance
                    .filter((pf) => departmentFilter === 'All' || pf.department === departmentFilter)
                    .map((perf) => (
                      <tr key={perf.id} className="hover:bg-slate-50">
                        <td className="p-2.5 font-mono font-bold text-slate-900">{perf.employeeId}</td>
                        <td className="p-2.5 font-semibold text-slate-800">{perf.employeeName}</td>
                        <td className="p-2.5">{perf.department}</td>
                        <td className="p-2.5 font-mono">{perf.productivityScore}%</td>
                        <td className="p-2.5 font-mono">{perf.attendanceScore}%</td>
                        <td className="p-2.5 font-mono">{perf.qualityScore}%</td>
                        <td className="p-2.5 font-mono">{perf.teamworkScore}%</td>
                        <td className="p-2.5 font-mono font-bold text-emerald-800 text-sm">{perf.overallScore}%</td>
                        <td className="p-2.5 font-bold">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-900 text-white">
                            {perf.rating}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Report Footer & Signature Block */}
        <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-xs text-slate-500">
          <div>
            <div className="font-semibold text-slate-800">System Verification Notice</div>
            <p className="text-[11px] mt-0.5">
              This document was automatically synthesized by the Intelligent Employee Management System (C++ OOP Backend Core).
            </p>
          </div>
          <div className="text-right">
            <div className="h-8 border-b border-dashed border-slate-300 w-48 ml-auto" />
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Authorized Admin Evaluator</span>
          </div>
        </div>

      </div>
    </div>
  );
};
