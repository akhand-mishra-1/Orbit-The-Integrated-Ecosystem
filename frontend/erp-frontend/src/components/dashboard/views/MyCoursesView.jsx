import React, { useState } from 'react';
import { 
  BookOpen, 
  Layers, 
  Database, 
  Cpu, 
  Network, 
  Code2, 
  Plus, 
  FileText, 
  CheckSquare, 
  BarChart3, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { coursesList } from '../data/studentData';

export default function MyCoursesView({ onSelectCourse, onNavigateToSection }) {
  const [activeTab, setActiveTab] = useState('current'); // 'current', 'past', 'all'
  const [exploreModalOpen, setExploreModalOpen] = useState(false);

  // Map icon by course code
  const getCourseIcon = (code) => {
    switch (code) {
      case 'CS301': return Layers;
      case 'CS302': return Database;
      case 'CS303': return Cpu;
      case 'CS304': return Network;
      case 'CS305': return Code2;
      default: return BookOpen;
    }
  };

  const getThemeStyles = (color) => {
    switch (color) {
      case 'orange':
        return {
          iconBg: 'bg-orange-50 text-[#FF6500]',
          barBg: 'bg-[#FF6500]',
          badgeBg: 'bg-orange-50 text-[#FF6500]'
        };
      case 'purple':
        return {
          iconBg: 'bg-purple-50 text-purple-600',
          barBg: 'bg-purple-600',
          badgeBg: 'bg-purple-50 text-purple-600'
        };
      case 'coral':
        return {
          iconBg: 'bg-rose-50 text-rose-500',
          barBg: 'bg-rose-500',
          badgeBg: 'bg-rose-50 text-rose-600'
        };
      case 'green':
        return {
          iconBg: 'bg-emerald-50 text-emerald-600',
          barBg: 'bg-emerald-600',
          badgeBg: 'bg-emerald-50 text-emerald-600'
        };
      case 'blue':
        return {
          iconBg: 'bg-blue-50 text-blue-600',
          barBg: 'bg-blue-600',
          badgeBg: 'bg-blue-50 text-blue-600'
        };
      default:
        return {
          iconBg: 'bg-gray-100 text-gray-700',
          barBg: 'bg-gray-700',
          badgeBg: 'bg-gray-100 text-gray-700'
        };
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            My Courses
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Here are the courses you are enrolled in this semester.
          </p>
        </div>
      </div>

      {/* Tabs Filter */}
      <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
        <button
          onClick={() => setActiveTab('current')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            activeTab === 'current'
              ? 'bg-[#FFF5EE] text-[#FF6500] shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          Current Semester (5)
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            activeTab === 'past'
              ? 'bg-[#FFF5EE] text-[#FF6500] shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          Past Courses
        </button>
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            activeTab === 'all'
              ? 'bg-[#FFF5EE] text-[#FF6500] shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          All Courses
        </button>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {coursesList.map((course) => {
          const Icon = getCourseIcon(course.code);
          const style = getThemeStyles(course.themeColor);

          return (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Header & Content */}
              <div 
                onClick={() => onSelectCourse(course)}
                className="p-5 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-11 h-11 rounded-2xl ${style.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <span className="text-[11px] font-semibold text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg">
                    {course.code}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-base font-bold text-[#111827] group-hover:text-[#FF6500] transition line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-gray-600 font-medium mt-1">
                    {course.faculty}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="mt-5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 font-medium">Progress</span>
                    <span className="font-bold text-gray-800">{course.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${style.barBg} rounded-full transition-all duration-500`} 
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Quick Action Links */}
              <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-500">
                <button 
                  onClick={() => onSelectCourse(course, 'materials')}
                  className="flex items-center gap-1.5 hover:text-[#FF6500] transition"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Materials</span>
                </button>
                <span className="text-gray-200">•</span>
                <button 
                  onClick={() => onSelectCourse(course, 'assignments')}
                  className="flex items-center gap-1.5 hover:text-[#FF6500] transition"
                >
                  <CheckSquare className="w-3.5 h-3.5" />
                  <span>Assignments</span>
                </button>
                <span className="text-gray-200">•</span>
                <button 
                  onClick={() => onSelectCourse(course, 'grades')}
                  className="flex items-center gap-1.5 hover:text-[#FF6500] transition"
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Grades</span>
                </button>
              </div>
            </div>
          );
        })}

        {/* Card 6: Browse More Courses (Dashed) */}
        <div 
          onClick={() => setExploreModalOpen(true)}
          className="border-2 border-dashed border-gray-200 hover:border-[#FF6500]/60 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer bg-gray-50/40 hover:bg-orange-50/20 transition-all duration-200 group min-h-[220px]"
        >
          <div className="w-12 h-12 rounded-full bg-white shadow-xs border border-gray-100 text-gray-400 group-hover:text-[#FF6500] group-hover:border-orange-200 flex items-center justify-center transition-all group-hover:scale-110">
            <Plus className="w-6 h-6 stroke-[2]" />
          </div>
          <h4 className="text-sm font-bold text-gray-800 mt-4 group-hover:text-[#FF6500] transition">
            Browse More Courses
          </h4>
          <p className="text-xs text-gray-600 font-medium mt-1 max-w-[200px]">
            Explore elective and upcoming courses for semester 8.
          </p>
        </div>
      </div>

      {/* Explore Electives Modal */}
      {exploreModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-gray-900">Upcoming Electives (Semester 8)</h3>
            <p className="text-xs text-gray-500 mt-1">Pre-registration opens in 2 weeks. Add items to your wishlist.</p>

            <div className="mt-4 space-y-3">
              {[
                { code: 'CS401', title: 'Deep Learning & Neural Architectures', faculty: 'Dr. S. Mukherjee', credits: 4 },
                { code: 'CS402', title: 'Cloud Computing & Distributed Systems', faculty: 'Prof. V. Raman', credits: 3 },
                { code: 'CS405', title: 'Blockchain & Decentralized Protocols', faculty: 'Prof. A. Bansal', credits: 3 }
              ].map((el) => (
                <div key={el.code} className="p-3.5 rounded-xl border border-gray-100 hover:border-orange-200 flex items-center justify-between bg-gray-50/40">
                  <div>
                    <span className="text-[10px] font-bold text-[#FF6500] bg-orange-50 px-2 py-0.5 rounded-md">{el.code}</span>
                    <p className="text-sm font-bold text-gray-900 mt-1">{el.title}</p>
                    <p className="text-xs text-gray-500">{el.faculty} • {el.credits} Credits</p>
                  </div>
                  <button className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition">
                    Wishlist
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setExploreModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
