import React, { useState } from 'react';
import { Settings, Bell, Lock, Shield, Check } from 'lucide-react';

export default function TeacherSettingsView() {
  const [notifySubmissions, setNotifySubmissions] = useState(true);
  const [notifyMeetings, setNotifyMeetings] = useState(true);
  const [autoSaveGradebook, setAutoSaveGradebook] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200 max-w-3xl">
      {/* Top Header */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Faculty Portal Settings</h1>
        <p className="text-sm text-gray-500 font-medium">Configure grading automation, alerts, and security preferences</p>
      </div>

      {/* Notifications card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs space-y-4">
        <h2 className="text-base font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#FF6500]" />
          <span>Notification Preferences</span>
        </h2>

        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-xs font-bold text-gray-900">Student Assignment Submissions</p>
            <p className="text-[11px] text-gray-500">Get notified whenever a student submits an assignment or report</p>
          </div>
          <input 
            type="checkbox" 
            checked={notifySubmissions} 
            onChange={(e) => setNotifySubmissions(e.target.checked)}
            className="w-4 h-4 accent-[#FF6500] cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between py-2 border-t border-gray-50">
          <div>
            <p className="text-xs font-bold text-gray-900">Meeting & Academic Reminders</p>
            <p className="text-[11px] text-gray-500">Receive 15-minute reminders for lectures and faculty syncs</p>
          </div>
          <input 
            type="checkbox" 
            checked={notifyMeetings} 
            onChange={(e) => setNotifyMeetings(e.target.checked)}
            className="w-4 h-4 accent-[#FF6500] cursor-pointer"
          />
        </div>
      </div>

      {/* Grading automation */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs space-y-4">
        <h2 className="text-base font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#FF6500]" />
          <span>Gradebook Automation & Calculations</span>
        </h2>

        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-xs font-bold text-gray-900">Auto-calculate Letter Grades</p>
            <p className="text-[11px] text-gray-500">Automatically map percentage to A+, A, B+ scale according to UGC guidelines</p>
          </div>
          <input 
            type="checkbox" 
            checked={autoSaveGradebook} 
            onChange={(e) => setAutoSaveGradebook(e.target.checked)}
            className="w-4 h-4 accent-[#FF6500] cursor-pointer"
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1.5"
        >
          {isSaved ? (
            <>
              <Check className="w-4 h-4" />
              <span>Preferences Saved!</span>
            </>
          ) : (
            <span>Save Preferences</span>
          )}
        </button>
      </div>
    </div>
  );
}
