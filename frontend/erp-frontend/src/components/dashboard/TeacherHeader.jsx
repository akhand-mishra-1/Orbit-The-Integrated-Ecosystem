import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, MessageSquare, ChevronDown, Menu, CheckCircle2, Clock, FileText, ArrowRight, UserCheck } from 'lucide-react';
import { teacherProfile } from './data/teacherData';

export default function TeacherHeader({ 
  onOpenMobileMenu, 
  onOpenSearch,
  onNavigateToTab,
  onSwitchToStudent,
  onBackToLanding
}) {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const notifRef = useRef(null);
  const msgRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationOpen(false);
      }
      if (msgRef.current && !msgRef.current.contains(e.target)) {
        setMessagesOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sampleNotifications = [
    { id: 1, title: "12 new submissions for Assignment 2 (CSE301)", time: "25 mins ago", unread: true },
    { id: 2, title: "CSE Department Meeting scheduled today at 1:00 PM", time: "2 hours ago", unread: true },
    { id: 3, title: "Mid-Sem grade sheet submission deadline in 6 days", time: "5 hours ago", unread: false }
  ];

  const sampleMessages = [
    { id: 1, sender: "Prof. Rajesh Sharma (HOD)", text: "Please review the updated accreditation curriculum.", time: "10 mins ago" },
    { id: 2, sender: "Aarav Sharma (Student)", text: "Sir, can I submit the AVL tree assignment by 6 PM?", time: "45 mins ago" },
    { id: 3, sender: "Admin Office", text: "Lab 1 software upgrade scheduled for this Friday.", time: "Yesterday" }
  ];

  return (
    <header className="sticky top-0 z-30 h-20 bg-white/95 backdrop-blur-md border-b border-gray-100 px-4 sm:px-8 flex items-center justify-between">
      {/* Left: Mobile Toggle & Global Search Bar with Ctrl K badge */}
      <div className="flex items-center gap-3 sm:gap-4 flex-1 max-w-2xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 focus:outline-none"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Bar matching mockup */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search students, courses, assignments, or anything..."
            onClick={onOpenSearch}
            className="w-full pl-10 pr-16 py-2.5 bg-gray-50/80 hover:bg-gray-50 focus:bg-white text-sm text-gray-900 placeholder:text-gray-400 rounded-xl border border-gray-200/80 focus:border-[#FF6500] focus:ring-2 focus:ring-[#FF6500]/15 outline-none transition duration-150"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white border border-gray-200 text-[10px] font-semibold text-gray-400">
            <span>Ctrl</span>
            <span>K</span>
          </div>
        </div>
      </div>

      {/* Right Controls: Bell, Messages, Profile Avatar */}
      <div className="flex items-center gap-3 sm:gap-5 ml-4">
        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotificationOpen(!notificationOpen); setMessagesOpen(false); setProfileDropdownOpen(false); }}
            className="relative p-2.5 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition focus:outline-none"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 stroke-[1.8]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF6500] rounded-full ring-2 ring-white animate-pulse" />
          </button>

          {notificationOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="font-bold text-sm text-gray-900">Notifications</span>
                <span className="text-[11px] font-bold text-[#FF6500] bg-orange-50 px-2.5 py-0.5 rounded-full">2 Unread</span>
              </div>
              <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto mt-2">
                {sampleNotifications.map((notif) => (
                  <div 
                    key={notif.id}
                    onClick={() => { setNotificationOpen(false); onNavigateToTab && onNavigateToTab('notices'); }}
                    className="py-2.5 px-2 hover:bg-gray-50 rounded-xl cursor-pointer transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6500] flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 leading-snug">{notif.title}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Messages / Chat Bubble Icon */}
        <div className="relative" ref={msgRef}>
          <button
            onClick={() => { setMessagesOpen(!messagesOpen); setNotificationOpen(false); setProfileDropdownOpen(false); }}
            className="relative p-2.5 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition focus:outline-none"
            aria-label="Messages"
          >
            <MessageSquare className="w-5 h-5 stroke-[1.8]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF6500] rounded-full ring-2 ring-white" />
          </button>

          {messagesOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="font-bold text-sm text-gray-900">Direct Messages</span>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Active</span>
              </div>
              <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto mt-2">
                {sampleMessages.map((msg) => (
                  <div 
                    key={msg.id}
                    onClick={() => { setMessagesOpen(false); onNavigateToTab && onNavigateToTab('meetings'); }}
                    className="py-2.5 px-2 hover:bg-gray-50 rounded-xl cursor-pointer transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-[#FF6500] font-bold text-xs flex items-center justify-center shrink-0">
                      {msg.sender.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-gray-900 truncate">{msg.sender}</p>
                        <span className="text-[10px] text-gray-400">{msg.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{msg.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar & Name Info */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileDropdownOpen(!profileDropdownOpen); setNotificationOpen(false); setMessagesOpen(false); }}
            className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-gray-50 transition focus:outline-none"
          >
            {teacherProfile.avatar ? (
              <img
                src={teacherProfile.avatar}
                alt={teacherProfile.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-[#FF6500]/25 shadow-2xs"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF6500] to-orange-400 text-white font-black text-xs flex items-center justify-center ring-2 ring-[#FF6500]/25 shadow-2xs">
                PS
              </div>
            )}
            <div className="hidden md:flex flex-col text-left">
              <span className="text-sm font-bold text-[#111827] leading-tight">{teacherProfile.name}</span>
              <span className="text-xs text-gray-400 font-medium mt-0.5">Faculty · CSE</span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-sm font-bold text-gray-900">{teacherProfile.name}</p>
                <p className="text-xs text-gray-500">{teacherProfile.email}</p>
                <span className="inline-block mt-1 text-[10px] font-semibold bg-orange-50 text-[#FF6500] px-2 py-0.5 rounded-full">
                  {teacherProfile.title}
                </span>
              </div>

              <div className="py-1">
                {onSwitchToStudent && (
                  <button
                    onClick={() => { setProfileDropdownOpen(false); onSwitchToStudent(); }}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-orange-50 hover:text-[#FF6500] rounded-lg transition"
                  >
                    <span className="flex items-center gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-gray-500" />
                      Switch to Student View
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  onClick={() => { setProfileDropdownOpen(false); onNavigateToTab && onNavigateToTab('profile'); }}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 rounded-lg transition"
                >
                  My Faculty Profile
                </button>
                <button
                  onClick={() => { setProfileDropdownOpen(false); onNavigateToTab && onNavigateToTab('settings'); }}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 rounded-lg transition"
                >
                  Account Settings
                </button>
              </div>

              {onBackToLanding && (
                <div className="pt-1 border-t border-gray-100">
                  <button
                    onClick={() => { setProfileDropdownOpen(false); onBackToLanding(); }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    Back to Orbit Landing
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
