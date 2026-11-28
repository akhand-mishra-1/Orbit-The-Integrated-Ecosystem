import React, { useState, useEffect } from 'react';
import TeacherSidebar from './TeacherSidebar';
import TeacherHeader from './TeacherHeader';

// Views
import TeacherOverview from './views/TeacherOverview';
import TeacherCoursesView from './views/TeacherCoursesView';
import TeacherAttendanceView from './views/TeacherAttendanceView';
import TeacherAssignmentsView from './views/TeacherAssignmentsView';
import TeacherAssessmentsView from './views/TeacherAssessmentsView';
import TeacherTimetableView from './views/TeacherTimetableView';
import TeacherStudentsView from './views/TeacherStudentsView';
import TeacherGradebookView from './views/TeacherGradebookView';
import TeacherResourcesView from './views/TeacherResourcesView';
import TeacherNoticesView from './views/TeacherNoticesView';
import TeacherMeetingsView from './views/TeacherMeetingsView';
import TeacherProfileView from './views/TeacherProfileView';
import TeacherSettingsView from './views/TeacherSettingsView';

// Modals
import MarkAttendanceModal from './modals/MarkAttendanceModal';
import CreateAssignmentModal from './modals/CreateAssignmentModal';
import UploadMaterialModal from './modals/UploadMaterialModal';
import PostNoticeModal from './modals/PostNoticeModal';
import GradeSubmissionModal from './modals/GradeSubmissionModal';
import SearchModal from '../SearchModal';

export default function TeacherDashboard({ onBackToLanding, onSwitchToStudent }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Modals state
  const [markAttendanceOpen, setMarkAttendanceOpen] = useState(false);
  const [createAssignmentOpen, setCreateAssignmentOpen] = useState(false);
  const [uploadMaterialOpen, setUploadMaterialOpen] = useState(false);
  const [postNoticeOpen, setPostNoticeOpen] = useState(false);
  const [gradeModalOpen, setGradeModalOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Handle Ctrl + K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGradeSubmission = (submission) => {
    setSelectedSubmission(submission);
    setGradeModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] flex font-sans selection:bg-[#FF6500]/15 selection:text-[#FF6500]">
      {/* 1. Left Sidebar Navigation */}
      <TeacherSidebar
        activeTab={activeTab}
        setActiveTab={handleNavigate}
        onBackToLanding={onBackToLanding}
        onSwitchToStudent={onSwitchToStudent}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* 2. Main Content Container */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <TeacherHeader
          onOpenMobileMenu={() => setIsMobileSidebarOpen(true)}
          onOpenSearch={() => setSearchModalOpen(true)}
          onNavigateToTab={handleNavigate}
          onSwitchToStudent={onSwitchToStudent}
          onBackToLanding={onBackToLanding}
        />

        {/* Dynamic Page Views */}
        <main className="flex-1 p-4 sm:p-7 md:p-8 max-w-[1600px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <TeacherOverview 
              onNavigate={handleNavigate}
              onOpenMarkAttendance={() => setMarkAttendanceOpen(true)}
              onOpenCreateAssignment={() => setCreateAssignmentOpen(true)}
              onOpenUploadMaterial={() => setUploadMaterialOpen(true)}
              onOpenPostNotice={() => setPostNoticeOpen(true)}
              onOpenGradeSubmission={handleOpenGradeSubmission}
            />
          )}

          {activeTab === 'courses' && (
            <TeacherCoursesView 
              onOpenMarkAttendance={() => setMarkAttendanceOpen(true)}
              onOpenCreateAssignment={() => setCreateAssignmentOpen(true)}
              onOpenUploadMaterial={() => setUploadMaterialOpen(true)}
            />
          )}

          {activeTab === 'attendance' && (
            <TeacherAttendanceView 
              onOpenMarkAttendance={() => setMarkAttendanceOpen(true)} 
            />
          )}

          {activeTab === 'assignments' && (
            <TeacherAssignmentsView 
              onOpenCreateAssignment={() => setCreateAssignmentOpen(true)}
              onOpenGradeSubmission={handleOpenGradeSubmission}
            />
          )}

          {activeTab === 'assessments' && (
            <TeacherAssessmentsView />
          )}

          {activeTab === 'timetable' && (
            <TeacherTimetableView />
          )}

          {activeTab === 'students' && (
            <TeacherStudentsView />
          )}

          {activeTab === 'gradebook' && (
            <TeacherGradebookView />
          )}

          {activeTab === 'resources' && (
            <TeacherResourcesView 
              onOpenUploadMaterial={() => setUploadMaterialOpen(true)} 
            />
          )}

          {activeTab === 'notices' && (
            <TeacherNoticesView 
              onOpenPostNotice={() => setPostNoticeOpen(true)} 
            />
          )}

          {activeTab === 'meetings' && (
            <TeacherMeetingsView />
          )}

          {activeTab === 'profile' && (
            <TeacherProfileView />
          )}

          {activeTab === 'settings' && (
            <TeacherSettingsView />
          )}

          {activeTab === 'help' && (
            <TeacherSettingsView />
          )}
        </main>
      </div>

      {/* Interactive Modals */}
      <MarkAttendanceModal
        isOpen={markAttendanceOpen}
        onClose={() => setMarkAttendanceOpen(false)}
      />

      <CreateAssignmentModal
        isOpen={createAssignmentOpen}
        onClose={() => setCreateAssignmentOpen(false)}
      />

      <UploadMaterialModal
        isOpen={uploadMaterialOpen}
        onClose={() => setUploadMaterialOpen(false)}
      />

      <PostNoticeModal
        isOpen={postNoticeOpen}
        onClose={() => setPostNoticeOpen(false)}
      />

      <GradeSubmissionModal
        isOpen={gradeModalOpen}
        onClose={() => setGradeModalOpen(false)}
        submission={selectedSubmission}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </div>
  );
}
