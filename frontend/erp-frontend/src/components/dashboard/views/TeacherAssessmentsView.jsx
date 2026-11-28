import React, { useState } from 'react';
import { Award, Calendar, CheckCircle2, Clock, AlertTriangle, Download, Send, Check } from 'lucide-react';
import { teacherCourses } from '../data/teacherData';

export default function TeacherAssessmentsView() {
  const [published, setPublished] = useState(false);

  const assessments = [
    {
      id: "ASM-1",
      title: "Mid-Semester Theory Examination",
      course: "CSE301 Data Structures",
      date: "Oct 28, 2025",
      time: "10:00 AM - 12:00 PM",
      hall: "Examination Hall 3",
      weightage: "30%",
      status: "Scheduled"
    },
    {
      id: "ASM-2",
      title: "Mid-Semester Lab Evaluation & Viva",
      course: "CSE302 Database Management Systems",
      date: "Oct 30, 2025",
      time: "02:00 PM - 05:00 PM",
      hall: "Lab-2",
      weightage: "20%",
      status: "Scheduled"
    },
    {
      id: "ASM-3",
      title: "Continuous Assessment Quiz 1",
      course: "CSE303 Operating Systems",
      date: "Sep 20, 2025",
      time: "09:00 AM - 10:00 AM",
      hall: "Room B-201",
      weightage: "10%",
      status: "Marks Published"
    },
    {
      id: "ASM-4",
      title: "Mid-Semester Internal Evaluation",
      course: "CSE304 Computer Networks",
      date: "Oct 20, 2025",
      time: "Deadline for Marks",
      hall: "Faculty Portal",
      weightage: "25%",
      status: published ? "Published Just Now" : "Pending Publication",
      isPending: !published
    }
  ];

  const handlePublish = () => {
    setPublished(true);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Assessments & Examinations</h1>
          <p className="text-sm text-gray-500 font-medium">Coordinate mid-semester exams, quizzes, evaluation rubrics, and published marks</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => alert("Assessment rubric exported.")}
            className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold rounded-xl shadow-2xs transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Rubric</span>
          </button>
        </div>
      </div>

      {/* Published Notice Banner if pending */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-900">Mid-Sem Marks Publication Deadline</h3>
            <p className="text-xs text-amber-700 mt-0.5">
              CSE304 Computer Networks marks due by Oct 20 (7 days remaining).
            </p>
          </div>
        </div>
        <button
          onClick={handlePublish}
          disabled={published}
          className={`px-4 py-2 text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1.5 whitespace-nowrap ${
            published 
              ? 'bg-emerald-600 text-white cursor-default' 
              : 'bg-amber-600 hover:bg-amber-700 text-white'
          }`}
        >
          {published ? (
            <>
              <Check className="w-4 h-4" />
              <span>Marks Published!</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Publish Mid-Sem Marks</span>
            </>
          )}
        </button>
      </div>

      {/* Assessments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assessments.map((a) => (
          <div key={a.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#FF6500] bg-orange-50 px-2.5 py-0.5 rounded-md">
                  {a.course}
                </span>
                <span className="text-xs font-bold text-gray-700">Weightage: {a.weightage}</span>
              </div>

              <h3 className="text-base font-bold text-gray-900 mt-3">{a.title}</h3>

              <div className="mt-3 space-y-1.5 text-xs text-gray-500 font-medium">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>Date: {a.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  <span>Time: {a.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-gray-400" />
                  <span>Venue: {a.hall}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                a.status.includes('Published') ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/60' :
                'bg-blue-50 text-blue-600 border border-blue-200/60'
              }`}>
                {a.status}
              </span>
              <button 
                onClick={() => alert(`Viewing marksheet for ${a.title}`)}
                className="text-xs font-semibold text-[#FF6500] hover:underline"
              >
                View Marksheet
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
