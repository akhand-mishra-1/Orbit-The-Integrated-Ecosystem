import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, ChevronDown, Menu, FileText } from 'lucide-react';
import { studentProfile, noticesList } from './data/studentData';

export default function Header({ 
  onOpenMobileMenu, 
  selectedSemester, 
  onSelectSemester, 
  onNavigateToNotices, 
  onOpenSearch 
}) {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-20 bg-white/95 backdrop-blur-md border-b border-gray-100 px-4 sm:px-8 flex items-center justify-between">
      {/* Left: Mobile Toggle & Global Search with Ctrl K */}
      <div className="flex items-center gap-3 sm:gap-4 flex-1 max-w-2xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 focus:outline-none"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Input Bar with Ctrl K badge */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search for courses, notices, people, or anything..."
            onClick={onOpenSearch}
            className="w-full pl-10 pr-16 py-2.5 bg-gray-50/80 hover:bg-gray-50 focus:bg-white text-sm text-gray-900 placeholder:text-gray-400 rounded-xl border border-gray-200/80 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/15 outline-none transition duration-150"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white border border-gray-200 text-[10px] font-semibold text-gray-400">
            <span>Ctrl</span>
            <span>K</span>
          </div>
        </div>
      </div>

      {/* Right: Notification Bell & Student Profile */}
      <div className="flex items-center gap-4 sm:gap-6 ml-4">
        {/* Notifications Icon Button */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationOpen(!notificationOpen)}
            className="relative p-2.5 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition focus:outline-none"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 stroke-[1.8]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF6500] rounded-full ring-2 ring-white animate-pulse" />
          </button>

          {/* Notifications Dropdown Panel */}
          {notificationOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="font-semibold text-sm text-gray-900">Notifications</span>
                <span className="text-[11px] font-medium text-[#FF6500] bg-orange-50 px-2 py-0.5 rounded-full">3 New</span>
              </div>
              <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto mt-2">
                {noticesList.slice(0, 3).map((n) => (
                  <div 
                    key={n.id} 
                    onClick={() => { setNotificationOpen(false); if (onNavigateToNotices) onNavigateToNotices(); }}
                    className="py-2.5 px-1 hover:bg-gray-50 rounded-lg cursor-pointer transition flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg bg-orange-50 text-[#FF6500] flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 truncate">{n.title}</p>
                      <p className="text-[11px] text-gray-500 line-clamp-1">{n.office} • {n.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Student Avatar and Info */}
        <div className="flex items-center gap-3">
          <div className="relative">
            {studentProfile.avatar ? (
              <img
                src={studentProfile.avatar}
                alt={studentProfile.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-[#FF6500]/25 shadow-2xs"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF6500] to-orange-400 text-white font-black text-sm flex items-center justify-center ring-2 ring-[#FF6500]/25 shadow-2xs">
                {studentProfile.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
            )}
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-sm font-bold text-[#111827] leading-tight">{studentProfile.name}</span>
            <span className="text-xs text-gray-400 font-medium mt-0.5">{studentProfile.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
