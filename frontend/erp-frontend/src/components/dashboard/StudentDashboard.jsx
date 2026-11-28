import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import DashboardOverview from './views/DashboardOverview';
import MyCoursesView from './views/MyCoursesView';
import CourseDetailView from './views/CourseDetailView';
import AttendanceView from './views/AttendanceView';
import AssessmentsView from './views/AssessmentsView';
import TimetableView from './views/TimetableView';
import FeeManagementView from './views/FeeManagementView';
import NoticesView from './views/NoticesView';
import CalendarView from './views/CalendarView';
import ProfileView from './views/ProfileView';
import ReportsView from './views/ReportsView';
import ExaminationsView from './views/ExaminationsView';
import HelpSettingsView from './views/HelpSettingsView';

export default function StudentDashboard({ onBackToLanding, onSwitchToTeacher }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedSemester, setSelectedSemester] = useState('7th Semester');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Navigate helper
  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open course detail view
  const handleSelectCourse = (course, subTab = 'overview') => {
    setSelectedCourse(course);
    setActiveTab('course-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] flex font-sans selection:bg-[#FF6500]/15 selection:text-[#FF6500]">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'course-detail') {
            setSelectedCourse(null);
          }
        }}
        onBackToLanding={onBackToLanding}
        onSwitchToTeacher={onSwitchToTeacher}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* 2. Main Content Container (offset by sidebar width on lg screens) */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <Header
          onOpenMobileMenu={() => setIsMobileSidebarOpen(true)}
          selectedSemester={selectedSemester}
          onSelectSemester={setSelectedSemester}
          onNavigateToNotices={() => handleNavigate('notices')}
        />

        {/* Dynamic Page Views */}
        <main className="flex-1 p-4 sm:p-7 md:p-8 max-w-[1600px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardOverview 
              onNavigate={handleNavigate}
              selectedSemester={selectedSemester}
              onSelectSemester={setSelectedSemester}
            />
          )}

          {activeTab === 'courses' && (
            <MyCoursesView 
              onSelectCourse={handleSelectCourse} 
              onNavigateToSection={handleNavigate}
            />
          )}

          {activeTab === 'course-detail' && (
            <CourseDetailView
              courseId={selectedCourse?.id || 'CS301'}
              onBack={() => setActiveTab('courses')}
              onNavigateToAssignment={() => handleNavigate('assessments')}
            />
          )}

          {activeTab === 'attendance' && (
            <AttendanceView />
          )}

          {activeTab === 'assessments' && (
            <AssessmentsView />
          )}

          {activeTab === 'timetable' && (
            <TimetableView />
          )}

          {activeTab === 'fees' && (
            <FeeManagementView />
          )}

          {activeTab === 'notices' && (
            <NoticesView />
          )}

          {activeTab === 'calendar' && (
            <CalendarView />
          )}

          {activeTab === 'profile' && (
            <ProfileView />
          )}

          {activeTab === 'reports' && (
            <ReportsView />
          )}

          {activeTab === 'examinations' && (
            <ExaminationsView />
          )}

          {activeTab === 'help' && (
            <HelpSettingsView mode="help" />
          )}

          {activeTab === 'settings' && (
            <HelpSettingsView mode="settings" />
          )}
        </main>
      </div>
    </div>
  );
}
