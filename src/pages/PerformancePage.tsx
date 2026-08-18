import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { PerformanceRecord, PerformanceRating } from '../types';
import {
  Award,
  Sparkles,
  TrendingUp,
  Save,
  Star,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  PieChart as PieIcon,
  Info,
} from 'lucide-react';
import {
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

export const PerformancePage: React.FC = () => {
  const { employees, performance, refreshAllData, showToast } = useApp();

  const [selectedEmpId, setSelectedEmpId] = useState<string>(employees[0]?.id || 'EMP001');
  const [productivityScore, setProductivityScore] = useState<number>(90);
  const [attendanceScore, setAttendanceScore] = useState<number>(85);
  const [qualityScore, setQualityScore] = useState<number>(90);
  const [teamworkScore, setTeamworkScore] = useState<number>(88);
  const [comments, setComments] = useState<string>('');
  const [evaluationPeriod, setEvaluationPeriod] = useState<string>('Q3 2026 (Aug Evaluation)');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Live Overall Score Calculation
  // Productivity (35%) + Attendance (25%) + Quality (25%) + Teamwork (15%)
  const computedOverall = Number(
    (
      productivityScore * 0.35 +
      attendanceScore * 0.25 +
      qualityScore * 0.25 +
      teamworkScore * 0.15
    ).toFixed(1)
  );

  const getComputedRating = (score: number): PerformanceRating => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Very Good';
    if (score >= 70) return 'Good';
    if (score >= 55) return 'Average';
    return 'Needs Improvement';
  };

  const currentRating = getComputedRating(computedOverall);

  // When selecting an employee from the dropdown, pre-populate if they already have an evaluation
  const handleEmployeeChange = (empId: string) => {
    setSelectedEmpId(empId);
    const existing = performance.find((p) => p.employeeId === empId);
    if (existing) {
      setProductivityScore(existing.productivityScore);
      setAttendanceScore(existing.attendanceScore);
      setQualityScore(existing.qualityScore);
      setTeamworkScore(existing.teamworkScore);
      setComments(existing.evaluatorComments || '');
      setEvaluationPeriod(existing.period);
    }
  };

  const handleSaveEvaluation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId) {
      showToast('Please select an employee.', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      const saved = await apiService.savePerformanceEvaluation({
        employeeId: selectedEmpId,
        productivityScore,
        attendanceScore,
        qualityScore,
        teamworkScore,
        evaluatorComments: comments.trim(),
        period: evaluationPeriod,
      });

      await refreshAllData();
      showToast(
        `Performance evaluation saved for ${saved.employeeName}: ${saved.overallScore}% (${saved.rating}).`,
        'success',
        'Performance Evaluator Core'
      );
    } catch (err: any) {
      showToast(err.message || 'Error saving performance record.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Bar Chart Data
  const performanceBarData = performance.map((p) => ({
    name: p.employeeName.split(' ')[0],
    id: p.employeeId,
    Productivity: p.productivityScore,
    Attendance: p.attendanceScore,
    Quality: p.qualityScore,
    Overall: p.overallScore,
  }));

  // Pie Chart Data
  const RATING_COLORS: Record<PerformanceRating, string> = {
    Excellent: '#059669',
    'Very Good': '#0284c7',
    Good: '#3b82f6',
    Average: '#f59e0b',
    'Needs Improvement': '#ef4444',
  };

  const ratingCounts: Record<string, number> = {
    Excellent: 0,
    'Very Good': 0,
    Good: 0,
    Average: 0,
    'Needs Improvement': 0,
  };
  performance.forEach((p) => {
    ratingCounts[p.rating] = (ratingCounts[p.rating] || 0) + 1;
  });

  const ratingPieData = Object.entries(ratingCounts)
    .filter(([_, count]) => count > 0)
    .map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Performance Evaluation Matrix
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              Multi-Metric Appraiser
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Evaluate employee productivity, attendance punctuality, task quality, and teamwork to compute weighted ratings.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <Award className="w-4 h-4 text-emerald-600" />
          <span>Stream: performance.dat</span>
        </div>
      </div>

      {/* Grid: Left = Evaluation Form (5 cols), Right = Visual Charts (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Card */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">Score Entry Form</h2>
                <p className="text-[11px] text-slate-500">Weighted formula appraisal</p>
              </div>
            </div>

            <form onSubmit={handleSaveEvaluation} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Employee *
                </label>
                <select
                  value={selectedEmpId}
                  onChange={(e) => handleEmployeeChange(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.id} - {emp.name} ({emp.department} • {emp.designation})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3 pt-1">
                {/* Productivity Slider */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Productivity & Task Output (35%)</span>
                    <span className="font-mono text-emerald-700">{productivityScore}/100</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={productivityScore}
                    onChange={(e) => setProductivityScore(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>

                {/* Attendance Punctuality */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Attendance & Consistency (25%)</span>
                    <span className="font-mono text-emerald-700">{attendanceScore}/100</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={attendanceScore}
                    onChange={(e) => setAttendanceScore(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>

                {/* Quality & Code Precision */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Deliverable Quality & Accuracy (25%)</span>
                    <span className="font-mono text-emerald-700">{qualityScore}/100</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={qualityScore}
                    onChange={(e) => setQualityScore(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>

                {/* Teamwork & Collaboration */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Team Collaboration & Ethics (15%)</span>
                    <span className="font-mono text-emerald-700">{teamworkScore}/100</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={teamworkScore}
                    onChange={(e) => setTeamworkScore(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Evaluator Comments & Qualitative Feedback
                </label>
                <textarea
                  rows={2}
                  placeholder="Strong technical leadership, punctuality, and robust delivery."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Live Computed Score Banner */}
              <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-700 block">
                    Calculated Overall Score
                  </span>
                  <div className="text-xl font-bold font-mono text-emerald-900">{computedOverall}%</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-700 block">
                    Rating Tier
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-xs">
                    {currentRating}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                id="save-performance-btn"
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSubmitting ? 'Saving...' : 'Save Evaluation to performance.dat'}</span>
              </button>
            </form>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-start gap-2">
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span>
              <strong>Formula:</strong> <code className="font-mono text-slate-700">Overall = (Prod×0.35) + (Att×0.25) + (Qual×0.25) + (Team×0.15)</code>
            </span>
          </div>
        </div>

        {/* Right Column: Visual Charts (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Performance Bar Chart */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Department Performance Scores</h2>
                <p className="text-xs text-slate-500">Productivity vs Quality vs Overall Score</p>
              </div>
              <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
                Q3 Matrix
              </span>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceBarData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} stroke="#cbd5e1" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} stroke="#cbd5e1" />
                  <Tooltip
                    formatter={(val: any) => [`${val}%`, '']}
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      borderColor: '#e2e8f0',
                      fontSize: '12px',
                    }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '6px' }} />
                  <Bar dataKey="Productivity" name="Productivity" fill="#38bdf8" radius={[4, 4, 0, 0]} maxBarSize={24} />
                  <Bar dataKey="Quality" name="Quality" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={24} />
                  <Bar dataKey="Overall" name="Overall Rating" fill="#059669" radius={[4, 4, 0, 0]} maxBarSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Rating Distribution Pie Chart */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-slate-900">Rating Tier Breakdown</h2>
              <span className="text-xs text-slate-500 font-mono">5 Staff Appraised</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={ratingPieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={38}
                      outerRadius={65}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {ratingPieData.map((entry) => (
                        <Cell
                          key={`cell-${entry.name}`}
                          fill={RATING_COLORS[entry.name as PerformanceRating] || '#64748b'}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value, name) => [`${value} Staff`, name]}
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        borderRadius: '10px',
                        borderColor: '#e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-1.5 text-xs">
                {ratingPieData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: RATING_COLORS[item.name as PerformanceRating] || '#64748b' }}
                      />
                      <span className="font-medium text-slate-700">{item.name}</span>
                    </div>
                    <span className="font-mono font-bold text-slate-900">{item.value} Employee(s)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Full Performance Register Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Performance Evaluation Ledger</h2>
            <p className="text-xs text-slate-500">Comprehensive score breakdown and qualitative evaluator notes</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Employee</th>
                <th className="py-2.5 px-3">Period</th>
                <th className="py-2.5 px-3">Productivity</th>
                <th className="py-2.5 px-3">Attendance</th>
                <th className="py-2.5 px-3">Quality</th>
                <th className="py-2.5 px-3">Teamwork</th>
                <th className="py-2.5 px-3">Overall Score</th>
                <th className="py-2.5 px-3">Rating Tier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {performance.map((perf) => (
                <tr key={perf.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900">{perf.employeeName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{perf.employeeId} • {perf.department}</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-800">{perf.period}</td>
                  <td className="py-3 px-3 font-mono">{perf.productivityScore}%</td>
                  <td className="py-3 px-3 font-mono">{perf.attendanceScore}%</td>
                  <td className="py-3 px-3 font-mono">{perf.qualityScore}%</td>
                  <td className="py-3 px-3 font-mono">{perf.teamworkScore}%</td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-700 text-sm">
                    {perf.overallScore}%
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold text-white shadow-2xs"
                      style={{ backgroundColor: RATING_COLORS[perf.rating] || '#059669' }}
                    >
                      {perf.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
