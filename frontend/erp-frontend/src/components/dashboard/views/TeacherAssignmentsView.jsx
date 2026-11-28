import React, { useState } from 'react';
import { FileText, Plus, CheckCircle2, Clock, AlertCircle, ChevronRight, Award, Download, Filter } from 'lucide-react';
import { teacherCourses, recentSubmissionsTeacher } from '../data/teacherData';

export default function TeacherAssignmentsView({ onOpenCreateAssignment, onOpenGradeSubmission }) {
  const [filterCourse, setFilterCourse] = useState('ALL');
  const [tab, setTab] = useState('all');

  const assignmentsList = [
    {
      id: "ASG-101",
      title: "Assignment 2: Balanced Search Trees & AVL Rotations",
      course: "CSE301",
      courseName: "Data Structures",
      totalStudents: 120,
      submittedCount: 114,
      pendingGrading: 12,
      dueDate: "Oct 14, 2025 (Today)",
      maxMarks: 20,
      status: "grading"
    },
    {
      id: "ASG-102",
      title: "Lab Report 1: BCNF & 4NF Normalization Cases",
      course: "CSE302",
      courseName: "Database Management Systems",
      totalStudents: 90,
      submittedCount: 88,
      pendingGrading: 8,
      dueDate: "Oct 16, 2025",
      maxMarks: 25,
      status: "grading"
    },
    {
      id: "ASG-103",
      title: "Quiz 2: Preemptive CPU Scheduling & Banker's Algorithm",
      course: "CSE303",
      courseName: "Operating Systems",
      totalStudents: 95,
      submittedCount: 95,
      pendingGrading: 0,
      dueDate: "Oct 12, 2025",
      maxMarks: 20,
      status: "graded"
    },
    {
      id: "ASG-104",
      title: "Assignment 1: Linked Lists, Queues and Amortized Analysis",
      course: "CSE301",
      courseName: "Data Structures",
      totalStudents: 120,
      submittedCount: 120,
      pendingGrading: 0,
      dueDate: "Sep 28, 2025",
      maxMarks: 20,
      status: "graded"
    },
    {
      id: "ASG-105",
      title: "Project Milestone 1: SDN Network Topologies & Mininet",
      course: "CSE304",
      courseName: "Computer Networks",
      totalStudents: 85,
      submittedCount: 78,
      pendingGrading: 8,
      dueDate: "Oct 22, 2025",
      maxMarks: 30,
      status: "active"
    }
  ];

  const filtered = assignmentsList.filter(a => {
    if (filterCourse !== 'ALL' && a.course !== filterCourse) return false;
    if (tab === 'pending') return a.pendingGrading > 0;
    if (tab === 'graded') return a.pendingGrading === 0;
    return true;
  });

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Assignment Management</h1>
          <p className="text-sm text-gray-500 font-medium">Review submissions, grade tasks, and provide student feedback</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenCreateAssignment}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-2xs transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Assignment</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 bg-gray-50 p-1 rounded-xl">
          <button
            onClick={() => setTab('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              tab === 'all' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            All ({assignmentsList.length})
          </button>
          <button
            onClick={() => setTab('pending')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              tab === 'pending' ? 'bg-white text-[#FF6500] shadow-2xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Pending Grading (28)
          </button>
          <button
            onClick={() => setTab('graded')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              tab === 'graded' ? 'bg-white text-emerald-600 shadow-2xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Fully Graded
          </button>
        </div>

        {/* Course Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setFilterCourse('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              filterCourse === 'ALL' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All Courses
          </button>
          {teacherCourses.map(c => (
            <button
              key={c.id}
              onClick={() => setFilterCourse(c.code)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                filterCourse === c.code ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c.code}
            </button>
          ))}
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <div 
            key={item.id}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-5"
          >
            <div className="flex items-start gap-3.5 flex-1 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#FF6500] flex items-center justify-center shrink-0 mt-0.5 border border-orange-100/60">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-extrabold text-[#FF6500] bg-orange-50 px-2 py-0.5 rounded-md">
                    {item.course}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{item.courseName}</span>
                  <span className="text-xs text-gray-400">• Max {item.maxMarks} Marks</span>
                </div>
                <h3 className="text-base font-bold text-gray-900 mt-1">
                  {item.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-medium mt-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    Due: {item.dueDate}
                  </span>
                  <span>{item.submittedCount} / {item.totalStudents} Submissions</span>
                </div>
              </div>
            </div>

            {/* Right Status & Grade Button */}
            <div className="flex items-center gap-3 self-end md:self-center shrink-0">
              {item.pendingGrading > 0 ? (
                <div className="text-right">
                  <span className="text-xs font-bold text-red-500 block">
                    {item.pendingGrading} to Grade
                  </span>
                  <button
                    onClick={() => onOpenGradeSubmission && onOpenGradeSubmission(recentSubmissionsTeacher[0])}
                    className="mt-1 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Grade Now</span>
                  </button>
                </div>
              ) : (
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>All Graded</span>
                  </span>
                  <button
                    onClick={() => onOpenGradeSubmission && onOpenGradeSubmission(recentSubmissionsTeacher[2])}
                    className="mt-1.5 px-3 py-1 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
                  >
                    Review Scores
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
