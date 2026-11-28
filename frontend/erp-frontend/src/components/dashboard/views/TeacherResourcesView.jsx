import React, { useState } from 'react';
import { FolderArchive, Download, UploadCloud, FileText, Search, Plus } from 'lucide-react';
import { teacherCourses } from '../data/teacherData';

export default function TeacherResourcesView({ onOpenUploadMaterial }) {
  const [selectedCourse, setSelectedCourse] = useState('ALL');

  const resources = [
    { id: 1, title: "Lecture 08: Balanced Binary Search Trees & Rotations.pdf", course: "CSE301", size: "4.2 MB", date: "Oct 12, 2025", type: "Slides" },
    { id: 2, title: "Lab Sheet 03: AVL Tree Implementation in C++.pdf", course: "CSE301", size: "1.8 MB", date: "Oct 10, 2025", type: "Lab Manual" },
    { id: 3, title: "Chapter 3: Relational Algebra & SQL Query Optimization.pptx", course: "CSE302", size: "8.5 MB", date: "Oct 08, 2025", type: "Slides" },
    { id: 4, title: "DBMS Lab Manual: MySQL Triggers & Stored Procedures.pdf", course: "CSE302", size: "2.1 MB", date: "Oct 04, 2025", type: "Lab Manual" },
    { id: 5, title: "Operating Systems: Process Synchronization & Semaphores.pdf", course: "CSE303", size: "5.4 MB", date: "Sep 29, 2025", type: "Notes" },
    { id: 6, title: "Computer Networks: Subnetting & CIDR Calculation Cheatsheet.pdf", course: "CSE304", size: "1.1 MB", date: "Sep 25, 2025", type: "Cheatsheet" }
  ];

  const filtered = resources.filter(r => selectedCourse === 'ALL' || r.course === selectedCourse);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Academic Resources & Materials</h1>
          <p className="text-sm text-gray-500 font-medium">Lecture slide decks, problem sets, lab manuals, and supplementary reading</p>
        </div>
        <button
          onClick={onOpenUploadMaterial}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-2xs transition self-start sm:self-auto"
        >
          <UploadCloud className="w-3.5 h-3.5" />
          <span>Upload Material</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto bg-white p-3 rounded-2xl border border-gray-100 shadow-2xs">
        <button
          onClick={() => setSelectedCourse('ALL')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            selectedCourse === 'ALL' ? 'bg-[#FF6500] text-white shadow-2xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          All Materials
        </button>
        {teacherCourses.map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedCourse(c.code)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              selectedCourse === c.code ? 'bg-[#FF6500] text-white shadow-2xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {c.code}
          </button>
        ))}
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(r => (
          <div key={r.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col justify-between hover:shadow-md transition">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#FF6500] bg-orange-50 px-2.5 py-0.5 rounded-md">
                  {r.course}
                </span>
                <span className="text-xs text-gray-400 font-medium">{r.type}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mt-3 line-clamp-2 min-h-[40px]">
                {r.title}
              </h3>
              <p className="text-xs text-gray-400 mt-2 font-medium">{r.size} • Uploaded {r.date}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                Available to Students
              </span>
              <button 
                onClick={() => alert(`Downloading ${r.title}`)}
                className="flex items-center gap-1 text-xs font-semibold text-[#FF6500] hover:underline"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
