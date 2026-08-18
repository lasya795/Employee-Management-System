import React, { useState } from 'react';
import { OOP_CONCEPTS } from '../data/mockData';
import { OOPConceptInfo } from '../types';
import {
  GraduationCap,
  Boxes,
  ShieldCheck,
  GitFork,
  RefreshCw,
  HardDrive,
  Copy,
  CheckCircle2,
  Code2,
  Terminal,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OOPConceptsPage: React.FC = () => {
  const { showToast } = useApp();
  const [selectedConcept, setSelectedConcept] = useState<OOPConceptInfo>(OOP_CONCEPTS[0]);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast('C++ OOP code snippet copied to clipboard.', 'success', 'Code Copied');
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Boxes':
        return <Boxes className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'GitFork':
        return <GitFork className="w-5 h-5" />;
      case 'RefreshCw':
        return <RefreshCw className="w-5 h-5" />;
      case 'HardDrive':
        return <HardDrive className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Advanced C++ OOP Concepts & Academic Mapping
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-mono font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              5 Core Pillars
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Learn how foundational Object-Oriented Programming paradigms are architecturally implemented across our C++ Employee Management System.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-emerald-600" />
          <span>Academic C++ Guide</span>
        </div>
      </div>

      {/* 5 Concept Selector Tabs/Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {OOP_CONCEPTS.map((concept) => {
          const isSelected = selectedConcept.id === concept.id;
          return (
            <button
              key={concept.id}
              onClick={() => setSelectedConcept(concept)}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/60 shadow-md ring-2 ring-emerald-100'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div>
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${
                    isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {getIcon(concept.iconName)}
                </div>
                <h3 className="font-bold text-xs text-slate-900 leading-snug">{concept.title}</h3>
                <div className="text-[11px] text-slate-500 mt-1 line-clamp-1">{concept.subtitle}</div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] font-mono text-emerald-700 truncate">
                {concept.mappedModule.split(' ')[0]} Module
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Concept Deep-Dive Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center shadow-xs">
              {getIcon(selectedConcept.iconName)}
            </div>
            <div>
              <div className="text-xs uppercase font-bold text-emerald-700 tracking-wider">
                {selectedConcept.mappedModule}
              </div>
              <h2 className="text-lg font-bold text-slate-900">{selectedConcept.title}</h2>
              <p className="text-xs text-slate-500">{selectedConcept.subtitle}</p>
            </div>
          </div>

          <button
            onClick={() => handleCopyCode(selectedConcept.cppSnippet)}
            className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors border border-emerald-200 flex items-center gap-1.5 self-start sm:self-center"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy C++ Snippet</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          
          {/* Left Column: Explanations & Principles (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h3 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>Concept Overview</span>
              </h3>
              <p className="text-slate-600 leading-relaxed">{selectedConcept.description}</p>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Architectural Principles & Rules</span>
              </h3>
              <ul className="space-y-1.5 list-disc list-inside text-slate-600 pl-1">
                {selectedConcept.keyPrinciples.map((prin, i) => (
                  <li key={i} className="leading-relaxed">{prin}</li>
                ))}
              </ul>
            </div>

            {/* Real World Analogy */}
            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-950">
              <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wider block mb-1">
                Real-World Organizational Analogy
              </span>
              <p className="text-amber-900 leading-relaxed text-xs">
                {selectedConcept.realWorldAnalogy}
              </p>
            </div>
          </div>

          {/* Right Column: Code Snippet (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-slate-500" />
                <span>Production C++ Code Implementation</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">Standard C++20 / OOP Header</span>
            </div>

            <div className="flex-1 bg-slate-950 text-slate-100 p-4 rounded-xl font-mono text-[11px] overflow-x-auto border border-slate-800 shadow-inner">
              <pre className="text-emerald-300 leading-relaxed whitespace-pre-wrap">
                {selectedConcept.cppSnippet}
              </pre>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
