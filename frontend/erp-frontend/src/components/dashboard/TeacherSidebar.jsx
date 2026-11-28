import React from 'react';
import { 
  Home, 
  BookOpen, 
  CalendarCheck, 
  BookmarkCheck, 
  FileText, 
  Clock, 
  Users, 
  GraduationCap, 
  FolderArchive, 
  Bell, 
  Video, 
  User, 
  Settings, 
  HelpCircle, 
  ArrowRight,
  ArrowLeft,
  X
} from 'lucide-react';
import orbitLogo from '../../assets/orbit_logo.png';

export default function TeacherSidebar({ 
  activeTab, 
  setActiveTab, 
  onBackToLanding, 
  onSwitchToStudent,
  isMobileOpen, 
  onCloseMobile 
}) {
  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
    { id: 'assessments', label: 'Assessments', icon: BookmarkCheck },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'gradebook', label: 'Gradebook', icon: GraduationCap },
    { id: 'resources', label: 'Academic Resources', icon: FolderArchive },
    { id: 'notices', label: 'Notices', icon: Bell },
    { id: 'meetings', label: 'Meetings', icon: Video },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const bottomNavItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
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
        {/* Scrollable Nav Area */}
        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col">
          {/* Logo Header */}
          <div className="h-20 px-6 flex items-center justify-between border-b border-gray-50/80 shrink-0">
            <div className="flex items-center gap-2.5">
              <img 
                src={orbitLogo} 
                alt="Orbit Logo" 
                className="h-8 w-auto object-contain" 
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

          {/* Quick Switch to Student View / Landing Link */}
          <div className="px-4 pt-2.5 pb-1 space-y-1">
            {onSwitchToStudent && (
              <button
                onClick={onSwitchToStudent}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-500 hover:text-[#FF6500] hover:bg-orange-50/60 transition group border border-gray-100 bg-gray-50/50"
                title="Switch to Student Dashboard View"
              >
                <span>View as Student</span>
                <span className="text-[10px] bg-orange-100 text-[#FF6500] px-1.5 py-0.5 rounded font-bold">Switch</span>
              </button>
            )}

            {onBackToLanding && (
              <button
                onClick={onBackToLanding}
                className="w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-400 hover:text-[#FF6500] hover:bg-orange-50/40 transition group border border-dashed border-gray-200"
                title="Return to Orbit public homepage"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition group-hover:-translate-x-0.5 text-gray-400 group-hover:text-[#FF6500]" />
                <span>Back to Landing</span>
              </button>
            )}
          </div>

          {/* Main Navigation Links */}
          <nav className="px-3 py-2 space-y-0.5 flex-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 text-left
                    ${isActive 
                      ? 'bg-[#FFF5EE] text-[#FF6500] font-bold shadow-2xs' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className={`w-[18px] h-[18px] shrink-0 ${isActive ? 'text-[#FF6500]' : 'text-gray-500'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Settings & Help Section */}
          <div className="px-3 pt-2 pb-2 border-t border-gray-100/80">
            <div className="space-y-0.5">
              {bottomNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`
                      w-full flex items-center gap-3.5 px-3.5 py-2 rounded-xl text-sm font-medium transition text-left
                      ${isActive 
                        ? 'bg-[#FFF5EE] text-[#FF6500] font-bold' 
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                      }
                    `}
                  >
                    <Icon className={`w-[18px] h-[18px] shrink-0 ${isActive ? 'text-[#FF6500]' : 'text-gray-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom "Teach Inspire Build Futures" Banner Card */}
        <div className="p-3.5 border-t border-gray-100 bg-white shrink-0">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF5EE] via-[#FFEFE4] to-[#FFE2D1] p-3.5 border border-orange-200/60 shadow-xs flex items-center justify-between">
            {/* Left Content */}
            <div className="z-10 flex flex-col">
              <span className="text-xs font-black text-gray-900 leading-tight tracking-tight">Teach</span>
              <span className="text-xs font-black text-[#FF6500] leading-tight tracking-tight">Inspire</span>
              <span className="text-xs font-black text-gray-800 leading-tight tracking-tight">Build Futures</span>

              <button 
                onClick={() => handleNavClick('courses')}
                className="mt-3 w-6 h-6 rounded-full bg-white text-[#FF6500] flex items-center justify-center cursor-pointer hover:bg-[#FF6500] hover:text-white transition shadow-sm group border border-orange-200/50"
                title="Explore Teaching Courses"
              >
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Right Graphic / Teacher Vector */}
            <div className="relative w-20 h-20 -mr-2 -mb-2 shrink-0 flex items-center justify-center select-none pointer-events-none">
              {/* Background circular glow */}
              <div className="absolute w-16 h-16 rounded-full bg-orange-400/20 blur-md" />
              
              {/* Teacher SVG Illustration */}
              <svg viewBox="0 0 100 100" className="w-full h-full relative z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background soft circle */}
                <circle cx="50" cy="50" r="38" fill="#FF8A3D" fillOpacity="0.25" />
                <circle cx="50" cy="50" r="30" fill="#FF6500" fillOpacity="0.15" />
                
                {/* Person Head */}
                <circle cx="50" cy="30" r="11" fill="#2D3748" />
                {/* Hair/Face accent */}
                <path d="M41 27C41 22 45 18 50 18C55 18 59 22 59 27C57 26 53 25 50 25C47 25 43 26 41 27Z" fill="#1A202C" />
                <circle cx="50" cy="32" r="8" fill="#FBD38D" />
                {/* Beard */}
                <path d="M44 33C45 38 48 40 50 40C52 40 55 38 56 33C53 35 47 35 44 33Z" fill="#2D3748" />

                {/* Torso & Shirt */}
                <path d="M33 58C33 46 41 43 50 43C59 43 67 46 67 58V78H33V58Z" fill="#FF6500" />
                <path d="M45 43H55V60L50 63L45 60V43Z" fill="#FFFFFF" />
                <path d="M48 46H52V56H48V46Z" fill="#2D3748" />

                {/* Left Arm holding tablet */}
                <path d="M33 54L26 64C25 66 26 68 28 69L38 72" stroke="#FF6500" strokeWidth="4" strokeLinecap="round" />
                {/* Right Arm */}
                <path d="M67 54L72 65C73 67 71 69 69 70L58 72" stroke="#FF6500" strokeWidth="4" strokeLinecap="round" />

                {/* Digital Tablet / Book */}
                <rect x="36" y="60" width="28" height="20" rx="3" fill="#1A202C" />
                <rect x="39" y="63" width="22" height="14" rx="2" fill="#E2E8F0" />
                <line x1="42" y1="67" x2="52" y2="67" stroke="#FF6500" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="42" y1="71" x2="57" y2="71" stroke="#718096" strokeWidth="1.2" strokeLinecap="round" />

                {/* Floating sparkles */}
                <circle cx="28" cy="28" r="2" fill="#FF6500" />
                <circle cx="74" cy="34" r="2.5" fill="#FF6500" />
              </svg>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
