import React, { useState } from 'react';
import { Users, Search, Mail, Phone, Download, Filter, CheckCircle2, ChevronRight } from 'lucide-react';
import { enrolledStudentsTeacher, teacherCourses } from '../data/teacherData';

export default function TeacherStudentsView() {
  const [search, setSearch] = useState('');
  const [filterCourse, setFilterCourse] = useState('ALL');

  const filtered = enrolledStudentsTeacher.filter(s => {
    const matchCourse = filterCourse === 'ALL' || s.course === filterCourse;
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                        s.rollNo.toLowerCase().includes(search.toLowerCase()) ||
                        s.email.toLowerCase().includes(search.toLowerCase());
    return matchCourse && matchSearch;
  });

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Student Directory</h1>
          <p className="text-sm text-gray-500 font-medium">Manage and track 186 enrolled students across all your active courses</p>
        </div>
        <button
          onClick={() => alert("Student roster exported.")}
          className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold rounded-xl shadow-2xs transition self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Roster CSV</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, roll number, or email..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 text-xs rounded-xl outline-none focus:border-[#FF6500] focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setFilterCourse('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              filterCourse === 'ALL' ? 'bg-[#FF6500] text-white shadow-2xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All Courses
          </button>
          {teacherCourses.map(c => (
            <button
              key={c.id}
              onClick={() => setFilterCourse(c.code)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                filterCourse === c.code ? 'bg-[#FF6500] text-white shadow-2xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c.code}
            </button>
          ))}
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-400 font-semibold">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Roll Number</th>
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Attendance</th>
                <th className="py-3 px-4">Current Grade</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-100 text-[#FF6500] font-bold text-xs flex items-center justify-center shrink-0">
                        {s.name.charAt(0)}
                      </div>
                      <span className="font-bold text-gray-900">{s.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-600">{s.rollNo}</td>
                  <td className="py-3 px-4">
                    <span className="font-extrabold text-[#FF6500] bg-orange-50 px-2 py-0.5 rounded-md">
                      {s.course}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-500 font-medium">{s.email}</td>
                  <td className="py-3 px-4 font-bold text-gray-800">{s.attendance}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                      Grade {s.currentGrade}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <a 
                      href={`mailto:${s.email}`}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-[#FF6500] hover:bg-orange-50 inline-block transition"
                      title={`Send email to ${s.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
