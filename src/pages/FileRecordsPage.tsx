import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FileRecordInfo } from '../types';
import {
  HardDrive,
  Database,
  FileCode,
  CheckCircle2,
  Clock,
  Eye,
  Terminal,
  Shield,
  Layers,
  FileText,
  Binary,
  Code2,
  X,
  Copy,
} from 'lucide-react';

export const FileRecordsPage: React.FC = () => {
  const { fileRecords, showToast } = useApp();
  const [selectedFile, setSelectedFile] = useState<FileRecordInfo | null>(null);

  const handleCopySnippet = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast('C++ source snippet copied to clipboard.', 'success', 'Code Copied');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              C++ File Handling & Binary Storage Layer
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              fstream Persistence
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            UI representation of the non-volatile C++ binary data storage engine (<code className="font-mono">std::ios::binary</code>).
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-600" />
          <span>I/O Stream: Active</span>
        </div>
      </div>

      {/* Explicit Disclaimer Banner mandated by prompt */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3 shadow-xs">
        <Shield className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <div className="font-bold uppercase tracking-wider text-[11px] text-amber-900">
            Academic Architecture Representation Notice
          </div>
          <p className="text-amber-800 leading-relaxed">
            The data records shown below represent the <strong>C++ file-handling and persistent binary serialization layer</strong> (<code className="font-mono bg-amber-100 px-1 py-0.5 rounded font-bold">employees.dat</code>, <code className="font-mono bg-amber-100 px-1 py-0.5 rounded font-bold">attendance.dat</code>, <code className="font-mono bg-amber-100 px-1 py-0.5 rounded font-bold">payroll.dat</code>, <code className="font-mono bg-amber-100 px-1 py-0.5 rounded font-bold">performance.dat</code>). This is not browser localStorage or an external cloud SQL server — it models high-performance native binary file streams using standard C++ <code className="font-mono">std::fstream</code>.
          </p>
        </div>
      </div>

      {/* Card / Folder Grid of C++ Files */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fileRecords.map((file) => (
          <div
            key={file.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Card top */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center font-mono font-bold text-xs shadow-xs">
                    <Binary className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 font-mono text-sm flex items-center gap-1.5">
                      <span>{file.filename}</span>
                      <span className="text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {file.status}
                      </span>
                    </h3>
                    <div className="text-[11px] text-slate-500 font-mono">
                      {file.recordCount} Records • {(file.sizeBytes / 1024).toFixed(2)} KB
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedFile(file)}
                  className="p-2 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-xl transition-colors"
                  title="Inspect Binary Stream & C++ Struct"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                {file.description}
              </p>

              {/* C++ Struct Definition preview */}
              <div className="bg-slate-900 text-slate-200 p-3 rounded-xl font-mono text-[11px] overflow-x-auto border border-slate-800">
                <div className="text-slate-400 text-[10px] uppercase font-semibold mb-1 flex items-center justify-between">
                  <span>C++ Memory Struct Blueprint</span>
                  <span className="text-emerald-400">sizeof(record) = ~{Math.round(file.sizeBytes / (file.recordCount || 1))}B</span>
                </div>
                <code className="text-emerald-300 block">{file.cppStructName}</code>
              </div>
            </div>

            {/* Card footer */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-1.5 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Updated: {file.lastUpdated}</span>
              </div>

              <button
                onClick={() => setSelectedFile(file)}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
              >
                <span>View Stream Data</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Technical Summary of C++ OOP File Operations */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-emerald-600" />
          <span>Core C++ File Handling Architecture Specifications</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-1">1. Binary Stream Serialization</h4>
            <p className="text-slate-600 leading-relaxed">
              Uses <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-900">reinterpret_cast&lt;char*&gt;</code> to directly map memory structs to binary files on disk, achieving sub-millisecond I/O without JSON/XML parsing overhead.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-1">2. Non-Volatile Persistence</h4>
            <p className="text-slate-600 leading-relaxed">
              Records are appended with <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-900">std::ios::app</code>. All mutations survive application restarts and maintain structural integrity across process runs.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-1">3. Error State Verification</h4>
            <p className="text-slate-600 leading-relaxed">
              Every read/write operation is checked using <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-900">file.good()</code>, <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-900">file.fail()</code>, and <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-900">file.eof()</code> ensuring zero corrupt writes.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FILE STREAM INSPECTOR MODAL */}
      {/* ========================================================================= */}
      {selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center font-mono">
                  <Binary className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-mono">{selectedFile.filename}</h3>
                  <p className="text-xs text-slate-500">Binary Record Stream & Memory Inspector</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedFile(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              {/* File stats bar */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Record Count</span>
                  <span className="text-sm font-bold text-slate-900">{selectedFile.recordCount} Entries</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Byte Size</span>
                  <span className="text-sm font-bold text-emerald-700">{selectedFile.sizeBytes} Bytes</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Storage Mode</span>
                  <span className="text-xs font-bold text-indigo-700">std::ios::binary</span>
                </div>
              </div>

              {/* Raw Binary Hex Dump Preview */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Simulated Binary Stream (Hex Dump)</span>
                  <span className="text-[11px] font-mono text-slate-400">Offset | Hex Data | ASCII</span>
                </div>
                <div className="bg-slate-950 text-emerald-400 p-3 rounded-xl font-mono text-[11px] space-y-1 overflow-x-auto border border-slate-800">
                  {selectedFile.rawPreview.map((line, idx) => (
                    <div key={idx} className="leading-tight">{line}</div>
                  ))}
                </div>
              </div>

              {/* C++ Implementation snippet */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>C++ fstream Handler Function</span>
                  <button
                    onClick={() => handleCopySnippet(selectedFile.sampleCppCode)}
                    className="text-xs text-emerald-700 hover:text-emerald-800 flex items-center gap-1 font-medium"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy C++ Code</span>
                  </button>
                </div>
                <div className="bg-slate-900 text-slate-200 p-3.5 rounded-xl font-mono text-[11px] overflow-x-auto border border-slate-800">
                  <pre className="text-emerald-300 leading-relaxed whitespace-pre-wrap">
                    {selectedFile.sampleCppCode}
                  </pre>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedFile(null)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
