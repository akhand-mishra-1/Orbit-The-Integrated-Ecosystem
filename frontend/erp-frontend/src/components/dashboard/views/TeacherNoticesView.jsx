import React, { useState } from 'react';
import { Bell, Megaphone, Plus, Calendar, Clock, FileText, Send, Check } from 'lucide-react';
import { noticesAnnouncementsTeacher } from '../data/teacherData';

export default function TeacherNoticesView({ onOpenPostNotice }) {
  const [notices, setNotices] = useState([
    ...noticesAnnouncementsTeacher,
    {
      id: 5,
      title: "Faculty Development Program on Generative AI & Cloud Architectures",
      office: "Dean of Academic Affairs",
      date: "Sep 28, 2025",
      iconType: "file",
      iconBg: "bg-blue-50 text-blue-600"
    },
    {
      id: 6,
      title: "Submitting Semester Question Papers to Examination Cell",
      office: "Controller of Examinations",
      date: "Sep 22, 2025",
      iconType: "clock",
      iconBg: "bg-red-50 text-red-600"
    }
  ]);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Notices & Department Announcements</h1>
          <p className="text-sm text-gray-500 font-medium">Broadcast circulars, exam notifications, and faculty administrative news</p>
        </div>
        <button
          onClick={onOpenPostNotice}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-2xs transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Post Notice</span>
        </button>
      </div>

      {/* Notices List */}
      <div className="space-y-3">
        {notices.map((n) => (
          <div 
            key={n.id}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition"
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 ${n.iconBg || 'bg-orange-50 text-[#FF6500]'}`}>
                <Megaphone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                  {n.office}
                </span>
                <h3 className="text-sm font-bold text-gray-900 mt-0.5">{n.title}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Circular published for Computer Science & Engineering faculty and 7th semester students.
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-xs font-semibold text-gray-400 block">{n.date}</span>
              <button 
                onClick={() => alert(`Full notice details for: ${n.title}`)}
                className="mt-1 text-xs font-bold text-[#FF6500] hover:underline"
              >
                Read Notice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
