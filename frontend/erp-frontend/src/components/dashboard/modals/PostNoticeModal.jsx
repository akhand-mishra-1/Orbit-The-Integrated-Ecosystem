import React, { useState } from 'react';
import { X, Megaphone, Send, Check } from 'lucide-react';
import { teacherCourses } from '../data/teacherData';

export default function PostNoticeModal({ isOpen, onClose, onNoticePosted }) {
  const [title, setTitle] = useState('');
  const [targetAudience, setTargetAudience] = useState('All Enrolled Students');
  const [urgency, setUrgency] = useState('Normal');
  const [content, setContent] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      if (onNoticePosted) {
        onNoticePosted({
          title,
          targetAudience,
          urgency,
          content,
          date: 'Just now'
        });
      }
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Post Announcement</h3>
            <p className="text-xs text-gray-500">Publish notice to department board or course batches</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Notice Title *</label>
            <input 
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Schedule for Mid-Sem Practical Evaluations"
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Target Audience</label>
              <select 
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500]"
              >
                <option>All Enrolled Students (186)</option>
                <option>CSE301 Students Only</option>
                <option>CSE302 Students Only</option>
                <option>CSE303 Students Only</option>
                <option>CSE Department Faculty</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Priority Level</label>
              <select 
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500]"
              >
                <option>Normal Announcement</option>
                <option>Important / Urgent</option>
                <option>Academic Calendar Event</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Notice Details *</label>
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Provide complete notice details, venue instructions, or exam timings..."
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500] focus:bg-white resize-none"
            />
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSuccess}
              className="px-5 py-2 text-xs font-bold text-white bg-[#FF6500] hover:bg-[#E55A00] rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              {isSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Notice Posted!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Post Notice</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
