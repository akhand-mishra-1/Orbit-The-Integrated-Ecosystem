import React from 'react';
import { 
  Home, 
  BookOpen, 
  CalendarCheck, 
  Bookmark, 
  Clock, 
  Bell, 
  Calendar as CalendarIcon, 
  CreditCard, 
  User, 
  FileBarChart, 
  HelpCircle, 
  Settings, 
  ArrowRight,
  ArrowLeft,
  X
} from 'lucide-react';
import orbitLogo from '../../assets/orbit_logo.png';

export default function Sidebar({ activeTab, setActiveTab, onBackToLanding, onSwitchToTeacher, isMobileOpen, onCloseMobile }) {
  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
    { id: 'assessments', label: 'Assessments', icon: Bookmark },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'notices', label: 'Notices', icon: Bell },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'fees', label: 'Fee Management', icon: CreditCard },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const othersNavItems = [
    { id: 'reports', label: 'Reports', icon: FileBarChart },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile} 
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Main Left Sidebar */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-gray-100 flex flex-col justify-between transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Top Logo Header (shrink-0) */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-gray-50/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <img 
              src={orbitLogo} 
              alt="Orbit Logo" 
              className="h-7 w-auto object-contain" 
            />
            <div className="flex flex-col">
              <span className="text-base font-extrabold text-[#111827] leading-none tracking-tight">Orbit</span>
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">College ERP</span>
            </div>
          </div>

          {/* Mobile close button */}
          <button 
            onClick={onCloseMobile} 
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation Area (Takes remaining height, scrolls smoothly if needed) */}
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col py-1">
          {/* Quick Switch to Teacher View / Back to Landing page */}
          <div className="px-3 pt-1 pb-1 space-y-1">
            {onSwitchToTeacher && (
              <button
                onClick={onSwitchToTeacher}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-600 hover:text-[#FF6500] hover:bg-orange-50/70 transition group border border-gray-100 bg-gray-50/50"
                title="Switch to Teacher Dashboard View"
              >
                <span>View as Teacher</span>
                <span className="text-[10px] bg-orange-100 text-[#FF6500] px-1.5 py-0.5 rounded font-bold">Switch</span>
              </button>
            )}

            <button
              onClick={onBackToLanding}
              className="w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-400 hover:text-[#FF6500] hover:bg-orange-50/50 transition group border border-dashed border-gray-200"
              title="Return to Orbit public homepage"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition group-hover:-translate-x-0.5 text-gray-400 group-hover:text-[#FF6500]" />
              <span>Back to Landing</span>
            </button>
          </div>

          {/* Main Navigation Links */}
          <nav className="px-3 py-1 space-y-0.5">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 text-left
                    ${isActive 
                      ? 'bg-[#FFF5EE] text-[#FF6500] font-bold shadow-2xs' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FF6500]' : 'text-gray-500'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Others Navigation Section */}
          <div className="px-3 pt-1.5">
            <div className="px-3.5 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Others
            </div>
            <div className="space-y-0.5 mt-0.5">
              {othersNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition text-left
                      ${isActive 
                        ? 'bg-[#FFF5EE] text-[#FF6500] font-bold' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FF6500]' : 'text-gray-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom "Keep Learning Keep Growing" Card (shrink-0, pinned cleanly inside viewport) */}
        <div className="p-3 border-t border-gray-100 bg-white shrink-0">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF8F3] via-[#FFF3EA] to-[#FFE8D6] p-3.5 border border-orange-100/90 shadow-2xs flex items-center justify-between">
            <div className="z-10">
              <p className="text-xs font-black text-[#111827] leading-tight">Keep Learning</p>
              <p className="text-xs font-black text-[#FF6500] leading-tight mt-0.5">Keep Growing</p>
              <button 
                onClick={() => handleNavClick('courses')}
                className="mt-2.5 w-6 h-6 rounded-full bg-[#FF6500] text-white flex items-center justify-center cursor-pointer hover:bg-[#E55A00] transition shadow-2xs group"
                title="Explore My Courses"
              >
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Stylized student illustration avatar */}
            <div className="w-12 h-12 relative flex items-center justify-center shrink-0">
              <span className="absolute -top-0.5 right-1.5 w-2 h-2 rounded-full bg-[#FF6500]" />
              <div className="w-10 h-10 rounded-full bg-orange-100/80 flex items-center justify-center border-2 border-white shadow-2xs">
                <span className="text-xl select-none">🎒</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
