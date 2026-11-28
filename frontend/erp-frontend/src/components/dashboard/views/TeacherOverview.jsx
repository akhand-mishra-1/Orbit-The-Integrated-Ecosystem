import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  FileText, 
  Star, 
  ArrowRight, 
  ArrowUpRight,
  MoreVertical, 
  Layers, 
  Database, 
  Cpu, 
  Globe, 
  ChevronDown, 
  Calendar, 
  Clock, 
  AlertTriangle,
  Megaphone,
  FolderOpen,
  ClipboardList,
  BarChart3,
  CalendarCheck,
  Plus,
  UploadCloud,
  Check
} from 'lucide-react';
import { 
  teacherProfile, 
  teacherStats, 
  todayScheduleTeacher, 
  courseWiseOverviewData, 
  upcomingTasksTeacher, 
  teacherCourses, 
  recentSubmissionsTeacher, 
  performanceTrendTeacher, 
  noticesAnnouncementsTeacher 
} from '../data/teacherData';

export default function TeacherOverview({ 
  onNavigate, 
  onOpenMarkAttendance,
  onOpenCreateAssignment,
  onOpenUploadMaterial,
  onOpenPostNotice,
  onOpenGradeSubmission
}) {
  const [selectedSemester, setSelectedSemester] = useState('7th Semester');
  const [semesterDropdownOpen, setSemesterDropdownOpen] = useState(false);
  const [courseFilter, setCourseFilter] = useState('CSE301');
  const [performanceDropdownOpen, setPerformanceDropdownOpen] = useState(false);
  const [overviewSemesterDropdownOpen, setOverviewSemesterDropdownOpen] = useState(false);
  const [activeCourseMenu, setActiveCourseMenu] = useState(null);

  // SVG chart dimensions for Course-wise Overview
  const maxEnrollment = 125;
  const chartHeight = 160;

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      
      {/* 1. Header Greeting & Controls Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#111827] tracking-tight">
            Good Morning, {teacherProfile.name}! 👋
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-0.5">
            Here's an overview of your teaching activities today.
          </p>
        </div>

        {/* Right side: Date chip & Semester Dropdown */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <span className="text-xs sm:text-sm font-semibold text-gray-600 bg-white border border-gray-200 px-3.5 py-2 rounded-xl shadow-2xs">
            {teacherProfile.currentDate}
          </span>

          <div className="relative">
            <button
              onClick={() => setSemesterDropdownOpen(!semesterDropdownOpen)}
              className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-800 bg-white border border-gray-200 hover:border-gray-300 px-3.5 py-2 rounded-xl shadow-2xs transition"
            >
              <span>{selectedSemester}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {semesterDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50">
                {teacherProfile.semesters.map((sem) => (
                  <button
                    key={sem}
                    onClick={() => {
                      setSelectedSemester(sem);
                      setSemesterDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm transition flex items-center justify-between ${
                      selectedSemester === sem 
                        ? 'text-[#FF6500] font-bold bg-orange-50/70' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{sem}</span>
                    {selectedSemester === sem && <Check className="w-3.5 h-3.5 text-[#FF6500]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Top 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: My Courses */}
        <div 
          onClick={() => onNavigate && onNavigate('courses')}
          className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-13 h-13 rounded-2xl bg-orange-50 text-[#FF6500] flex items-center justify-center shrink-0 border border-orange-100/60 group-hover:scale-105 transition-transform">
            <BookOpen className="w-6 h-6 stroke-[1.9]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 block leading-tight">My Courses</span>
            <span className="text-2xl sm:text-[28px] font-black text-gray-900 leading-tight block mt-0.5">
              {teacherStats.myCourses.count}
            </span>
            <span className="text-[11px] text-gray-400 font-medium block mt-0.5">
              {teacherStats.myCourses.subtitle}
            </span>
          </div>
        </div>

        {/* Card 2: Total Students */}
        <div 
          onClick={() => onNavigate && onNavigate('students')}
          className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-13 h-13 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100/60 group-hover:scale-105 transition-transform">
            <Users className="w-6 h-6 stroke-[1.9]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 block leading-tight">Total Students</span>
            <span className="text-2xl sm:text-[28px] font-black text-gray-900 leading-tight block mt-0.5">
              {teacherStats.totalStudents.count}
            </span>
            <span className="text-[11px] text-gray-400 font-medium block mt-0.5">
              {teacherStats.totalStudents.subtitle}
            </span>
          </div>
        </div>

        {/* Card 3: Pending Assignments */}
        <div 
          onClick={() => onNavigate && onNavigate('assignments')}
          className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-13 h-13 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100/60 group-hover:scale-105 transition-transform">
            <FileText className="w-6 h-6 stroke-[1.9]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 block leading-tight">Pending Assignments</span>
            <span className="text-2xl sm:text-[28px] font-black text-gray-900 leading-tight block mt-0.5">
              {teacherStats.pendingAssignments.count}
            </span>
            <span className="text-[11px] text-gray-400 font-medium block mt-0.5">
              {teacherStats.pendingAssignments.subtitle}
            </span>
          </div>
        </div>

        {/* Card 4: Average Performance */}
        <div 
          onClick={() => onNavigate && onNavigate('gradebook')}
          className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-4 group"
        >
          <div className="w-13 h-13 rounded-2xl bg-orange-50 text-[#FF6500] flex items-center justify-center shrink-0 border border-orange-100/60 group-hover:scale-105 transition-transform">
            <Star className="w-6 h-6 stroke-[1.9]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 block leading-tight">Average Performance</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-2xl sm:text-[28px] font-black text-gray-900 leading-tight">
                {teacherStats.averagePerformance.value}
              </span>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-0.5 border border-emerald-100">
                <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                <span>5%</span>
              </span>
            </div>
            <span className="text-[11px] text-gray-400 font-medium block mt-0.5">
              {teacherStats.averagePerformance.subtitle}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Middle Section: Today's Schedule (left), Course-wise Overview (middle), Quick Actions & Tasks (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Today's Schedule (Spans 4 columns) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Today's Schedule</h2>
              <button 
                onClick={() => onNavigate && onNavigate('timetable')}
                className="text-xs font-bold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 group transition"
              >
                <span>View Full Schedule</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Timeline List */}
            <div className="relative pt-4 pb-1 pl-2 space-y-6">
              {/* Connecting vertical line */}
              <div className="absolute left-[7px] top-6 bottom-6 w-[2px] bg-orange-100" />

              {todayScheduleTeacher.map((item) => (
                <div key={item.id} className="relative flex items-start gap-3.5">
                  {/* Timeline bullet dot */}
                  <div className="w-3.5 h-3.5 rounded-full bg-[#FF6500] ring-4 ring-orange-50 shrink-0 mt-1 z-10" />

                  {/* Schedule Details */}
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-semibold text-gray-400 block">
                      {item.time}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-gray-900 truncate">
                          {item.course}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium">
                          {item.code} · {item.type}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200/80 rounded-lg shrink-0">
                        {item.room}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Course-wise Overview (Spans 5 columns) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            {/* Header & Filter */}
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Course-wise Overview</h2>
              <div className="relative">
                <button
                  onClick={() => setOverviewSemesterDropdownOpen(!overviewSemesterDropdownOpen)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-200/80 px-2.5 py-1 rounded-lg hover:bg-gray-100 transition"
                >
                  <span>This Semester</span>
                  <ChevronDown className="w-3 h-3 text-gray-500" />
                </button>
                {overviewSemesterDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-32 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 text-xs">
                    <button 
                      onClick={() => setOverviewSemesterDropdownOpen(false)}
                      className="w-full text-left px-3 py-1.5 hover:bg-orange-50 text-[#FF6500] font-semibold"
                    >
                      This Semester
                    </button>
                    <button 
                      onClick={() => setOverviewSemesterDropdownOpen(false)}
                      className="w-full text-left px-3 py-1.5 hover:bg-gray-50 text-gray-600"
                    >
                      Last Semester
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-5 pt-3 pb-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500]" />
                <span className="text-gray-600 font-medium">Enrolled</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD1B3]" />
                <span className="text-gray-600 font-medium">Average Score</span>
              </div>
            </div>

            {/* Grouped Bar Chart Area matching mockup */}
            <div className="pt-2">
              <div className="flex">
                {/* Y-axis Labels */}
                <div className="flex flex-col justify-between text-[11px] font-semibold text-gray-400 pr-3 select-none h-40 pb-6 text-right w-8">
                  <span>125</span>
                  <span>100</span>
                  <span>75</span>
                  <span>50</span>
                  <span>25</span>
                  <span>0</span>
                </div>

                {/* Bars Container */}
                <div className="flex-1 relative border-b border-gray-200/80 h-40 flex items-end justify-around pb-0">
                  {/* Subtle horizontal grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40">
                    <div className="border-b border-dashed border-gray-200 w-full" />
                    <div className="border-b border-dashed border-gray-200 w-full" />
                    <div className="border-b border-dashed border-gray-200 w-full" />
                    <div className="border-b border-dashed border-gray-200 w-full" />
                    <div className="border-b border-dashed border-gray-200 w-full" />
                    <div className="border-b border-gray-200 w-full" />
                  </div>

                  {/* 4 Course Bars Clusters */}
                  {courseWiseOverviewData.map((course) => {
                    const enrolledHeight = (course.enrolled / maxEnrollment) * 128;
                    const avgScoreHeight = (course.averageScore / maxEnrollment) * 128;

                    return (
                      <div key={course.code} className="flex flex-col items-center z-10 group">
                        {/* Bars pair */}
                        <div className="flex items-end gap-1">
                          {/* Enrolled Bar (Dark Orange) */}
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] font-bold text-gray-800 opacity-90 mb-1 group-hover:scale-110 transition-transform">
                              {course.enrolled}
                            </span>
                            <div 
                              style={{ height: `${enrolledHeight}px` }}
                              className="w-4 sm:w-5 bg-[#FF6500] rounded-t-md hover:bg-[#E55A00] transition-all shadow-2xs"
                              title={`${course.code} Enrolled: ${course.enrolled}`}
                            />
                          </div>

                          {/* Average Score Bar (Peach / Light Orange) */}
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] font-bold text-gray-700 opacity-90 mb-1 group-hover:scale-110 transition-transform">
                              {course.averageScore}%
                            </span>
                            <div 
                              style={{ height: `${avgScoreHeight}px` }}
                              className="w-4 sm:w-5 bg-[#FFD1B3] rounded-t-md hover:bg-[#FFB98A] transition-all shadow-2xs"
                              title={`${course.code} Avg Score: ${course.averageScore}%`}
                            />
                          </div>
                        </div>

                        {/* X-axis Course Code & Name Label */}
                        <div className="pt-2.5 text-center">
                          <span className="text-xs font-bold text-gray-800 block leading-tight">
                            {course.code}
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium block truncate max-w-[70px]">
                            {course.name}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Actions & Upcoming Tasks (Spans 3 columns) */}
        <div className="lg:col-span-3 space-y-4 flex flex-col justify-between">
          
          {/* Quick Actions (2x2 Grid) */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs">
            <h2 className="text-base font-bold text-gray-900 mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2.5">
              
              {/* Action 1: Mark Attendance */}
              <button
                onClick={onOpenMarkAttendance}
                className="p-3 rounded-xl border border-orange-100/80 bg-orange-50/30 hover:bg-orange-50 hover:border-orange-200 text-left transition group flex flex-col items-start"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#FF6500] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <ClipboardList className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-gray-800 leading-tight">
                  Mark Attendance
                </span>
              </button>

              {/* Action 2: Create Assignment */}
              <button
                onClick={onOpenCreateAssignment}
                className="p-3 rounded-xl border border-purple-100/80 bg-purple-50/30 hover:bg-purple-50 hover:border-purple-200 text-left transition group flex flex-col items-start"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-gray-800 leading-tight">
                  Create Assignment
                </span>
              </button>

              {/* Action 3: Upload Material */}
              <button
                onClick={onOpenUploadMaterial}
                className="p-3 rounded-xl border border-blue-100/80 bg-blue-50/30 hover:bg-blue-50 hover:border-blue-200 text-left transition group flex flex-col items-start"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-gray-800 leading-tight">
                  Upload Material
                </span>
              </button>

              {/* Action 4: Post Notice */}
              <button
                onClick={onOpenPostNotice}
                className="p-3 rounded-xl border border-orange-100/80 bg-orange-50/30 hover:bg-orange-50 hover:border-orange-200 text-left transition group flex flex-col items-start"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#FF6500] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Megaphone className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-gray-800 leading-tight">
                  Post Notice
                </span>
              </button>
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
                <h2 className="text-base font-bold text-gray-900">Upcoming Tasks</h2>
                <button 
                  onClick={() => onNavigate && onNavigate('assignments')}
                  className="text-xs font-bold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 group transition"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              <div className="divide-y divide-gray-50 pt-1 space-y-1">
                {upcomingTasksTeacher.map((task) => (
                  <div 
                    key={task.id}
                    onClick={() => {
                      if (task.action === 'grade') {
                        onOpenGradeSubmission && onOpenGradeSubmission(recentSubmissionsTeacher[0]);
                      } else if (task.action === 'upload') {
                        onOpenUploadMaterial && onOpenUploadMaterial();
                      } else {
                        onNavigate && onNavigate('assessments');
                      }
                    }}
                    className="py-2.5 flex items-start justify-between gap-2 cursor-pointer hover:bg-gray-50/80 px-1 rounded-xl transition"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        task.isUrgent ? 'bg-orange-50 text-[#FF6500]' : 
                        task.hasWarning ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {task.hasWarning ? (
                          <AlertTriangle className="w-3.5 h-3.5" />
                        ) : (
                          <FileText className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">{task.title}</p>
                        <p className="text-[11px] text-gray-500 font-medium truncate">{task.course}</p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {task.isUrgent ? (
                        <>
                          <span className="text-[10px] font-semibold text-red-500 block leading-none">12 submissions</span>
                          <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full inline-block mt-1">
                            Due Today
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-[11px] font-semibold text-gray-700 block leading-none">{task.due}</span>
                          <span className="text-[10px] text-gray-400 font-medium block mt-1">{task.details}</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Full-Width Row: My Courses */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">My Courses</h2>
          <button 
            onClick={() => onNavigate && onNavigate('courses')}
            className="text-xs font-bold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 group transition"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {teacherCourses.map((course) => {
            return (
              <div 
                key={course.id}
                className="p-4 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-200 bg-white flex flex-col justify-between group"
              >
                <div>
                  {/* Card Top: Icon + Code + 3-dots */}
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-xl ${course.bgColor} ${course.textColor} flex items-center justify-center shrink-0`}>
                      {course.iconType === 'layers' && <Layers className="w-5 h-5" />}
                      {course.iconType === 'database' && <Database className="w-5 h-5" />}
                      {course.iconType === 'cpu' && <Cpu className="w-5 h-5" />}
                      {course.iconType === 'network' && <Globe className="w-5 h-5" />}
                    </div>

                    <div className="relative">
                      <button 
                        onClick={() => setActiveCourseMenu(activeCourseMenu === course.id ? null : course.id)}
                        className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {activeCourseMenu === course.id && (
                        <div className="absolute right-0 mt-1 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 text-xs">
                          <button 
                            onClick={() => { setActiveCourseMenu(null); onOpenMarkAttendance && onOpenMarkAttendance(); }}
                            className="w-full text-left px-3 py-1.5 hover:bg-orange-50 text-gray-700"
                          >
                            Mark Attendance
                          </button>
                          <button 
                            onClick={() => { setActiveCourseMenu(null); onOpenCreateAssignment && onOpenCreateAssignment(); }}
                            className="w-full text-left px-3 py-1.5 hover:bg-orange-50 text-gray-700"
                          >
                            Add Assignment
                          </button>
                          <button 
                            onClick={() => { setActiveCourseMenu(null); onNavigate && onNavigate('courses'); }}
                            className="w-full text-left px-3 py-1.5 hover:bg-orange-50 text-gray-700"
                          >
                            Course Details
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Course Code & Title */}
                  <div className="mt-3">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      {course.code}
                    </span>
                    <h3 className="text-sm font-bold text-gray-900 leading-snug mt-0.5 line-clamp-2 min-h-[40px]">
                      {course.title}
                    </h3>
                  </div>

                  {/* Enrolled Students */}
                  <p className="text-xs font-semibold text-gray-500 mt-2">
                    {course.studentsCount} Students
                  </p>
                </div>

                {/* Bottom Quick Links: Materials, Assignments, Grades */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-semibold text-gray-500">
                  <button 
                    onClick={() => onNavigate && onNavigate('resources')}
                    className="flex items-center gap-1 hover:text-[#FF6500] transition"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Materials</span>
                  </button>

                  <button 
                    onClick={() => onNavigate && onNavigate('assignments')}
                    className="flex items-center gap-1 hover:text-[#FF6500] transition"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Assignments</span>
                  </button>

                  <button 
                    onClick={() => onNavigate && onNavigate('gradebook')}
                    className="flex items-center gap-1 hover:text-[#FF6500] transition"
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Grades</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Bottom Row: 3 Columns (Recent Submissions, Student Performance, Notices & Announcements) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Recent Submissions (Spans 5 columns) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Recent Submissions</h2>
              <button 
                onClick={() => onNavigate && onNavigate('assignments')}
                className="text-xs font-bold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 group transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 font-semibold">
                    <th className="py-2.5 font-semibold">Student</th>
                    <th className="py-2.5 font-semibold">Assignment</th>
                    <th className="py-2.5 font-semibold">Course</th>
                    <th className="py-2.5 font-semibold">Submitted On</th>
                    <th className="py-2.5 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentSubmissionsTeacher.map((sub) => (
                    <tr 
                      key={sub.id} 
                      onClick={() => onOpenGradeSubmission && onOpenGradeSubmission(sub)}
                      className="hover:bg-gray-50/80 cursor-pointer transition"
                    >
                      {/* Student Avatar + Name */}
                      <td className="py-2.5 flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 ${sub.avatarBg}`}>
                          {sub.avatar}
                        </div>
                        <span className="font-semibold text-gray-900 truncate max-w-[90px]">{sub.student}</span>
                      </td>

                      {/* Assignment */}
                      <td className="py-2.5 font-medium text-gray-600">
                        {sub.assignment}
                      </td>

                      {/* Course */}
                      <td className="py-2.5 font-medium text-gray-500">
                        {sub.course}
                      </td>

                      {/* Submitted On */}
                      <td className="py-2.5 text-gray-400 font-medium">
                        {sub.submittedOn}
                      </td>

                      {/* Status Tag */}
                      <td className="py-2.5 text-right">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-block ${sub.statusColor}`}>
                          {sub.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Student Performance (Spans 4 columns) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            {/* Header & Course Dropdown */}
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Student Performance</h2>
              <div className="relative">
                <button
                  onClick={() => setPerformanceDropdownOpen(!performanceDropdownOpen)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/80 px-2.5 py-1 rounded-lg hover:bg-gray-100 transition"
                >
                  <span>{courseFilter}</span>
                  <ChevronDown className="w-3 h-3 text-gray-500" />
                </button>
                {performanceDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-28 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 text-xs">
                    {['CSE301', 'CSE302', 'CSE303', 'CSE304'].map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setCourseFilter(c);
                          setPerformanceDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 hover:bg-orange-50 font-medium ${
                          courseFilter === c ? 'text-[#FF6500] font-bold' : 'text-gray-700'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 pt-3 pb-2 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500]" />
                <span className="text-gray-600 font-medium text-[11px]">Class Average</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFB98A]" />
                <span className="text-gray-600 font-medium text-[11px]">My Class Average</span>
              </div>
            </div>

            {/* Performance SVG Line Chart matching mockup */}
            <div className="relative h-32 pt-2">
              <svg viewBox="0 0 280 100" className="w-full h-full overflow-visible">
                {/* Horizontal light grid lines */}
                <line x1="0" y1="20" x2="280" y2="20" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="50" x2="280" y2="50" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="280" y2="80" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />

                {/* Line 1: Class Average (Dark Orange) */}
                <path
                  d="M 20 65 L 100 48 L 180 50 L 260 42"
                  fill="none"
                  stroke="#FF6500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Points on Line 1 */}
                <circle cx="20" cy="65" r="3.5" fill="#FF6500" />
                <circle cx="100" cy="48" r="3.5" fill="#FF6500" />
                <circle cx="180" cy="50" r="3.5" fill="#FF6500" />
                <circle cx="260" cy="42" r="3.5" fill="#FF6500" />

                {/* Line 2: My Class Average (Light Orange/Peach) */}
                <path
                  d="M 20 55 L 100 38 L 180 38 L 260 30"
                  fill="none"
                  stroke="#FFB98A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Points on Line 2 */}
                <circle cx="20" cy="55" r="3.5" fill="#FFB98A" />
                <circle cx="100" cy="38" r="3.5" fill="#FFB98A" />
                <circle cx="180" cy="38" r="3.5" fill="#FFB98A" />
                <circle cx="260" cy="30" r="3.5" fill="#FFB98A" />
              </svg>

              {/* X-axis labels */}
              <div className="flex justify-between text-[10px] font-semibold text-gray-400 px-2 mt-1">
                <span>Quiz 1</span>
                <span>Quiz 2</span>
                <span>Assignment 1</span>
                <span>Mid-Sem</span>
              </div>
            </div>

            {/* Bottom summary metrics row */}
            <div className="mt-4 p-3 rounded-xl bg-gray-50/80 border border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-lg font-black text-gray-900 leading-none block">78</span>
                <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">Class Average</span>
              </div>
              <div>
                <span className="text-lg font-black text-gray-900 leading-none block">82</span>
                <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">My Class Average</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="text-xs font-bold">+4% Improvement</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notices & Announcements (Spans 3 columns) */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Notices & Announcements</h2>
              <button 
                onClick={() => onNavigate && onNavigate('notices')}
                className="text-xs font-bold text-[#FF6500] hover:text-[#E55A00] flex items-center gap-1 group transition"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* List */}
            <div className="divide-y divide-gray-50 pt-1 space-y-1">
              {noticesAnnouncementsTeacher.map((notice) => (
                <div 
                  key={notice.id}
                  onClick={() => onNavigate && onNavigate('notices')}
                  className="py-2.5 flex items-start gap-3 cursor-pointer hover:bg-gray-50/80 px-1 rounded-xl transition"
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${notice.iconBg}`}>
                    {notice.iconType === 'megaphone' && <Megaphone className="w-4 h-4" />}
                    {notice.iconType === 'users' && <Users className="w-4 h-4" />}
                    {notice.iconType === 'file' && <FileText className="w-4 h-4" />}
                    {notice.iconType === 'clock' && <Clock className="w-4 h-4" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">{notice.title}</p>
                    <p className="text-[11px] text-gray-500 font-medium truncate">{notice.office}</p>
                  </div>

                  <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">
                    {notice.date}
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
