import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Download, 
  FileText, 
  Video, 
  Clock, 
  CheckCircle2, 
  Calendar, 
  BookOpen, 
  Award,
  ChevronRight,
  User,
  GraduationCap
} from 'lucide-react';
import { coursesList } from '../data/studentData';

export default function CourseDetailView({ courseId, initialTab = 'overview', onBack, onNavigateToAssignment }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [downloadNotice, setDownloadNotice] = useState(null);

  // Find course or fallback to CS301 (Data Structures and Algorithms)
  const course = coursesList.find(c => c.id === courseId) || coursesList[0];

  const handleDownload = (filename) => {
    setDownloadNotice(`Downloading ${filename}...`);
    setTimeout(() => {
      setDownloadNotice(null);
    }, 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Back button */}
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500 hover:text-[#FF6500] transition group"
        >
          <ArrowLeft className="w-4 h-4 transition group-hover:-translate-x-1" />
          <span>Back to My Courses</span>
        </button>
      </div>

      {/* Course Banner Card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              {course.title}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1.5 flex flex-wrap items-center gap-2">
              <span className="font-bold text-[#FF6500] bg-orange-50 px-2.5 py-0.5 rounded-md">{course.code}</span>
              <span>•</span>
              <span>{course.semester}</span>
              <span>•</span>
              <span>{course.faculty}</span>
              <span>•</span>
              <span>{course.credits} Credits</span>
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="w-full lg:w-64 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500 font-medium">Course Progress</span>
              <span className="font-bold text-[#111827]">{course.progress}% Completed</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#FF6500] rounded-full transition-all duration-500" 
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 sm:gap-2 border-b border-gray-100 mt-6 overflow-x-auto">
          {['overview', 'materials', 'assignments', 'announcements', 'grades'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold capitalize whitespace-nowrap transition relative ${
                activeTab === tab
                  ? 'text-[#FF6500]'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF6500] rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Download Alert Notice */}
      {downloadNotice && (
        <div className="p-3 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-xl border border-emerald-200 animate-in fade-in flex items-center justify-between">
          <span>{downloadNotice}</span>
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        </div>
      )}

      {/* Tab 1: Overview (Exact Layout from Image) */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Course Overview & Recent Materials */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Overview Block */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <h3 className="text-base font-bold text-[#111827]">Course Overview</h3>
              <p className="text-sm text-gray-600 leading-relaxed mt-2.5">
                {course.overview}
              </p>

              {/* Topic Badges */}
              <div className="flex flex-wrap gap-2 mt-4">
                {course.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-gray-50 hover:bg-orange-50 text-gray-700 hover:text-[#FF6500] text-xs font-medium rounded-lg border border-gray-200/60 transition"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Recent Materials List */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-gray-50">
                <h3 className="text-base font-bold text-[#111827]">Recent Materials</h3>
                <button 
                  onClick={() => setActiveTab('materials')}
                  className="text-xs font-semibold text-[#FF6500] hover:underline"
                >
                  View All
                </button>
              </div>

              <div className="divide-y divide-gray-50 mt-2">
                {course.materials.map((mat) => {
                  const isPdf = mat.type === 'PDF';
                  return (
                    <div
                      key={mat.id}
                      className="py-3.5 flex items-center justify-between gap-4 hover:bg-gray-50/60 px-2 rounded-xl transition group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isPdf ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-blue-500'}`}>
                          {isPdf ? <FileText className="w-4 h-4" /> : <Video className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-[#FF6500] transition truncate">
                            {mat.title}
                          </p>
                          <p className="text-[11px] text-gray-400 mt-0.5">
                            {mat.type} • {mat.size} • {mat.date}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDownload(mat.title)}
                        className="p-2 rounded-lg text-gray-400 hover:text-[#FF6500] hover:bg-orange-50 transition shrink-0"
                        title="Download Material"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 1 Col: Upcoming Assessments & Instructor card */}
          <div className="space-y-6">
            {/* Upcoming Widget */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <h3 className="text-base font-bold text-[#111827] pb-3 border-b border-gray-50">Upcoming</h3>

              <div className="mt-4 space-y-3">
                {course.upcoming.map((up, i) => (
                  <div 
                    key={i}
                    onClick={onNavigateToAssignment}
                    className="p-3.5 rounded-xl bg-orange-50/50 border border-orange-100 hover:border-orange-200 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#FF6500] transition">
                        {up.title}
                      </p>
                      <p className="text-[11px] text-[#FF6500] font-semibold mt-0.5">
                        {up.due}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#FF6500] group-hover:translate-x-0.5 transition" />
                  </div>
                ))}
              </div>
            </div>

            {/* Faculty Instructor Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
              <h3 className="text-base font-bold text-[#111827] pb-3 border-b border-gray-50">Instructor</h3>
              <div className="mt-4 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-orange-100 text-[#FF6500] flex items-center justify-center font-bold text-sm">
                  {course.faculty.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{course.faculty}</p>
                  <p className="text-xs text-gray-500">{course.facultyRole}</p>
                  <p className="text-xs text-[#FF6500] font-medium mt-0.5">{course.facultyEmail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Materials */}
      {activeTab === 'materials' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#111827]">All Lecture Materials & Notes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {course.materials.map((mat) => (
              <div key={mat.id} className="p-4 rounded-xl border border-gray-100 hover:border-orange-200 flex items-center justify-between bg-gray-50/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6500] flex items-center justify-center">
                    {mat.type === 'PDF' ? <FileText className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{mat.title}</p>
                    <p className="text-xs text-gray-400">{mat.type} • {mat.size} • {mat.date}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleDownload(mat.title)}
                  className="px-3 py-1.5 text-xs font-semibold text-[#FF6500] bg-white border border-orange-200 rounded-lg hover:bg-orange-50 transition"
                >
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Assignments */}
      {activeTab === 'assignments' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#111827]">Course Submissions</h3>
          <div className="space-y-3">
            {course.upcoming.map((u, i) => (
              <div key={i} className="p-4 rounded-xl border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-900">{u.title}</p>
                  <p className="text-xs text-[#FF6500] font-semibold">{u.due}</p>
                </div>
                <button 
                  onClick={onNavigateToAssignment}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#FF6500] text-white hover:bg-[#E55A00] transition"
                >
                  View Details & Submit
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Announcements */}
      {activeTab === 'announcements' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#111827]">Faculty Announcements</h3>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-100">
              <span className="text-[11px] font-bold text-[#FF6500]">Posted Yesterday by {course.faculty}</span>
              <h4 className="text-sm font-bold text-gray-900 mt-1">Quiz 2 Postponed to Oct 22</h4>
              <p className="text-xs text-gray-600 mt-1">Please review Module 3 (Binary Search Trees) thoroughly before the assessment.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Grades */}
      {activeTab === 'grades' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-[#111827]">Continuous Internal Assessment Grades</h3>
          <div className="divide-y divide-gray-100">
            {course.grades ? course.grades.map((g, i) => (
              <div key={i} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                <div>
                  <p className="font-bold text-gray-900">{g.item}</p>
                  <p className="text-xs text-gray-400">Weightage: {g.weight}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-[#FF6500]">{g.score}</p>
                  <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{g.status}</span>
                </div>
              </div>
            )) : (
              <p className="text-xs text-gray-400 py-3">No grades released yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
