import React from 'react';
import { COMPARISON_DATA, SYSTEM_BENCHMARK_CHART_DATA } from '../data/mockData';
import {
  Scale,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Zap,
  Clock,
  ShieldCheck,
  Award,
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

export const ComparisonPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Traditional HR System vs. Proposed C++ OOP Solution
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              Comparative Analysis
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            A comprehensive side-by-side evaluation of manual paper/spreadsheet methods against our compiled C++ OOP engine.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <Scale className="w-4 h-4 text-emerald-600" />
          <span>Benchmark Validated</span>
        </div>
      </div>

      {/* Comparative Performance Metrics Chart */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Efficiency & Accuracy Benchmarks</h2>
            <p className="text-xs text-slate-500">
              Quantitative comparison of operational turnaround times and calculation error margins
            </p>
          </div>
          <span className="text-xs font-mono font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            90%+ Faster Throughput
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SYSTEM_BENCHMARK_CHART_DATA} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="metric" tick={{ fontSize: 12, fill: '#64748b' }} stroke="#cbd5e1" />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} stroke="#cbd5e1" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  borderColor: '#e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar dataKey="traditional" name="Traditional Manual / Excel" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={36} />
              <Bar dataKey="proposedCpp" name="Proposed C++ OOP System" fill="#059669" radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Side-by-Side Detailed Comparison Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Scale className="w-5 h-5 text-emerald-600" />
          <span>Functional Comparison Matrix</span>
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-700 font-semibold uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 w-1/4">System Dimension</th>
                <th className="py-3 px-4 w-1/3 text-rose-900 bg-rose-50/50">Traditional System (Manual/Excel)</th>
                <th className="py-3 px-4 w-1/3 text-emerald-900 bg-emerald-50/50">Proposed C++ OOP Architecture</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {COMPARISON_DATA.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    <div>{item.feature}</div>
                    <div className="text-[10px] text-emerald-700 font-medium mt-0.5">
                      Key Gain: {item.advantage}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600 bg-rose-50/20">
                    <div className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item.traditional}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-slate-800 bg-emerald-50/20">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-medium">{item.proposed}</span>
                    </div>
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
