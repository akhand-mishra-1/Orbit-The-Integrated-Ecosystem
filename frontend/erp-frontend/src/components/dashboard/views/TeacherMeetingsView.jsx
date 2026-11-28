import React from 'react';
import { Video, Calendar, Clock, MapPin, Users, Plus, ExternalLink } from 'lucide-react';

export default function TeacherMeetingsView() {
  const meetings = [
    {
      id: 1,
      title: "Department Faculty Meeting - NAAC Accreditation Review",
      time: "01:00 PM - 02:00 PM (Today)",
      venue: "Admin Block / Google Meet",
      attendees: "CSE Faculty Members",
      isToday: true,
      link: "https://meet.google.com/orb-cse-dept"
    },
    {
      id: 2,
      title: "Student Capstone Project Mentoring Slot",
      time: "03:30 PM - 04:30 PM (Tomorrow)",
      venue: "Room 402, Faculty Block",
      attendees: "Batch 2022-2026 Project Teams",
      isToday: false,
      link: null
    },
    {
      id: 3,
      title: "Curriculum Advisory Board - 2026 Syllabus Revision",
      time: "11:00 AM - 01:00 PM (Oct 22)",
      venue: "Main Conference Room",
      attendees: "HODs and Academic Deans",
      isToday: false,
      link: "https://meet.google.com/orb-curriculum"
    }
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Faculty Meetings & Mentoring</h1>
          <p className="text-sm text-gray-500 font-medium">Coordinate faculty council meetings, department syncs, and student advisory slots</p>
        </div>
        <button
          onClick={() => alert("New meeting slot scheduled.")}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-2xs transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Schedule Meeting</span>
        </button>
      </div>

      {/* Meetings List */}
      <div className="space-y-4">
        {meetings.map((m) => (
          <div 
            key={m.id}
            className={`p-5 rounded-2xl border transition shadow-2xs ${
              m.isToday 
                ? 'bg-orange-50/30 border-orange-200' 
                : 'bg-white border-gray-100 hover:border-gray-200'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  m.isToday ? 'bg-[#FF6500] text-white shadow-xs' : 'bg-gray-100 text-gray-600'
                }`}>
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    {m.isToday && (
                      <span className="text-[10px] font-black uppercase tracking-wider bg-orange-100 text-[#FF6500] px-2 py-0.5 rounded">
                        Today
                      </span>
                    )}
                    <span className="text-xs font-semibold text-gray-500">{m.time}</span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mt-1">{m.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-gray-400 mt-2 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      {m.venue}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      {m.attendees}
                    </span>
                  </div>
                </div>
              </div>

              {m.link ? (
                <a
                  href={m.link}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1.5 self-start md:self-center"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Join Video Call</span>
                </a>
              ) : (
                <span className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1.5 rounded-xl self-start md:self-center">
                  In-Person Session
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
