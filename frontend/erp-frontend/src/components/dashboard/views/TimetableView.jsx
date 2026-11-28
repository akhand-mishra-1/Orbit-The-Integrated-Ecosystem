import React, { useState } from 'react';
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  MapPin, 
  Download,
  Filter
} from 'lucide-react';
import { weeklyTimetable } from '../data/studentData';

export default function TimetableView() {
  const [viewMode, setViewMode] = useState('weekly'); // 'weekly' or 'list'
  const [selectedDay, setSelectedDay] = useState('Mon');

  const getColorClasses = (color) => {
    switch (color) {
      case 'indigo':
        return 'bg-indigo-50/80 text-indigo-700 border-indigo-200/60';
      case 'orange':
        return 'bg-[#FFF5EE] text-[#FF6500] border-orange-200/60';
      case 'amber':
        return 'bg-amber-50/80 text-amber-700 border-amber-200/60';
      case 'rose':
        return 'bg-rose-50/80 text-rose-700 border-rose-200/60';
      case 'emerald':
        return 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Class Timetable
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Your weekly class schedule for 7th Semester.
          </p>
        </div>

        {/* View Switcher & Date Range */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Weekly / List toggle */}
          <div className="flex items-center bg-gray-100/80 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('weekly')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'weekly'
                  ? 'bg-white text-[#FF6500] shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'list'
                  ? 'bg-white text-[#FF6500] shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              List View
            </button>
          </div>

          {/* Date Range Navigation */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-2xs">
            <button className="text-gray-400 hover:text-gray-700 transition">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-gray-800">{weeklyTimetable.dateRange}</span>
            <button className="text-gray-400 hover:text-gray-700 transition">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mode 1: Weekly Matrix Table (Screen 6 from image) */}
      {viewMode === 'weekly' ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[850px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="p-3.5 sm:p-4 text-xs font-bold text-gray-400 uppercase tracking-wider w-28 text-center">
                    Time
                  </th>
                  {weeklyTimetable.days.map((day) => (
                    <th key={day} className="p-3.5 sm:p-4 text-xs font-bold text-gray-700 text-center uppercase tracking-wider">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {weeklyTimetable.timeSlots.map((slot, slotIndex) => {
                  const isLunch = slotIndex === 4;

                  return (
                    <tr key={slot} className="hover:bg-gray-50/40 transition">
                      {/* Time slot column */}
                      <td className="p-3 text-center text-xs font-semibold text-gray-400 whitespace-nowrap bg-gray-50/20 border-r border-gray-50">
                        {slot}
                      </td>

                      {/* Day cells */}
                      {isLunch ? (
                        <td colSpan={6} className="p-2.5 text-center">
                          <div className="py-2 px-4 rounded-xl bg-gray-100/70 border border-gray-200/60 text-xs font-bold text-gray-500 tracking-wider uppercase">
                            Lunch Break (Cafeteria)
                          </div>
                        </td>
                      ) : (
                        weeklyTimetable.days.map((day) => {
                          const cell = weeklyTimetable.schedule[day][slotIndex];

                          if (!cell || cell.type === 'free') {
                            return (
                              <td key={day} className="p-2 text-center">
                                <div className="h-14 rounded-xl border border-dashed border-gray-100 flex items-center justify-center text-[10px] text-gray-300">
                                  —
                                </div>
                              </td>
                            );
                          }

                          const colorClass = getColorClasses(cell.color);

                          return (
                            <td key={day} className="p-2">
                              <div className={`p-2.5 rounded-xl border ${colorClass} h-14 flex flex-col justify-between transition-transform hover:scale-[1.02] shadow-2xs`}>
                                <p className="text-[11px] font-bold leading-tight truncate">
                                  {cell.subject}
                                </p>
                                <div className="flex items-center justify-between text-[10px] font-medium opacity-80">
                                  <span>{cell.code}</span>
                                  <span className="flex items-center gap-0.5">
                                    <MapPin className="w-2.5 h-2.5" />
                                    <span>{cell.room}</span>
                                  </span>
                                </div>
                              </div>
                            </td>
                          );
                        })
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Mode 2: List View */
        <div className="space-y-4">
          {/* Day selection tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {weeklyTimetable.days.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  selectedDay === d
                    ? 'bg-[#FF6500] text-white shadow-xs'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs space-y-3">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
              Schedule for {selectedDay} (October 2025)
            </h3>

            <div className="divide-y divide-gray-50">
              {weeklyTimetable.schedule[selectedDay].map((item, idx) => {
                const slot = weeklyTimetable.timeSlots[idx];
                if (!item || item.type === 'free') return null;

                return (
                  <div key={idx} className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 shrink-0 text-xs font-bold text-gray-500">
                        {slot}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{item.subject || item.label}</p>
                        {item.room && (
                          <p className="text-xs text-gray-400 mt-0.5">{item.room}</p>
                        )}
                      </div>
                    </div>
                    {item.code && (
                      <span className="text-xs font-bold text-[#FF6500] bg-orange-50 px-2.5 py-1 rounded-lg">
                        {item.code}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
