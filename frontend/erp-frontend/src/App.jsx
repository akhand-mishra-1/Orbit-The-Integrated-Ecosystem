import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import VideoModal from './components/VideoModal';
import SearchModal from './components/SearchModal';
import StudentDashboard from './components/dashboard/StudentDashboard';
import TeacherDashboard from './components/dashboard/TeacherDashboard';
import { LayoutDashboard, Globe, GraduationCap, School } from 'lucide-react';

export default function App() {
  // Synchronize view with URL hash or default to 'teacher' per user request: "ok make a teacher dashboard"
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash === '#landing') return 'landing';
      if (window.location.hash === '#student' || window.location.hash === '#dashboard') return 'student';
      if (window.location.hash === '#teacher') return 'teacher';
    }
    // Default to 'teacher'
    return 'teacher';
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#landing') {
        setCurrentView('landing');
      } else if (window.location.hash === '#student' || window.location.hash === '#dashboard') {
        setCurrentView('student');
      } else if (window.location.hash === '#teacher') {
        setCurrentView('teacher');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const switchView = (view) => {
    setCurrentView(view);
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (mode = 'signin') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <>
      {currentView === 'teacher' ? (
        /* Render Full Teacher Dashboard System */
        <TeacherDashboard 
          onBackToLanding={() => switchView('landing')} 
          onSwitchToStudent={() => switchView('student')} 
        />
      ) : currentView === 'student' ? (
        /* Render Full Student Dashboard System */
        <StudentDashboard 
          onBackToLanding={() => switchView('landing')} 
          onSwitchToTeacher={() => switchView('teacher')} 
        />
      ) : (
        /* Render Landing Page */
        <div className="min-h-screen bg-white text-[#111827] flex flex-col selection:bg-[#FF6500]/15 selection:text-[#FF6500] overflow-x-hidden font-sans">
          {/* 1. Top Navigation Bar with Direct Portal CTAs */}
          <Navbar 
            onOpenAuth={() => handleOpenAuth('signin')} 
            onOpenSearch={() => setSearchModalOpen(true)}
            onOpenDashboard={() => switchView('teacher')}
          />

          {/* Main Content Area */}
          <main className="flex-1 w-full">
            {/* 2. Hero Section */}
            <Hero 
              onOpenAuth={() => switchView('teacher')} 
              onOpenVideo={() => setVideoModalOpen(true)} 
            />

            {/* 3. Features Section */}
            <Features 
              onOpenAuth={() => switchView('teacher')} 
            />
          </main>

          {/* 4. Production Quality Footer */}
          <Footer 
            onOpenAuth={() => switchView('teacher')} 
          />

          {/* Interactive Modals */}
          <AuthModal 
            isOpen={authModalOpen} 
            initialMode={authMode} 
            onClose={() => setAuthModalOpen(false)} 
          />

          <VideoModal 
            isOpen={videoModalOpen} 
            onClose={() => setVideoModalOpen(false)} 
          />

          <SearchModal 
            isOpen={searchModalOpen} 
            onClose={() => setSearchModalOpen(false)} 
          />
        </div>
      )}

      {/* Floating Quick Navigation Pill to toggle between Teacher, Student & Landing Page */}
      <aside aria-label="Ecosystem View Switcher" className="fixed bottom-5 right-5 z-50 flex items-center bg-gray-900/90 backdrop-blur-md text-white p-1 rounded-full shadow-2xl border border-white/10 text-xs font-semibold">
        <button
          onClick={() => switchView('teacher')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition ${
            currentView === 'teacher' ? 'bg-[#FF6500] text-white shadow-xs' : 'text-gray-300 hover:text-white'
          }`}
          title="Switch to Teacher Dashboard (Dr. P. Singh)"
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Teacher View</span>
        </button>

        <button
          onClick={() => switchView('student')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition ${
            currentView === 'student' ? 'bg-[#FF6500] text-white shadow-xs' : 'text-gray-300 hover:text-white'
          }`}
          title="Switch to Student Dashboard (Akhand Mishra)"
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Student View</span>
        </button>

        <button
          onClick={() => switchView('landing')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition ${
            currentView === 'landing' ? 'bg-[#FF6500] text-white shadow-xs' : 'text-gray-300 hover:text-white'
          }`}
          title="Switch to Orbit Public Landing Page"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Landing Page</span>
        </button>
      </aside>
    </>
  );
}
