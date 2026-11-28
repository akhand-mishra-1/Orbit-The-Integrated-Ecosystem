import React, { useState } from 'react';
import { 
  CalendarCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  Download,
  Info
} from 'lucide-react';
import { attendanceDetails, miniCalendar } from '../data/studentData';

export default function AttendanceView() {
  const [currentMonth, setCurrentMonth] = useState('October 2025');
  const [selectedDayInfo, setSelectedDayInfo] = useState(null);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Attendance
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Track your class attendance and records.
          </p>
        </div>

        <button 
          onClick={() => alert("Downloading official monthly attendance certificate...")}
          className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-50 text-xs sm:text-sm font-semibold text-gray-700 border border-gray-200 rounded-xl shadow-2xs transition self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#FF6500]" />
          <span>Download Statement</span>
        </button>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Overall Attendance</span>
            <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>{attendanceDetails.change}</span>
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            {attendanceDetails.percentage}%
          </div>
          <p className="text-xs text-gray-400 mt-1 font-medium">Requirement: 75% minimum</p>
        </div>

        {/* Stat 2 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
          <span className="text-xs font-semibold text-gray-500">Classes Attended</span>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            {attendanceDetails.present} / {attendanceDetails.totalClasses}
          </div>
          <p className="text-xs text-emerald-600 mt-1 font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Regular attendance streak</span>
          </p>
        </div>

        {/* Stat 3 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
          <span className="text-xs font-semibold text-gray-500">Classes Missed</span>
          <div className="text-2xl sm:text-3xl font-extrabold text-rose-500 mt-2">
            {attendanceDetails.absent}
          </div>
          <p className="text-xs text-gray-400 mt-1 font-medium">Safe margin: 8 remaining</p>
        </div>

        {/* Stat 4 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs">
          <span className="text-xs font-semibold text-gray-500">Approved Leave</span>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 mt-2">
            {attendanceDetails.leave}
          </div>
          <p className="text-xs text-gray-400 mt-1 font-medium">Medical slip verified</p>
        </div>
      </div>

      {/* Main 2-Col Grid: Attendance Calendar (Left) & Course-wise (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Attendance Calendar (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-gray-50">
            <h2 className="text-base font-bold text-[#111827]">Attendance Calendar</h2>
            
            {/* Month Navigation */}
            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-gray-800">{currentMonth}</span>
              <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 text-center text-xs font-bold text-gray-400 mt-5 mb-2">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 text-center gap-y-3 gap-x-1">
            {miniCalendar.calendarGrid.map((cell, idx) => {
              const isToday = cell.isToday;
              const isAbsent = cell.day === 8;
              const isLeave = cell.day === 14;
              const isPresent = cell.isCurrent && !cell.isPrevMonth && !cell.isNextMonth && cell.day <= 15 && !isAbsent && !isLeave;

              return (
                <div 
                  key={idx}
                  onClick={() => setSelectedDayInfo(cell)}
                  className="h-10 flex flex-col items-center justify-center relative cursor-pointer group"
                >
                  <span className={`
                    w-8 h-8 flex items-center justify-center rounded-xl text-xs font-bold transition
                    ${isToday ? 'bg-[#FF6500] text-white shadow-xs' : ''}
                    ${cell.isPrevMonth || cell.isNextMonth ? 'text-gray-300' : 'text-gray-700 group-hover:bg-gray-100'}
                  `}>
                    {cell.day}
                  </span>

                  {/* Status Indicator Dot */}
                  {cell.isCurrent && cell.day <= 15 && !cell.isPrevMonth && (
                    <span className={`
                      w-1.5 h-1.5 rounded-full mt-0.5
                      ${isToday ? 'bg-white' : ''}
                      ${isPresent && !isToday ? 'bg-emerald-500' : ''}
                      ${isAbsent ? 'bg-rose-500' : ''}
                      ${isLeave && !isToday ? 'bg-amber-500' : ''}
                    `} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-8 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-500">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Present</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span>Absent</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>Leave</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              <span>Not Marked</span>
            </div>
          </div>
        </div>

        {/* Course-wise Attendance (5 Cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-50">
              <h2 className="text-base font-bold text-[#111827]">Course-wise Attendance</h2>
              <span className="text-xs text-gray-400 font-medium">Current Semester</span>
            </div>

            <div className="mt-5 space-y-4">
              {attendanceDetails.courseWise.map((c) => (
                <div key={c.code} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-gray-900">{c.name}</span>
                      <span className="text-[11px] text-gray-400 ml-1.5">({c.code})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 text-[11px]">{c.attended}/{c.total} classes</span>
                      <span className={`font-black ${c.percentage < 80 ? 'text-amber-500' : 'text-emerald-600'}`}>
                        {c.percentage}%
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        c.percentage < 80 ? 'bg-amber-400' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${c.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Warning / Advisory alert banner */}
          <div className="mt-6 p-4 rounded-xl bg-orange-50/70 border border-orange-200/80 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
            <p className="text-xs text-gray-700 leading-snug">
              <strong>Attendance Policy:</strong> Maintain at least 75% attendance in all courses to be eligible for the End-Semester Examinations without condonation fees.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
