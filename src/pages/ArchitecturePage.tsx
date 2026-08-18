import React, { useState } from 'react';
import {
  Network,
  Users,
  CalendarCheck2,
  DollarSign,
  Award,
  HardDrive,
  FileSpreadsheet,
  ArrowRight,
  ArrowDown,
  Layers,
  Code2,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Terminal,
} from 'lucide-react';

interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  category: 'User Tier' | 'Controller' | 'OOP Modules' | 'Storage Tier' | 'Output Tier';
  cppClasses: string[];
  responsibilities: string[];
  methods: string[];
  inputs: string[];
  outputs: string[];
}

export const ArchitecturePage: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('controller');

  const nodes: ArchitectureNode[] = [
    {
      id: 'user',
      title: 'User / HR Admin',
      subtitle: 'Presentation & Interaction Layer',
      icon: Users,
      color: 'from-blue-600 to-indigo-700',
      category: 'User Tier',
      cppClasses: ['CLI Interface (cin/cout)', 'REST API Client', 'Web View Controller'],
      responsibilities: [
        'Initiates employee registration requests and parameter inputs.',
        'Submits daily attendance status check-ins.',
        'Triggers monthly payroll batch calculations and generates audit reports.',
      ],
      methods: ['displayMenu()', 'getEmployeeInput()', 'triggerPayroll()'],
      inputs: ['User form inputs, CLI keystrokes, filter arguments'],
      outputs: ['Dispatched command packets to System Controller'],
    },
    {
      id: 'controller',
      title: 'System Manager (Controller / Facade)',
      subtitle: 'Central C++ OOP Coordinator',
      icon: Layers,
      color: 'from-emerald-600 to-teal-700',
      category: 'Controller',
      cppClasses: ['class SystemManager', 'class ApplicationFacade'],
      responsibilities: [
        'Coordinates high-level business flows across all 3 functional modules.',
        'Validates access permissions and ensures consistent transactional state.',
        'Directs stream serialization through FileHandler.',
      ],
      methods: [
        'void initializeSystem()',
        'void executeAttendanceCycle()',
        'void processMonthlyPayroll(string month)',
        'void generateAuditReports()',
      ],
      inputs: ['Validated user commands from GUI/CLI'],
      outputs: ['Module execution signals, state change events'],
    },
    {
      id: 'emp-att-module',
      title: 'Module 1: Employee & Attendance',
      subtitle: 'Personnel Registry & Daily Timekeeping',
      icon: CalendarCheck2,
      color: 'from-teal-600 to-emerald-800',
      category: 'OOP Modules',
      cppClasses: ['class Employee', 'class AttendanceManager', 'struct AttendanceRecord'],
      responsibilities: [
        'Maintains Employee base objects and derived classes (Manager, Staff).',
        'Records sequential check-in, check-out, absences, and leave quotas.',
        'Computes dynamic presence percentages for payroll feed.',
      ],
      methods: [
        'void markAttendance(string id, string date, Status s)',
        'int calculatePresentDays(string id, string month)',
        'double getAttendancePercentage(string id)',
      ],
      inputs: ['Employee metadata, daily date stamps, presence flags'],
      outputs: ['Attendance records, calculated working days feed for Payroll'],
    },
    {
      id: 'payroll-module',
      title: 'Module 2: Payroll Engine',
      subtitle: 'Polymorphic Salary & Deduction Engine',
      icon: DollarSign,
      color: 'from-indigo-600 to-blue-800',
      category: 'OOP Modules',
      cppClasses: ['class PayrollEngine', 'virtual class Employee', 'class SalariedEmployee'],
      responsibilities: [
        'Uses dynamic polymorphic dispatch to calculate salaries across role classes.',
        'Ingests present and absent days dynamically from Attendance module.',
        'Applies statutory allowances (15%) and absent penalties.',
      ],
      methods: [
        'virtual double calculatePayroll(int present, int total) = 0',
        'double calculateDeductions(int absentDays, double perDayRate)',
        'PayrollSlip generateSlip(string empId, string month)',
      ],
      inputs: ['Basic salary, Attendance module counts, tax rules'],
      outputs: ['Net salary payouts, itemized pay slip structs'],
    },
    {
      id: 'performance-module',
      title: 'Module 3: Performance Evaluator',
      subtitle: 'Multi-Criteria Appraisal Matrix',
      icon: Award,
      color: 'from-amber-600 to-orange-700',
      category: 'OOP Modules',
      cppClasses: ['class PerformanceEvaluator', 'struct EvaluationCriteria'],
      responsibilities: [
        'Evaluates employee productivity (35%), attendance (25%), quality (25%), teamwork (15%).',
        'Applies weighted mathematical formulas to compute overall rating tiers.',
        'Produces appraisal scorecards for promotion and bonus planning.',
      ],
      methods: [
        'double computeOverallScore(float prod, float att, float qual, float team)',
        'string determineRatingTier(double overallScore)',
      ],
      inputs: ['Evaluator rating scores (0-100), attendance metrics'],
      outputs: ['Overall scores, rating tiers (Excellent, Very Good, etc.)'],
    },
    {
      id: 'file-handling',
      title: 'File Handling & Persistence Layer',
      subtitle: 'Binary Stream Serialization (fstream)',
      icon: HardDrive,
      color: 'from-slate-800 to-slate-950',
      category: 'Storage Tier',
      cppClasses: ['class FileHandler', 'std::fstream', 'std::ios::binary'],
      responsibilities: [
        'All 3 modules converge on this unified file-handling engine.',
        'Serializes and deserializes structured C++ structs into .dat binary files.',
        'Handles stream seeking, buffer caching, and non-volatile disk persistence.',
      ],
      methods: [
        'static void saveRecord(const T& record, const char* filename)',
        'static vector<T> loadRecords(const char* filename)',
        'static void updateRecord(const char* id, const T& newRecord)',
      ],
      inputs: ['Raw C++ structs from Employee, Attendance, Payroll, Performance'],
      outputs: ['employees.dat, attendance.dat, payroll.dat, performance.dat'],
    },
    {
      id: 'reports-tier',
      title: 'Reporting & Output Presentation',
      subtitle: 'Audit Statements & CSV Exports',
      icon: FileSpreadsheet,
      color: 'from-emerald-700 to-teal-900',
      category: 'Output Tier',
      cppClasses: ['class ReportGenerator', 'class CSVExporter'],
      responsibilities: [
        'Formats in-memory binary records into human-readable tables.',
        'Outputs formatted payroll slips, attendance registers, and appraisal sheets.',
      ],
      methods: [
        'void exportAttendanceCSV(string filepath)',
        'void printPayrollSummary(string month)',
      ],
      inputs: ['Loaded binary records from FileHandler'],
      outputs: ['Printed audit sheets, downloadable CSV files, formatted views'],
    },
  ];

  const activeNode = nodes.find((n) => n.id === selectedNodeId) || nodes[1];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Interactive System Architecture & Execution Flow
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              Interactive Topology
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Click any node below to inspect C++ class signatures, inter-module data pipelines, and serialization streams.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <Network className="w-4 h-4 text-emerald-600" />
          <span>Architecture: C++ OOP Flow</span>
        </div>
      </div>

      {/* Interactive Flow Diagram Visualizer */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-sm font-bold text-slate-900 mb-6 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-600" />
            <span>End-to-End Architectural Pipeline</span>
          </span>
          <span className="text-xs text-slate-400 font-normal">Click any block to inspect details below</span>
        </h2>

        {/* Pipeline Layout */}
        <div className="flex flex-col items-center space-y-4 max-w-4xl mx-auto">
          
          {/* Level 1: User / Admin */}
          <div
            onClick={() => setSelectedNodeId('user')}
            className={`w-full max-w-sm p-4 rounded-2xl border-2 transition-all cursor-pointer text-center ${
              selectedNodeId === 'user'
                ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-100'
                : 'border-slate-200 hover:border-blue-300 bg-white'
            }`}
          >
            <div className="flex items-center justify-center gap-2 text-slate-900 font-bold text-sm">
              <Users className="w-4 h-4 text-blue-600" />
              <span>User / HR Administrator</span>
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Input commands & data requests</div>
          </div>

          <div className="text-slate-400 font-mono text-xs flex items-center gap-1">
            <ArrowDown className="w-4 h-4 text-emerald-600 animate-bounce" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400">Dispatches Actions</span>
          </div>

          {/* Level 2: Controller */}
          <div
            onClick={() => setSelectedNodeId('controller')}
            className={`w-full max-w-md p-4 rounded-2xl border-2 transition-all cursor-pointer text-center ${
              selectedNodeId === 'controller'
                ? 'border-emerald-600 bg-emerald-50/60 shadow-md ring-2 ring-emerald-100'
                : 'border-slate-200 hover:border-emerald-300 bg-white'
            }`}
          >
            <div className="flex items-center justify-center gap-2 text-slate-900 font-bold text-sm">
              <Layers className="w-4 h-4 text-emerald-700" />
              <span>Employee Management System (Controller / Facade)</span>
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Central orchestrator governing 3 core modules</div>
          </div>

          <div className="text-slate-400 font-mono text-xs flex items-center gap-1">
            <ArrowDown className="w-4 h-4 text-emerald-600" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400">Routes to 3 Core OOP Modules</span>
          </div>

          {/* Level 3: 3 Converging Modules Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
            {/* Module 1 */}
            <div
              onClick={() => setSelectedNodeId('emp-att-module')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer text-center flex flex-col justify-between ${
                selectedNodeId === 'emp-att-module'
                  ? 'border-teal-600 bg-teal-50/60 shadow-md ring-2 ring-teal-100'
                  : 'border-slate-200 hover:border-teal-300 bg-white'
              }`}
            >
              <div>
                <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 mx-auto flex items-center justify-center mb-2">
                  <CalendarCheck2 className="w-4 h-4" />
                </div>
                <div className="font-bold text-slate-900 text-xs">1. Employee & Attendance</div>
                <div className="text-[10px] text-slate-500 mt-1">Personnel profiles & presence logs</div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] font-mono text-teal-700">
                Feeds days to Payroll →
              </div>
            </div>

            {/* Module 2 */}
            <div
              onClick={() => setSelectedNodeId('payroll-module')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer text-center flex flex-col justify-between ${
                selectedNodeId === 'payroll-module'
                  ? 'border-indigo-600 bg-indigo-50/60 shadow-md ring-2 ring-indigo-100'
                : 'border-slate-200 hover:border-indigo-300 bg-white'
              }`}
            >
              <div>
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-800 mx-auto flex items-center justify-center mb-2">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div className="font-bold text-slate-900 text-xs">2. Payroll Engine</div>
                <div className="text-[10px] text-slate-500 mt-1">Polymorphic virtual calculation</div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] font-mono text-indigo-700">
                Uses Attendance metrics
              </div>
            </div>

            {/* Module 3 */}
            <div
              onClick={() => setSelectedNodeId('performance-module')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer text-center flex flex-col justify-between ${
                selectedNodeId === 'performance-module'
                  ? 'border-amber-600 bg-amber-50/60 shadow-md ring-2 ring-amber-100'
                  : 'border-slate-200 hover:border-amber-300 bg-white'
              }`}
            >
              <div>
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 mx-auto flex items-center justify-center mb-2">
                  <Award className="w-4 h-4" />
                </div>
                <div className="font-bold text-slate-900 text-xs">3. Performance Evaluator</div>
                <div className="text-[10px] text-slate-500 mt-1">Weighted metric score appraiser</div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] font-mono text-amber-700">
                Computes rating tiers
              </div>
            </div>
          </div>

          <div className="text-slate-400 font-mono text-xs flex items-center gap-1">
            <ArrowDown className="w-4 h-4 text-slate-600" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400">All Modules Converge on Storage</span>
          </div>

          {/* Level 4: File Handling Layer */}
          <div
            onClick={() => setSelectedNodeId('file-handling')}
            className={`w-full max-w-lg p-4 rounded-2xl border-2 transition-all cursor-pointer text-center ${
              selectedNodeId === 'file-handling'
                ? 'border-slate-900 bg-slate-900 text-white shadow-lg ring-2 ring-slate-400'
                : 'border-slate-800 bg-slate-900/90 text-white hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center justify-center gap-2 font-bold text-sm">
              <HardDrive className="w-4 h-4 text-emerald-400" />
              <span>C++ File Handling Layer (std::fstream / .dat)</span>
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5 font-mono">
              employees.dat • attendance.dat • payroll.dat • performance.dat
            </div>
          </div>

          <div className="text-slate-400 font-mono text-xs flex items-center gap-1">
            <ArrowDown className="w-4 h-4 text-emerald-600" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400">Generates Reports & Logs</span>
          </div>

          {/* Level 5: Reports */}
          <div
            onClick={() => setSelectedNodeId('reports-tier')}
            className={`w-full max-w-md p-4 rounded-2xl border-2 transition-all cursor-pointer text-center ${
              selectedNodeId === 'reports-tier'
                ? 'border-emerald-600 bg-emerald-50/60 shadow-md ring-2 ring-emerald-100'
                : 'border-slate-200 hover:border-emerald-300 bg-white'
            }`}
          >
            <div className="flex items-center justify-center gap-2 text-slate-900 font-bold text-sm">
              <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
              <span>Reports & Audit Documentation Generator</span>
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Printable summaries, pay slips & CSV exports</div>
          </div>

        </div>
      </div>

      {/* Interactive Node Inspector Drawer / Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <activeNode.icon className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs uppercase font-semibold text-emerald-700 tracking-wider">
                {activeNode.category}
              </div>
              <h3 className="text-base font-bold text-slate-900">{activeNode.title}</h3>
              <p className="text-xs text-slate-500">{activeNode.subtitle}</p>
            </div>
          </div>

          <div className="text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-xl text-slate-700">
            Node ID: {activeNode.id}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* Left: Core Responsibilities & Classes */}
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Primary Responsibilities</span>
              </h4>
              <ul className="space-y-1.5 list-disc list-inside text-slate-600 pl-1">
                {activeNode.responsibilities.map((resp, i) => (
                  <li key={i} className="leading-relaxed">{resp}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-indigo-600" />
                <span>Associated C++ Classes & Structs</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeNode.cppClasses.map((cls, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-mono font-medium border border-slate-200"
                  >
                    {cls}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Methods & I/O Flow */}
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-emerald-600" />
                <span>Core C++ Member Function Signatures</span>
              </h4>
              <div className="bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-emerald-300 space-y-1 border border-slate-800 overflow-x-auto">
                {activeNode.methods.map((meth, i) => (
                  <div key={i} className="leading-tight">{meth};</div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Inputs</span>
                <span className="text-slate-700 leading-snug">{activeNode.inputs.join(', ')}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Outputs</span>
                <span className="text-slate-700 leading-snug">{activeNode.outputs.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
