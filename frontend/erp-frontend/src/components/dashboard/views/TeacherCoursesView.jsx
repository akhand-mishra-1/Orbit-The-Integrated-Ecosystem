import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Clock, 
  FileText, 
  Calendar, 
  Plus, 
  Layers, 
  Database, 
  Cpu, 
  Globe, 
  Download, 
  CheckCircle2, 
  ArrowRight,
  ClipboardList
} from 'lucide-react';
import { teacherCourses } from '../data/teacherData';

export default function TeacherCoursesView({ onOpenMarkAttendance, onOpenCreateAssignment, onOpenUploadMaterial }) {
  const [selectedCourse, setSelectedCourse] = useState(teacherCourses[0]);

  const courseTopics = {
    CSE301: [
      { unit: "Unit 1", title: "Asymptotic Analysis & Recurrences", status: "completed", hours: 6 },
      { unit: "Unit 2", title: "Linear Data Structures: Stacks, Queues & Lists", status: "completed", hours: 8 },
      { unit: "Unit 3", title: "Trees, AVL Trees & Red-Black Trees", status: "ongoing", hours: 10 },
      { unit: "Unit 4", title: "Graph Algorithms: BFS, DFS, Dijkstra, Prim's", status: "upcoming", hours: 8 },
      { unit: "Unit 5", title: "Dynamic Programming & Greedy Strategies", status: "upcoming", hours: 6 }
    ],
    CSE302: [
      { unit: "Unit 1", title: "ER Diagrams & Relational Model", status: "completed", hours: 6 },
      { unit: "Unit 2", title: "Relational Algebra & SQL Mastery", status: "completed", hours: 8 },
      { unit: "Unit 3", title: "Normalization & Functional Dependencies", status: "ongoing", hours: 8 },
      { unit: "Unit 4", title: "Transaction Processing & Concurrency", status: "upcoming", hours: 6 }
    ],
    CSE303: [
      { unit: "Unit 1", title: "Operating System Architectures & System Calls", status: "completed", hours: 6 },
      { unit: "Unit 2", title: "Process Management & CPU Scheduling", status: "ongoing", hours: 8 },
      { unit: "Unit 3", title: "Synchronization, Mutex & Semaphores", status: "upcoming", hours: 8 },
      { unit: "Unit 4", title: "Virtual Memory Management & Paging", status: "upcoming", hours: 8 }
    ],
    CSE304: [
      { unit: "Unit 1", title: "OSI & TCP/IP Layer Architectures", status: "completed", hours: 6 },
      { unit: "Unit 2", title: "Data Link Layer & Error Correction", status: "completed", hours: 8 },
      { unit: "Unit 3", title: "Network Routing & IP Subnetting", status: "completed", hours: 10 },
      { unit: "Unit 4", title: "Transport Layer: TCP vs UDP & Congestion", status: "ongoing", hours: 6 }
    ]
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">My Teaching Courses</h1>
          <p className="text-sm text-gray-500 font-medium">Manage course curriculum, lecture schedules, and batches</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenCreateAssignment}
            className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold rounded-xl shadow-2xs transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Assignment</span>
          </button>
          <button
            onClick={onOpenUploadMaterial}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-2xs transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Upload Syllabus / Material</span>
          </button>
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {teacherCourses.map((c) => {
          const isSelected = selectedCourse.id === c.id;
          return (
            <div
              key={c.id}
              onClick={() => setSelectedCourse(c)}
              className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                isSelected 
                  ? 'bg-orange-50/40 border-[#FF6500] ring-2 ring-[#FF6500]/15 shadow-sm' 
                  : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-2xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#FF6500] bg-orange-50 px-2 py-0.5 rounded-md">
                  {c.code}
                </span>
                <span className="text-xs text-gray-400 font-medium">{c.credits} Credits</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mt-2 line-clamp-2 min-h-[40px]">
                {c.title}
              </h3>
              
              <div className="mt-3 flex items-center justify-between text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-gray-400" />
                  {c.studentsCount} Students
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {c.lecturesCompleted}/{c.totalLectures} Lecs
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mt-3">
                <div className="flex justify-between text-[11px] font-semibold text-gray-500 mb-1">
                  <span>Syllabus Completed</span>
                  <span className="text-[#FF6500]">{c.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${c.progress}%` }} 
                    className="h-full bg-[#FF6500] rounded-full transition-all" 
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Course Detailed Syllabus Progression */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-gray-100 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#FF6500] bg-orange-50 px-2 py-0.5 rounded-md">
                {selectedCourse.code}
              </span>
              <h2 className="text-lg font-bold text-gray-900">{selectedCourse.title}</h2>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Next Class: <span className="font-semibold text-gray-700">{selectedCourse.nextClass}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenMarkAttendance}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#FF6500] bg-orange-50 hover:bg-orange-100 rounded-xl transition"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Mark Attendance for {selectedCourse.code}</span>
            </button>
          </div>
        </div>

        {/* Syllabus Modules Table */}
        <div className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
            Course Curriculum & Module Progression
          </h3>
          <div className="space-y-3">
            {(courseTopics[selectedCourse.code] || []).map((topic, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                    topic.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                    topic.status === 'ongoing' ? 'bg-orange-100 text-[#FF6500]' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{topic.unit}</span>
                    <h4 className="text-xs font-bold text-gray-900">{topic.title}</h4>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-400 font-medium hidden sm:inline-block">
                    {topic.hours} Teaching Hours
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                    topic.status === 'completed' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/60' :
                    topic.status === 'ongoing' ? 'bg-orange-50 text-[#FF6500] border border-orange-200/60' :
                    'bg-gray-100 text-gray-500'
                  }`}>
                    {topic.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
