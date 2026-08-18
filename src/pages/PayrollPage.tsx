import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { PayrollRecord } from '../types';
import {
  DollarSign,
  Calculator,
  Save,
  FileSpreadsheet,
  Printer,
  TrendingUp,
  Receipt,
  User,
  Building,
  CheckCircle2,
  AlertCircle,
  X,
  Clock,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export const PayrollPage: React.FC = () => {
  const { employees, attendance, payroll, refreshAllData, showToast } = useApp();

  const [selectedEmpId, setSelectedEmpId] = useState<string>(employees[0]?.id || 'EMP001');
  const [selectedMonth, setSelectedMonth] = useState('August 2026');
  const [totalWorkingDays, setTotalWorkingDays] = useState(22);
  const [isCalculating, setIsCalculating] = useState(false);

  // Live calculation preview object derived from Attendance data
  const [calculatedSlip, setCalculatedSlip] = useState<PayrollRecord | null>(null);
  
  // Pay slip preview modal
  const [viewPayslip, setViewPayslip] = useState<PayrollRecord | null>(null);

  // Re-calculate dynamically whenever employee or month or totalWorkingDays changes
  const runLiveCalculation = async (empId: string, month: string, workingDays: number) => {
    setIsCalculating(true);
    try {
      const slip = await apiService.calculateEmployeePayrollFromAttendance(
        empId,
        month,
        workingDays
      );
      setCalculatedSlip(slip);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCalculating(false);
    }
  };

  useEffect(() => {
    if (selectedEmpId) {
      runLiveCalculation(selectedEmpId, selectedMonth, totalWorkingDays);
    }
  }, [selectedEmpId, selectedMonth, totalWorkingDays, attendance]);

  const handleSavePayroll = async () => {
    if (!calculatedSlip) return;
    try {
      await apiService.savePayrollRecord(calculatedSlip);
      await refreshAllData();
      showToast(
        `Payroll saved successfully for ${calculatedSlip.employeeName} (₹${calculatedSlip.netSalary.toLocaleString()}).`,
        'success',
        'C++ Payroll Record'
      );
    } catch (err: any) {
      showToast(err.message || 'Failed to save payroll.', 'error');
    }
  };

  // Salary comparison chart data
  const salaryComparisonData = payroll.map((p) => ({
    name: p.employeeName.split(' ')[0],
    id: p.employeeId,
    Basic: p.basicSalary,
    Allowances: p.allowances,
    Deductions: p.deductions,
    Net: p.netSalary,
  }));

  const selectedEmployeeObj = employees.find((e) => e.id === selectedEmpId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Payroll Processing Engine
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              OOP Polymorphic Engine
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Dynamically computes monthly allowances, attendance-based salary deductions, and net payouts from synchronized attendance logs.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <Receipt className="w-4 h-4 text-emerald-600" />
          <span>Stream: payroll.dat</span>
        </div>
      </div>

      {/* Main Calculation & Live Preview Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Calculation Controls (4 cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Salary Calculation Controller</h2>
                <p className="text-[11px] text-slate-500">Select employee to compute live pay slip</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Employee Selection *
                </label>
                <select
                  value={selectedEmpId}
                  onChange={(e) => setSelectedEmpId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.id} - {emp.name} ({emp.department} • ₹{emp.basicSalary.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Payroll Month
                  </label>
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="August 2026">August 2026</option>
                    <option value="July 2026">July 2026</option>
                    <option value="June 2026">June 2026</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Total Working Days
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={totalWorkingDays}
                    onChange={(e) => setTotalWorkingDays(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Attendance Data Connection Banner */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
                <div className="font-semibold text-slate-800 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Attendance Live Ingestion</span>
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    Real-time Connected
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center pt-1 font-mono">
                  <div className="bg-white p-1.5 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-400 block">Present</span>
                    <span className="text-xs font-bold text-emerald-700">{calculatedSlip?.presentDays ?? 0}</span>
                  </div>
                  <div className="bg-white p-1.5 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-400 block">Absent</span>
                    <span className="text-xs font-bold text-rose-700">{calculatedSlip?.absentDays ?? 0}</span>
                  </div>
                  <div className="bg-white p-1.5 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-400 block">Leave</span>
                    <span className="text-xs font-bold text-amber-700">{calculatedSlip?.leaveDays ?? 0}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 space-y-2">
            <button
              onClick={() => runLiveCalculation(selectedEmpId, selectedMonth, totalWorkingDays)}
              className="w-full py-2 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200 flex items-center justify-center gap-2"
            >
              <Calculator className="w-3.5 h-3.5 text-slate-500" />
              <span>Recalculate Formula</span>
            </button>

            <button
              onClick={handleSavePayroll}
              id="save-payroll-btn"
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save & Commit to payroll.dat</span>
            </button>

            {calculatedSlip && (
              <button
                onClick={() => setViewPayslip(calculatedSlip)}
                className="w-full py-2 px-3 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors border border-emerald-200 flex items-center justify-center gap-2"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>View & Print Payslip</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Computed Payslip Preview (7 cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Computed Pay Sheet Breakdown</h2>
                  <p className="text-[11px] text-slate-500">{selectedMonth} • {selectedEmployeeObj?.name}</p>
                </div>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold">
                Status: {calculatedSlip?.status || 'Pending'}
              </span>
            </div>

            {calculatedSlip ? (
              <div className="space-y-4">
                {/* Employee summary row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold block">Employee ID</span>
                    <span className="font-mono font-bold text-slate-900">{calculatedSlip.employeeId}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold block">Department</span>
                    <span className="font-semibold text-slate-800">{calculatedSlip.department}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold block">Per Day Rate</span>
                    <span className="font-mono font-bold text-slate-800">₹{calculatedSlip.perDayRate.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold block">Attendance Score</span>
                    <span className="font-mono font-bold text-emerald-700">
                      {Math.round((calculatedSlip.presentDays / calculatedSlip.totalWorkingDays) * 100)}%
                    </span>
                  </div>
                </div>

                {/* Mathematical Formula Table */}
                <div className="rounded-xl border border-slate-200 overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-600 font-semibold text-[11px] uppercase border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Item / Component</th>
                        <th className="py-2.5 px-3">Formula / Logic</th>
                        <th className="py-2.5 px-3 text-right">Amount (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="py-2 px-3 font-medium text-slate-800">Basic Salary</td>
                        <td className="py-2 px-3 text-slate-500 font-mono">Agreed Contract Base</td>
                        <td className="py-2 px-3 font-mono font-semibold text-right text-slate-900">
                          +₹{calculatedSlip.basicSalary.toLocaleString()}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-medium text-slate-800">Allowances (HRA + Travel)</td>
                        <td className="py-2 px-3 text-slate-500 font-mono">15% of Basic Base</td>
                        <td className="py-2 px-3 font-mono font-semibold text-right text-emerald-700">
                          +₹{calculatedSlip.allowances.toLocaleString()}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-medium text-rose-700">Absent Deduction</td>
                        <td className="py-2 px-3 text-slate-500 font-mono">
                          {calculatedSlip.absentDays} days × ₹{calculatedSlip.perDayRate}
                        </td>
                        <td className="py-2 px-3 font-mono font-semibold text-right text-rose-700">
                          -₹{(calculatedSlip.absentDays * calculatedSlip.perDayRate).toLocaleString()}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-medium text-rose-700">Professional Tax</td>
                        <td className="py-2 px-3 text-slate-500 font-mono">Statutory Flat Deduction</td>
                        <td className="py-2 px-3 font-mono font-semibold text-right text-rose-700">
                          -₹500
                        </td>
                      </tr>
                    </tbody>
                    <tfoot className="bg-emerald-50/70 border-t border-emerald-200">
                      <tr>
                        <td colSpan={2} className="py-3 px-3 font-bold text-sm text-emerald-950">
                          Final Net Payable Salary:
                        </td>
                        <td className="py-3 px-3 font-mono font-bold text-base text-right text-emerald-900">
                          ₹{calculatedSlip.netSalary.toLocaleString()}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400">Loading payroll formula calculations...</div>
            )}
          </div>

          <div className="p-3 mt-4 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-500 flex items-start gap-2">
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span>
              <strong>C++ Polymorphism Note:</strong> The salary is computed via virtual dispatch: <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-800">virtual double calculatePayroll() = 0;</code> allowing custom allowances per derived employee type.
            </span>
          </div>
        </div>
      </div>

      {/* Salary Distribution Bar Chart */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Company Salary Payout Comparison</h2>
            <p className="text-xs text-slate-500">Base Salary vs Allowances vs Attendance Deductions vs Net Payable</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salaryComparisonData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} stroke="#cbd5e1" />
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
              <Bar dataKey="Basic" name="Basic" fill="#64748b" radius={[4, 4, 0, 0]} maxBarSize={30} />
              <Bar dataKey="Allowances" name="Allowances" fill="#38bdf8" radius={[4, 4, 0, 0]} maxBarSize={30} />
              <Bar dataKey="Deductions" name="Deductions" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={30} />
              <Bar dataKey="Net" name="Net Salary" fill="#059669" radius={[4, 4, 0, 0]} maxBarSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payroll History Register Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Committed Payroll Registers</h2>
            <p className="text-xs text-slate-500">Historical records committed to the C++ binary file stream</p>
          </div>
          <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
            {payroll.length} Records Loaded
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Employee</th>
                <th className="py-2.5 px-3">Month</th>
                <th className="py-2.5 px-3">Attendance</th>
                <th className="py-2.5 px-3">Basic</th>
                <th className="py-2.5 px-3">Deductions</th>
                <th className="py-2.5 px-3">Net Disbursed</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {payroll.map((pay) => (
                <tr key={pay.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900">{pay.employeeName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{pay.employeeId} • {pay.department}</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800">{pay.month}</td>
                  <td className="py-3 px-3">
                    <span className="font-mono text-emerald-700 font-semibold">{pay.presentDays}P</span> / {pay.absentDays}A / {pay.leaveDays}L
                  </td>
                  <td className="py-3 px-3 font-mono font-medium text-slate-800">
                    ₹{pay.basicSalary.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 font-mono text-rose-700 font-medium">
                    -₹{pay.deductions.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-700">
                    ₹{pay.netSalary.toLocaleString()}
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => setViewPayslip(pay)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-200 inline-flex items-center gap-1"
                    >
                      <Printer className="w-3 h-3" />
                      <span>Payslip</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PRINTABLE PAYSLIP MODAL */}
      {/* ========================================================================= */}
      {viewPayslip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 print:p-0 print:border-none print:shadow-none">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Official Monthly Salary Slip</h3>
                <p className="text-xs text-slate-500">C++ Payroll Engine Payout Statement</p>
              </div>
              <button
                onClick={() => setViewPayslip(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 print:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Employee Name</span>
                  <span className="font-bold text-slate-900 text-sm">{viewPayslip.employeeName}</span>
                  <span className="text-[11px] text-slate-500 font-mono block">{viewPayslip.employeeId} • {viewPayslip.department}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Statement Cycle</span>
                  <span className="font-bold text-slate-900 text-sm">{viewPayslip.month}</span>
                  <span className="text-[11px] text-slate-500 block">Generated: {viewPayslip.processedDate}</span>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 text-slate-700 font-semibold uppercase text-[10px]">
                    <tr>
                      <th className="p-2.5">Earnings</th>
                      <th className="p-2.5 text-right">Amount (₹)</th>
                      <th className="p-2.5">Deductions</th>
                      <th className="p-2.5 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-2.5">Basic Salary</td>
                      <td className="p-2.5 font-mono text-right font-medium">₹{viewPayslip.basicSalary.toLocaleString()}</td>
                      <td className="p-2.5 text-rose-700">Attendance Deductions ({viewPayslip.absentDays} Absences)</td>
                      <td className="p-2.5 font-mono text-right text-rose-700">₹{(viewPayslip.absentDays * viewPayslip.perDayRate).toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td className="p-2.5">HRA & Travel Allowances</td>
                      <td className="p-2.5 font-mono text-right font-medium">₹{viewPayslip.allowances.toLocaleString()}</td>
                      <td className="p-2.5 text-rose-700">Professional Tax</td>
                      <td className="p-2.5 font-mono text-right text-rose-700">₹500</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-emerald-50 border-t border-emerald-200 font-bold">
                    <tr>
                      <td className="p-2.5 text-emerald-950">Total Earnings</td>
                      <td className="p-2.5 font-mono text-right text-emerald-950">
                        ₹{(viewPayslip.basicSalary + viewPayslip.allowances).toLocaleString()}
                      </td>
                      <td className="p-2.5 text-rose-950">Total Deductions</td>
                      <td className="p-2.5 font-mono text-right text-rose-950">
                        ₹{viewPayslip.deductions.toLocaleString()}
                      </td>
                    </tr>
                    <tr className="border-t border-emerald-300">
                      <td colSpan={2} className="p-3 text-sm text-emerald-950">Net Disbursed Payable</td>
                      <td colSpan={2} className="p-3 font-mono text-base text-right text-emerald-900">
                        ₹{viewPayslip.netSalary.toLocaleString()}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between print:hidden">
              <span className="text-[11px] text-slate-400 font-mono">Binary Record: payroll.dat</span>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-800"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Document</span>
                </button>
                <button
                  onClick={() => setViewPayslip(null)}
                  className="px-3.5 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
