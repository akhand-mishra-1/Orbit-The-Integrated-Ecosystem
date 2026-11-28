import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Plus } from 'lucide-react';
import { miniCalendar, todaySchedule } from '../data/studentData';

export default function CalendarView() {
  const [selectedDay, setSelectedDay] = useState(14);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Academic Calendar
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Events, exams, laboratory submissions and daily class agenda.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition">
            <Plus className="w-4 h-4" />
            <span>Add Personal Reminder</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Full Month Calendar */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <h2 className="text-base font-bold text-[#111827]">October 2025</h2>
            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 text-center text-xs font-bold text-gray-400 mt-4 mb-2">
            <span>Sunday</span>
            <span>Monday</span>
            <span>Tuesday</span>
            <span>Wednesday</span>
            <span>Thursday</span>
            <span>Friday</span>
            <span>Saturday</span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {miniCalendar.calendarGrid.map((c, i) => {
              const isSelected = selectedDay === c.day && !c.isPrevMonth && !c.isNextMonth;
              return (
                <div
                  key={i}
                  onClick={() => !c.isPrevMonth && !c.isNextMonth && setSelectedDay(c.day)}
                  className={`
                    h-20 p-2 rounded-xl border transition-all cursor-pointer flex flex-col justify-between
                    ${c.isPrevMonth || c.isNextMonth ? 'bg-gray-50/40 text-gray-300 border-transparent cursor-default' : 'bg-white hover:border-orange-200'}
                    ${isSelected ? 'border-[#FF6500] bg-orange-50/20 shadow-xs' : 'border-gray-100'}
                  `}
                >
                  <span className={`
                    w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold
                    ${c.isToday ? 'bg-[#FF6500] text-white' : isSelected ? 'bg-orange-100 text-[#FF6500]' : 'text-gray-700'}
                  `}>
                    {c.day}
                  </span>

                  {c.day === 14 && !c.isPrevMonth && (
                    <span className="text-[9px] font-bold text-[#FF6500] bg-orange-50 px-1 py-0.5 rounded truncate">
                      4 Classes Today
                    </span>
                  )}
                  {c.day === 16 && !c.isPrevMonth && (
                    <span className="text-[9px] font-bold text-rose-600 bg-rose-50 px-1 py-0.5 rounded truncate">
                      Assignment 2 Due
                    </span>
                  )}
                  {c.day === 22 && !c.isPrevMonth && (
                    <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-1 py-0.5 rounded truncate">
                      AI Workshop
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Agenda */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-4">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="text-base font-bold text-[#111827]">Agenda for Oct {selectedDay}, 2025</h3>
            <p className="text-xs text-gray-400 font-medium">B.Tech CS 7th Semester</p>
          </div>

          <div className="space-y-3">
            {todaySchedule.map((slot) => (
              <div key={slot.id} className="p-3 rounded-xl border border-gray-100 hover:border-orange-200 transition bg-gray-50/40">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-900">{slot.subject}</span>
                  <span className="text-[11px] font-semibold text-[#FF6500] bg-orange-50 px-2 py-0.5 rounded-md">
                    {slot.time}
                  </span>
                </div>
                {slot.room && (
                  <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <span>{slot.room}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
