import React, { useState } from 'react';
import { GraduationCap, Download, Search, Filter, Award } from 'lucide-react';
import { teacherCourses } from '../data/teacherData';

export default function TeacherGradebookView() {
  const [course, setCourse] = useState('CSE301');

  const gradebookRows = [
    { rollNo: "21BCS101", name: "Aarav Sharma", q1: 18, q2: 19, a1: 19, a2: 18, midSem: 44, totalPercent: 91, grade: "A+" },
    { rollNo: "21BCS102", name: "Neha Verma", q1: 19, q2: 20, a1: 20, a2: 20, midSem: 47, totalPercent: 96, grade: "A+" },
    { rollNo: "21BCS103", name: "Rohit Kumar", q1: 16, q2: 15, a1: 17, a2: 16, midSem: 38, totalPercent: 78, grade: "B+" },
    { rollNo: "21BCS104", name: "Priya Singh", q1: 17, q2: 18, a1: 19, a2: 18, midSem: 42, totalPercent: 87, grade: "A" },
    { rollNo: "21BCS105", name: "Karan Patel", q1: 14, q2: 15, a1: 15, a2: 14, midSem: 34, totalPercent: 72, grade: "B" },
    { rollNo: "21BCS106", name: "Ananya Iyer", q1: 20, q2: 19, a1: 20, a2: 19, midSem: 48, totalPercent: 97, grade: "A+" },
    { rollNo: "21BCS107", name: "Devansh Rastogi", q1: 16, q2: 17, a1: 18, a2: 17, midSem: 40, totalPercent: 83, grade: "A" },
    { rollNo: "21BCS108", name: "Akhand Mishra", q1: 18, q2: 19, a1: 19, a2: 18, midSem: 43, totalPercent: 89, grade: "A" },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Gradebook & Marksheet</h1>
          <p className="text-sm text-gray-500 font-medium">Record marks, compute weighted course scores, and export final transcripts</p>
        </div>
        <button
          onClick={() => alert("Official Gradebook CSV downloaded.")}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-2xs transition self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Official Gradebook</span>
        </button>
      </div>

      {/* Course Selection Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          {teacherCourses.map(c => (
            <button
              key={c.id}
              onClick={() => setCourse(c.code)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                course === c.code ? 'bg-[#FF6500] text-white shadow-2xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c.code} - {c.title}
            </button>
          ))}
        </div>
      </div>

      {/* Grade Distribution Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold block">Class Average</span>
          <span className="text-2xl font-black text-gray-900 mt-1 block">82.4%</span>
          <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">Top performing batch</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold block">A+ / A Grades</span>
          <span className="text-2xl font-black text-emerald-600 mt-1 block">68 Students</span>
          <span className="text-[10px] text-gray-400 font-medium block mt-0.5">56% of class</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold block">B+ / B Grades</span>
          <span className="text-2xl font-black text-blue-600 mt-1 block">48 Students</span>
          <span className="text-[10px] text-gray-400 font-medium block mt-0.5">40% of class</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <span className="text-xs text-gray-400 font-semibold block">Need Remedial</span>
          <span className="text-2xl font-black text-amber-500 mt-1 block">4 Students</span>
          <span className="text-[10px] text-gray-400 font-medium block mt-0.5">&lt; 60% aggregate</span>
        </div>
      </div>

      {/* Gradebook Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">
            Evaluation Register - {course}
          </h3>
          <span className="text-xs text-gray-400 font-medium">Weights: Quizzes 20% | Assignments 30% | Mid-Sem 50%</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-400 font-semibold">
                <th className="py-3 px-4">Roll No</th>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4 text-center">Quiz 1 (20)</th>
                <th className="py-3 px-4 text-center">Quiz 2 (20)</th>
                <th className="py-3 px-4 text-center">Asg 1 (20)</th>
                <th className="py-3 px-4 text-center">Asg 2 (20)</th>
                <th className="py-3 px-4 text-center">Mid-Sem (50)</th>
                <th className="py-3 px-4 text-center">Total %</th>
                <th className="py-3 px-4 text-right">Final Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {gradebookRows.map((r, idx) => (
                <tr key={idx} className="hover:bg-gray-50/60 transition">
                  <td className="py-3 px-4 font-bold text-gray-700">{r.rollNo}</td>
                  <td className="py-3 px-4 font-bold text-gray-900">{r.name}</td>
                  <td className="py-3 px-4 text-center font-medium text-gray-600">{r.q1}</td>
                  <td className="py-3 px-4 text-center font-medium text-gray-600">{r.q2}</td>
                  <td className="py-3 px-4 text-center font-medium text-gray-600">{r.a1}</td>
                  <td className="py-3 px-4 text-center font-medium text-gray-600">{r.a2}</td>
                  <td className="py-3 px-4 text-center font-bold text-gray-800">{r.midSem}</td>
                  <td className="py-3 px-4 text-center font-black text-[#FF6500]">{r.totalPercent}%</td>
                  <td className="py-3 px-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {r.grade}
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
}
