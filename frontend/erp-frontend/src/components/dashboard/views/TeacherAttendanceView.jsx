import React, { useState } from 'react';
import { CalendarCheck, Users, Search, Download, Check, X, Clock, Filter, Plus } from 'lucide-react';
import { teacherCourses, enrolledStudentsTeacher } from '../data/teacherData';

export default function TeacherAttendanceView({ onOpenMarkAttendance }) {
  const [selectedCourse, setSelectedCourse] = useState('CSE301');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('2025-10-14');

  const filteredStudents = enrolledStudentsTeacher.filter(s => 
    (selectedCourse === 'ALL' || s.course === selectedCourse) &&
    (s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Class Attendance Registry</h1>
          <p className="text-sm text-gray-500 font-medium">Record daily attendance, view student presence % and compliance</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => alert("Attendance summary CSV downloaded successfully.")}
            className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold rounded-xl shadow-2xs transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={onOpenMarkAttendance}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-2xs transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Mark Attendance</span>
          </button>
        </div>
      </div>

      {/* Course & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedCourse('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              selectedCourse === 'ALL' 
                ? 'bg-[#FF6500] text-white shadow-2xs' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All Courses
          </button>
          {teacherCourses.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCourse(c.code)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedCourse === c.code 
                  ? 'bg-[#FF6500] text-white shadow-2xs' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c.code}
            </button>
          ))}
        </div>

        {/* Search & Date */}
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student or roll no..."
              className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 text-xs rounded-xl outline-none focus:border-[#FF6500]"
            />
          </div>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-xs bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-xl outline-none focus:border-[#FF6500]"
          />
        </div>
      </div>

      {/* Attendance Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 font-semibold block">Average Attendance</span>
            <span className="text-2xl font-black text-emerald-600 block mt-1">91.4%</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Check className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 font-semibold block">Eligible (&gt; 75%)</span>
            <span className="text-2xl font-black text-gray-900 block mt-1">178 Students</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 font-semibold block">Critical Warning (&lt; 75%)</span>
            <span className="text-2xl font-black text-red-500 block mt-1">8 Students</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Students Attendance Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">
            Attendance Log for {selectedCourse} ({filteredStudents.length} Students)
          </h3>
          <span className="text-xs text-gray-400">Date: {selectedDate}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-400 font-semibold">
                <th className="py-3 px-4">Roll No</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Cumulative Attendance</th>
                <th className="py-3 px-4">Compliance Status</th>
                <th className="py-3 px-4 text-right">Quick Mark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((s) => {
                const attNum = parseInt(s.attendance);
                return (
                  <tr key={s.id} className="hover:bg-gray-50/60 transition">
                    <td className="py-3 px-4 font-bold text-gray-700">{s.rollNo}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-orange-100 text-[#FF6500] font-bold text-xs flex items-center justify-center">
                          {s.name.charAt(0)}
                        </div>
                        <span className="font-bold text-gray-900">{s.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-600">{s.course}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            style={{ width: s.attendance }} 
                            className={`h-full rounded-full ${attNum < 80 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                          />
                        </div>
                        <span className="font-bold text-gray-800">{s.attendance}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        attNum >= 85 ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/60' :
                        attNum >= 75 ? 'bg-blue-50 text-blue-600 border border-blue-200/60' :
                        'bg-red-50 text-red-600 border border-red-200/60'
                      }`}>
                        {attNum >= 75 ? 'Eligible for Exams' : 'Attendance Shortage'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button 
                        onClick={onOpenMarkAttendance}
                        className="text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] hover:underline"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
