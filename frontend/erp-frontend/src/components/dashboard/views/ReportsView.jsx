import React from 'react';
import { FileBarChart, Download, CheckCircle2, Award, TrendingUp, BookOpen } from 'lucide-react';
import { studentProfile, cgpaTrendData } from '../data/studentData';

export default function ReportsView() {
  const documents = [
    { title: "Consolidated Grade Sheet (Semesters 1 - 6)", type: "PDF", size: "1.4 MB", date: "Jul 2025" },
    { title: "Provisional Degree Progress Audit", type: "PDF", size: "850 KB", date: "Aug 2025" },
    { title: "Bonafide Student Certificate", type: "PDF", size: "320 KB", date: "Sep 2025" },
    { title: "Cumulative Attendance Transcript (7th Sem)", type: "PDF", size: "480 KB", date: "Oct 2025" }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Academic Reports & Transcripts
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Download certified grade sheets, attendance audits, and university transcripts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map((doc, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:border-orange-200 transition flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6500] flex items-center justify-center">
                <FileBarChart className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">{doc.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{doc.type} • {doc.size} • Issued {doc.date}</p>
              </div>
            </div>
            <button 
              onClick={() => alert(`Downloading ${doc.title}...`)}
              className="p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:text-[#FF6500] hover:border-orange-200 transition"
              title="Download Document"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
