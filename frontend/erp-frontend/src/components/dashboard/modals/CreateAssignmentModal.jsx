import React, { useState } from 'react';
import { X, Plus, Calendar, BookOpen, Award, Check } from 'lucide-react';
import { teacherCourses } from '../data/teacherData';

export default function CreateAssignmentModal({ isOpen, onClose, onCreated }) {
  const [title, setTitle] = useState('');
  const [course, setCourse] = useState('CSE301');
  const [dueDate, setDueDate] = useState('2025-10-24');
  const [maxMarks, setMaxMarks] = useState('20');
  const [instructions, setInstructions] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      if (onCreated) {
        onCreated({
          title,
          course,
          dueDate,
          maxMarks,
          instructions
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
            <h3 className="text-lg font-bold text-gray-900">Create New Assignment</h3>
            <p className="text-xs text-gray-500">Publish task or homework for your students</p>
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
            <label className="text-xs font-semibold text-gray-700 block mb-1">Assignment Title *</label>
            <input 
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Assignment 3: Red-Black Trees & B-Trees"
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500] focus:bg-white transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Target Course</label>
              <select 
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-[#FF6500]"
              >
                {teacherCourses.map(c => (
                  <option key={c.id} value={c.code}>{c.code} - {c.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Due Date</label>
              <input 
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-[#FF6500]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Maximum Points / Marks</label>
            <input 
              type="number"
              value={maxMarks}
              onChange={(e) => setMaxMarks(e.target.value)}
              min="5"
              max="100"
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 outline-none focus:border-[#FF6500]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Problem Description & Rubric</label>
            <textarea
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Write problem statements, test case requirements, or submission guidelines..."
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
              className="px-5 py-2 text-xs font-bold text-white bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              {isSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Published!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Publish Assignment</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
