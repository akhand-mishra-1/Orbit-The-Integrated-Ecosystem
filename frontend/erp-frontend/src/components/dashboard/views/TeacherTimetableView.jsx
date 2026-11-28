import React, { useState } from 'react';
import { Clock, Calendar, MapPin, Printer, ChevronLeft, ChevronRight } from 'lucide-react';
import { weeklyTimetableTeacher } from '../data/teacherData';

export default function TeacherTimetableView() {
  const [activeDay, setActiveDay] = useState('Monday');

  const getSlotBg = (type) => {
    switch(type) {
      case 'lecture': return 'bg-orange-50/70 border-orange-200/80 text-orange-900';
      case 'lab': return 'bg-purple-50/70 border-purple-200/80 text-purple-900';
      case 'meeting': return 'bg-blue-50/70 border-blue-200/80 text-blue-900';
      case 'office': return 'bg-emerald-50/70 border-emerald-200/80 text-emerald-900';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getTagBadge = (type) => {
    switch(type) {
      case 'lecture': return 'bg-orange-100 text-[#FF6500]';
      case 'lab': return 'bg-purple-100 text-purple-700';
      case 'meeting': return 'bg-blue-100 text-blue-700';
      case 'office': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-gray-200 text-gray-700';
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Teaching Timetable</h1>
          <p className="text-sm text-gray-500 font-medium">Weekly schedule of lectures, laboratory practicals, and faculty meetings</p>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold rounded-xl shadow-2xs transition self-start sm:self-auto"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Schedule</span>
        </button>
      </div>

      {/* Day Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto bg-white p-2 rounded-2xl border border-gray-100 shadow-2xs">
        {weeklyTimetableTeacher.map(d => (
          <button
            key={d.day}
            onClick={() => setActiveDay(d.day)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeDay === d.day
                ? 'bg-[#FF6500] text-white shadow-xs'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      {/* Day Timetable Cards */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
        <h2 className="text-base font-bold text-gray-900 pb-4 border-b border-gray-100 flex items-center justify-between">
          <span>{activeDay}'s Schedule</span>
          <span className="text-xs text-gray-400 font-medium">Semester 7 · Fall 2025</span>
        </h2>

        <div className="mt-5 space-y-4">
          {weeklyTimetableTeacher.find(d => d.day === activeDay)?.slots.map((slot, idx) => (
            <div 
              key={idx}
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${getSlotBg(slot.type)}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/80 shadow-2xs flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${getTagBadge(slot.type)}`}>
                      {slot.type}
                    </span>
                    <span className="text-xs font-semibold text-gray-600">{slot.time}</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mt-1">{slot.subject}</h3>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto bg-white/90 px-3 py-1.5 rounded-xl border border-gray-200/60 shadow-2xs text-xs font-semibold text-gray-700">
                <MapPin className="w-3.5 h-3.5 text-[#FF6500]" />
                <span>{slot.room}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
