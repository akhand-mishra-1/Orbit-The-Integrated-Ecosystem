import React, { useState } from 'react';
import { X, CheckCircle, Clock, AlertCircle, Save, Check } from 'lucide-react';
import { teacherCourses, enrolledStudentsTeacher } from '../data/teacherData';

export default function MarkAttendanceModal({ isOpen, onClose, onAttendanceSaved }) {
  const [selectedCourse, setSelectedCourse] = useState('CSE301');
  const [attendanceDate, setAttendanceDate] = useState('2025-10-14');
  const [sessionType, setSessionType] = useState('Lecture (09:00 - 10:00 AM)');
  const [students, setStudents] = useState(() => 
    enrolledStudentsTeacher.map(s => ({ ...s, attendanceStatus: 'present' }))
  );
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleToggleStatus = (id, newStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, attendanceStatus: newStatus } : s));
  };

  const handleMarkAll = (status) => {
    setStudents(prev => prev.map(s => ({ ...s, attendanceStatus: status })));
  };

  const handleSave = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      if (onAttendanceSaved) onAttendanceSaved();
      onClose();
    }, 900);
  };

  const presentCount = students.filter(s => s.attendanceStatus === 'present').length;
  const absentCount = students.filter(s => s.attendanceStatus === 'absent').length;
  const lateCount = students.filter(s => s.attendanceStatus === 'late').length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-100 flex flex-col max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Mark Class Attendance</h3>
            <p className="text-xs text-gray-500">Record attendance for today's scheduled class</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters & Session selection */}
        <div className="p-6 border-b border-gray-100 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">Course</label>
              <select 
                value={selectedCourse} 
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#FF6500]"
              >
                {teacherCourses.map(c => (
                  <option key={c.id} value={c.code}>{c.code} - {c.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">Date</label>
              <input 
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#FF6500]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">Session Slot</label>
              <select
                value={sessionType}
                onChange={(e) => setSessionType(e.target.value)}
                className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-[#FF6500]"
              >
                <option>Lecture (09:00 - 10:00 AM)</option>
                <option>Lecture (11:00 - 12:00 PM)</option>
                <option>Lab Session (02:30 - 03:30 PM)</option>
              </select>
            </div>
          </div>

          {/* Quick Stats & Bulk Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200/50">
                Present: {presentCount}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-red-50 text-red-700 font-semibold border border-red-200/50">
                Absent: {absentCount}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 font-semibold border border-amber-200/50">
                Late: {lateCount}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleMarkAll('present')}
                className="text-xs font-semibold text-emerald-700 hover:bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 transition"
              >
                Mark All Present
              </button>
              <button 
                onClick={() => handleMarkAll('absent')}
                className="text-xs font-semibold text-red-700 hover:bg-red-50 px-2.5 py-1 rounded-lg border border-red-200 transition"
              >
                Mark All Absent
              </button>
            </div>
          </div>
        </div>

        {/* Student Roster Table */}
        <div className="flex-1 overflow-y-auto p-6 divide-y divide-gray-100">
          {students.map((student) => (
            <div key={student.id} className="py-2.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-[#FF6500] font-bold text-xs flex items-center justify-center">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">{student.name}</p>
                  <p className="text-[11px] text-gray-500">{student.rollNo} • {student.attendance} Overall</p>
                </div>
              </div>

              {/* Status Selector Pills */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleToggleStatus(student.id, 'present')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    student.attendanceStatus === 'present'
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  P
                </button>
                <button
                  onClick={() => handleToggleStatus(student.id, 'late')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    student.attendanceStatus === 'late'
                      ? 'bg-amber-500 text-white shadow-2xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  L
                </button>
                <button
                  onClick={() => handleToggleStatus(student.id, 'absent')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    student.attendanceStatus === 'absent'
                      ? 'bg-red-600 text-white shadow-2xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  A
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/70 flex items-center justify-between">
          <span className="text-xs text-gray-500 font-medium">
            Total Students in batch: {students.length}
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSuccess}
              className="px-5 py-2 text-xs font-bold text-white bg-[#FF6500] hover:bg-[#E55A00] rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              {isSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Submit Attendance</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
