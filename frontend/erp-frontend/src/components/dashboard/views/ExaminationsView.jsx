import React from 'react';
import { GraduationCap, Calendar, Clock, MapPin, Download, AlertCircle, FileText } from 'lucide-react';

export default function ExaminationsView() {
  const exams = [
    { code: "CS301", name: "Data Structures and Algorithms", date: "Nov 10, 2025", time: "10:00 AM - 01:00 PM", room: "Exam Hall 1 (Seat #42)", credits: 4 },
    { code: "CS302", name: "Database Management Systems", date: "Nov 12, 2025", time: "10:00 AM - 01:00 PM", room: "Exam Hall 1 (Seat #42)", credits: 4 },
    { code: "CS303", name: "Operating Systems", date: "Nov 14, 2025", time: "10:00 AM - 01:00 PM", room: "Exam Hall 2 (Seat #18)", credits: 4 },
    { code: "CS304", name: "Computer Networks", date: "Nov 17, 2025", time: "10:00 AM - 01:00 PM", room: "Exam Hall 1 (Seat #42)", credits: 3 },
    { code: "CS305", name: "Software Engineering", date: "Nov 19, 2025", time: "10:00 AM - 01:00 PM", room: "Exam Hall 3 (Seat #06)", credits: 3 }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Examinations & Hall Ticket
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Mid-Semester Examination Schedule • Academic Year 2025-26.
          </p>
        </div>

        <button 
          onClick={() => alert("Downloading verified Hall Ticket (Signed PDF)...")}
          className="flex items-center gap-2 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Download Hall Ticket</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
        <h3 className="text-base font-bold text-[#111827] pb-3 border-b border-gray-100">
          Examination Timetable & Seating Allocations
        </h3>

        <div className="divide-y divide-gray-50 mt-2">
          {exams.map((ex) => (
            <div key={ex.code} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#FF6500] bg-orange-50 px-2.5 py-0.5 rounded-md">{ex.code}</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1">{ex.name}</h4>
                <div className="flex items-center gap-3 text-xs text-gray-400 mt-1 font-medium">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{ex.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{ex.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100 text-xs">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="font-bold text-gray-700">{ex.room}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
