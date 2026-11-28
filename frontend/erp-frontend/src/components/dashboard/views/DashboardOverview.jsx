import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  FileText, 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  Megaphone, 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  MoreVertical, 
  Layers, 
  Database, 
  Cpu, 
  Network, 
  Globe, 
  Info, 
  Bell 
} from 'lucide-react';
import { 
  studentProfile, 
  dashboardStats, 
  todaySchedule, 
  recentActivities, 
  miniCalendar, 
  coursesList, 
  upcomingDeadlines, 
  attendanceOverview, 
  performanceOverview, 
  noticesBrief 
} from '../data/studentData';

export default function DashboardOverview({ onNavigate, selectedSemester, onSelectSemester }) {
  const [semesterDropdownOpen, setSemesterDropdownOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState('October 2025');

  // Chart coordinates for Performance Overview
  const pWidth = 240;
  const pHeight = 110;
  const pPadX = 24;
  const pPadY = 16;
  const minY = 0;
  const maxY = 10;

  const points = performanceOverview.monthlyPoints.map((pt, i) => {
    const x = pPadX + (i / (performanceOverview.monthlyPoints.length - 1)) * (pWidth - pPadX * 2);
    const y = pHeight - pPadY - ((pt.score - minY) / (maxY - minY)) * (pHeight - pPadY * 2);
    return { ...pt, x, y };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      
      {/* 1. Header Greeting & Controls Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#111827] tracking-tight">
            Good Morning, {studentProfile.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-0.5">
            Here's what's happening on your campus today.
          </p>
        </div>

        {/* Right side: Date & Semester Dropdown */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <span className="text-xs sm:text-sm font-semibold text-gray-600 bg-white border border-gray-200 px-3.5 py-2 rounded-xl shadow-2xs">
            {studentProfile.currentDate}
          </span>

          <div className="relative">
            <button
              onClick={() => setSemesterDropdownOpen(!semesterDropdownOpen)}
              className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-800 bg-white border border-gray-200 hover:border-gray-300 px-3.5 py-2 rounded-xl shadow-2xs transition"
            >
              <span>{selectedSemester || studentProfile.currentSemester}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {semesterDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50">
                {studentProfile.semesters.map((sem) => (
                  <button
                    key={sem}
                    onClick={() => {
                      onSelectSemester(sem);
                      setSemesterDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm transition flex items-center justify-between ${
                      (selectedSemester || studentProfile.currentSemester) === sem 
                        ? 'text-[#FF6500] font-bold bg-orange-50/70' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{sem}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Top Metric Cards Row (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* Card 1: My Courses */}
        <div 
          onClick={() => onNavigate('courses')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FFF5EE] text-[#FF6500] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <BookOpen className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500">{studentProfile.department ? "My Courses" : "Courses"}</span>
            <div className="text-2xl font-black text-[#111827] leading-tight">
              {dashboardStats.myCourses.count}
            </div>
            <span className="text-xs text-gray-400 font-medium">{dashboardStats.myCourses.subtitle}</span>
          </div>
        </div>

        {/* Card 2: Attendance */}
        <div 
          onClick={() => onNavigate('attendance')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Users className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500">Attendance</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-[#111827] leading-tight">
                {dashboardStats.attendance.percentage}%
              </span>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md flex items-center">
                {dashboardStats.attendance.change}
              </span>
            </div>
            <span className="text-xs text-gray-400 font-medium">{dashboardStats.attendance.subtitle}</span>
          </div>
        </div>

        {/* Card 3: Pending Assignments */}
        <div 
          onClick={() => onNavigate('assessments')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FFF5EE] text-[#FF6500] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <FileText className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500">Pending Assignments</span>
            <div className="text-2xl font-black text-[#111827] leading-tight">
              {dashboardStats.pendingAssignments.count}
            </div>
            <span className="text-xs text-gray-400 font-medium">{dashboardStats.pendingAssignments.subtitle}</span>
          </div>
        </div>

        {/* Card 4: CGPA */}
        <div 
          onClick={() => onNavigate('profile')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FFF5EE] text-[#FF6500] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Star className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500">CGPA</span>
            <div className="text-2xl font-black text-[#111827] leading-tight">
              {dashboardStats.cgpa.value}
            </div>
            <span className="text-xs text-gray-400 font-medium">{dashboardStats.cgpa.subtitle}</span>
          </div>
        </div>

      </div>

      {/* 3. Middle 3-Column Row: Today's Schedule | Recent Activity | Calendar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Col 1: Today's Schedule */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-50">
              <h2 className="text-sm font-bold text-[#111827]">Today's Schedule</h2>
              <button 
                onClick={() => onNavigate('timetable')}
                className="text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Timeline */}
            <div className="mt-5 space-y-4 relative before:absolute before:left-[5px] before:top-2 before:bottom-3 before:w-[2px] before:bg-orange-100">
              {todaySchedule.map((slot) => {
                const isBreak = slot.type === 'break';
                return (
                  <div key={slot.id} className="relative flex items-start gap-3.5 pl-5 group">
                    {/* Circle Dot Marker */}
                    <span className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-[#FF6500] ring-4 ring-orange-50 transition-transform group-hover:scale-125" />

                    {/* Time */}
                    <div className="w-20 shrink-0">
                      <span className="text-xs font-semibold text-gray-400">{slot.time}</span>
                    </div>

                    {/* Class Details */}
                    <div className="flex-1">
                      <p className={`text-xs font-bold ${isBreak ? 'text-gray-500' : 'text-[#111827]'}`}>
                        {slot.subject}
                      </p>
                      {slot.room && (
                        <p className="text-[11px] text-gray-400 mt-0.5 font-medium">
                          {slot.room}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Col 2: Recent Activity */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-50">
              <h2 className="text-sm font-bold text-[#111827]">Recent Activity</h2>
              <button 
                onClick={() => onNavigate('notices')}
                className="text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex items-start gap-3 p-1 rounded-xl hover:bg-gray-50/70 transition">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    act.iconType === 'check' 
                      ? 'bg-emerald-50 text-emerald-600' 
                      : 'bg-orange-50 text-[#FF6500]'
                  }`}>
                    {act.iconType === 'doc' && <FileText className="w-4 h-4" />}
                    {act.iconType === 'check' && <CheckCircle2 className="w-4 h-4" />}
                    {act.iconType === 'megaphone' && <Megaphone className="w-4 h-4" />}
                    {act.iconType === 'award' && <Award className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#111827] leading-snug truncate">
                      {act.title}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5 font-medium">
                      {act.subject} • {act.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Col 3: Calendar */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-50">
              <h2 className="text-sm font-bold text-[#111827]">Calendar</h2>
              <button 
                onClick={() => onNavigate('calendar')}
                className="text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Month Navigation */}
            <div className="flex items-center justify-between mt-3 px-1">
              <button className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-gray-800">{calendarMonth}</span>
              <button className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 text-center text-[10px] font-bold text-gray-400 mt-3 mb-1">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            {/* Calendar Days Matrix */}
            <div className="grid grid-cols-7 text-center text-xs gap-y-1">
              {miniCalendar.calendarGrid.slice(0, 35).map((cell, idx) => {
                return (
                  <div key={idx} className="h-7 flex flex-col items-center justify-center relative">
                    <span className={`
                      w-6 h-6 flex items-center justify-center rounded-full text-xs font-medium transition
                      ${cell.isToday ? 'bg-[#FF6500] text-white font-bold shadow-xs' : ''}
                      ${cell.isPrevMonth || cell.isNextMonth ? 'text-gray-300' : 'text-gray-700 hover:bg-gray-100'}
                    `}>
                      {cell.day}
                    </span>
                    {cell.hasDot && !cell.isToday && (
                      <span className="absolute bottom-0 w-1 h-1 rounded-full bg-[#FF6500]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* 4. Courses & Upcoming Deadlines Row: Left (My Courses 4 cards) | Right (Upcoming Deadlines 3 items) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Left (2/3 width): My Courses */}
        <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-gray-50">
            <h2 className="text-sm font-bold text-[#111827]">My Courses</h2>
            <button 
              onClick={() => onNavigate('courses')}
              className="text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 transition"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 4 Course Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {coursesList.map((course) => {
              return (
                <div 
                  key={course.id}
                  onClick={() => onNavigate('courses')}
                  className="p-4 rounded-xl border border-gray-100/90 hover:border-orange-200 hover:shadow-xs transition bg-white cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#FF6500] flex items-center justify-center group-hover:scale-105 transition-transform">
                          {course.code === 'CS301' && <Layers className="w-4 h-4" />}
                          {course.code === 'CS302' && <Database className="w-4 h-4" />}
                          {course.code === 'CS303' && <Cpu className="w-4 h-4" />}
                          {course.code === 'CS304' && <Network className="w-4 h-4" />}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{course.code}</span>
                          <h3 className="text-xs sm:text-sm font-bold text-[#111827] group-hover:text-[#FF6500] transition line-clamp-1">
                            {course.title}
                          </h3>
                        </div>
                      </div>
                      <button className="text-gray-300 hover:text-gray-600 p-1">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4 space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-400 font-medium">Progress</span>
                        <span className="font-bold text-gray-700">{course.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${course.code === 'CS304' ? 'bg-[#10B981]' : 'bg-[#FF6500]'} rounded-full`} 
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Current Grade Tag */}
                  <div className="mt-3 pt-2.5 border-t border-gray-50 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-gray-900">{course.grade}</span>
                    <span className="text-[11px] text-gray-400 font-medium">{course.gradeLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right (1/3 width): Upcoming Deadlines */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-50">
              <h2 className="text-sm font-bold text-[#111827]">Upcoming Deadlines</h2>
              <button 
                onClick={() => onNavigate('assessments')}
                className="text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* List */}
            <div className="mt-4 space-y-4">
              {upcomingDeadlines.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-3 group">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#FF6500] flex items-center justify-center shrink-0 mt-0.5">
                      {item.iconType === 'doc' ? <FileText className="w-4 h-4" /> : <Globe className="w-4 h-4 text-blue-500" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#111827] group-hover:text-[#FF6500] transition">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-gray-400 font-medium">
                        {item.course}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[11px] text-gray-400 font-medium block">
                      {item.dueDate}
                    </span>
                    <span className={`text-[11px] font-bold block mt-0.5 ${
                      item.badgeType === 'urgent' ? 'text-rose-500' : 'text-[#FF6500]'
                    }`}>
                      {item.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 5. Bottom 3-Column Row: Attendance Overview | Performance Overview | Notices */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Col 1: Attendance Overview */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between pb-3.5 border-b border-gray-50">
            <h2 className="text-sm font-bold text-[#111827]">Attendance Overview</h2>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
              <span>This Month</span>
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-around gap-4">
            {/* Donut Chart SVG */}
            <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#F3F4F6"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#10B981"
                  strokeWidth="8"
                  strokeDasharray={`${87 * 2.387} ${100 * 2.387}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-[#111827] leading-none">
                  {attendanceOverview.percentage}%
                </span>
                <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-1">
                  {attendanceOverview.label}
                </span>
              </div>
            </div>

            {/* Legend Stats */}
            <div className="space-y-1.5 text-xs flex-1 max-w-[130px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-gray-500 text-[11px]">Present</span>
                </div>
                <span className="font-bold text-gray-800 text-[11px]">{attendanceOverview.present}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF6500]" />
                  <span className="text-gray-500 text-[11px]">Absent</span>
                </div>
                <span className="font-bold text-gray-800 text-[11px]">{attendanceOverview.absent}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-400" />
                  <span className="text-gray-500 text-[11px]">Leave</span>
                </div>
                <span className="font-bold text-gray-800 text-[11px]">{attendanceOverview.leave}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-gray-300" />
                  <span className="text-gray-500 text-[11px]">Not Marked</span>
                </div>
                <span className="font-bold text-gray-800 text-[11px]">{attendanceOverview.notMarked}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Performance Overview */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between pb-3.5 border-b border-gray-50">
            <h2 className="text-sm font-bold text-[#111827]">Performance Overview</h2>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
              <span>This Semester</span>
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            {/* SVG Line Chart with Y-axis */}
            <div className="relative shrink-0">
              <svg width={150} height={105} className="overflow-visible">
                {/* Horizontal guide lines */}
                <line x1={20} y1={15} x2={145} y2={15} stroke="#F1F5F9" strokeDasharray="2 2" />
                <line x1={20} y1={50} x2={145} y2={50} stroke="#F1F5F9" strokeDasharray="2 2" />
                <line x1={20} y1={85} x2={145} y2={85} stroke="#E2E8F0" />

                {/* Y-axis labels */}
                <text x={8} y={18} fontSize="8" fill="#9CA3AF">10</text>
                <text x={8} y={36} fontSize="8" fill="#9CA3AF">8</text>
                <text x={8} y={54} fontSize="8" fill="#9CA3AF">6</text>
                <text x={8} y={72} fontSize="8" fill="#9CA3AF">4</text>
                <text x={8} y={90} fontSize="8" fill="#9CA3AF">0</text>

                {/* Line Path */}
                <path
                  d="M 28 65 L 56 50 L 85 36 L 114 44 L 140 22"
                  fill="none"
                  stroke="#FF6500"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Points */}
                {[
                  { x: 28, y: 65, m: 'Aug' },
                  { x: 56, y: 50, m: 'Sep' },
                  { x: 85, y: 36, m: 'Oct' },
                  { x: 114, y: 44, m: 'Nov' },
                  { x: 140, y: 22, m: 'Dec' }
                ].map((p, idx) => (
                  <g key={idx}>
                    <circle cx={p.x} cy={p.y} r={3} fill="#FFFFFF" stroke="#FF6500" strokeWidth="2" />
                    <text x={p.x} y={100} fontSize="8" textAnchor="middle" fill="#9CA3AF">{p.m}</text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Performance Metrics List */}
            <div className="space-y-1.5 text-xs flex-1 pl-2 border-l border-gray-100">
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-gray-400">Current CGPA</span>
                <span className="font-extrabold text-gray-900 text-[11px]">{performanceOverview.currentCgpa}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-gray-400">Credits Earned</span>
                <span className="font-extrabold text-gray-900 text-[11px]">{performanceOverview.creditsEarned}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-gray-400">Subjects</span>
                <span className="font-extrabold text-gray-900 text-[11px]">{performanceOverview.subjectsCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-gray-400">Rank (Dept.)</span>
                <span className="font-bold text-[#FF6500] text-[11px]">{performanceOverview.rank}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Col 3: Notices */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-50">
              <h2 className="text-sm font-bold text-[#111827]">Notices</h2>
              <button 
                onClick={() => onNavigate('notices')}
                className="text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-3.5 space-y-3">
              {noticesBrief.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onNavigate('notices')}
                  className="flex items-start justify-between gap-3 p-1 rounded-xl hover:bg-gray-50/70 transition cursor-pointer group"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${item.iconBg}`}>
                      {item.iconType === 'megaphone' && <Megaphone className="w-3.5 h-3.5" />}
                      {item.iconType === 'info' && <Info className="w-3.5 h-3.5" />}
                      {item.iconType === 'bell' && <Bell className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#111827] group-hover:text-[#FF6500] transition truncate">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5 font-medium truncate">
                        {item.office}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold text-gray-400 shrink-0">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
