import React, { useState } from 'react';
import { X, FileText, Download, Check, Award, MessageSquare } from 'lucide-react';

export default function GradeSubmissionModal({ isOpen, onClose, submission, onGradeSubmitted }) {
  const [score, setScore] = useState(submission?.score || '18');
  const [feedback, setFeedback] = useState('Good implementation of algorithm. Make sure to optimize edge cases in recursive rotations.');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !submission) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      if (onGradeSubmitted) {
        onGradeSubmitted({
          ...submission,
          score: Number(score),
          status: 'Graded',
          statusColor: 'bg-emerald-50 text-emerald-600 border border-emerald-200/60',
          feedback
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
            <h3 className="text-lg font-bold text-gray-900">Grade Student Submission</h3>
            <p className="text-xs text-gray-500">Review work and assign marks with constructive feedback</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Student Info Card */}
          <div className="p-4 rounded-xl bg-orange-50/60 border border-orange-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FF6500] text-white font-bold text-sm flex items-center justify-center">
                {submission.student?.charAt(0) || 'S'}
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">{submission.student}</h4>
                <p className="text-xs text-gray-500">{submission.course} • {submission.assignment}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-400 block">Submitted On</span>
              <span className="text-xs font-semibold text-gray-700">{submission.submittedOn}</span>
            </div>
          </div>

          {/* Attached submission file */}
          <div className="p-3 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-gray-500" />
              <div className="text-left">
                <p className="text-xs font-semibold text-gray-800">{submission.submissionFile || `${submission.student.toLowerCase().replace(' ', '_')}_work.pdf`}</p>
                <p className="text-[10px] text-gray-400">PDF Document • 2.4 MB</p>
              </div>
            </div>
            <button
              type="button"
              className="flex items-center gap-1 text-xs font-semibold text-[#FF6500] hover:text-[#E55A00] px-2 py-1 rounded-lg hover:bg-orange-50 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>

          {/* Score input */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Score (Max {submission.maxScore || 20} Marks) *
            </label>
            <div className="relative">
              <input 
                type="number"
                required
                min="0"
                max={submission.maxScore || 20}
                value={score}
                onChange={(e) => setScore(e.target.value)}
                className="w-full text-sm font-bold text-gray-900 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500] focus:bg-white"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400">
                / {submission.maxScore || 20} Marks
              </span>
            </div>
          </div>

          {/* Feedback textarea */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Faculty Feedback & Rubric Notes</label>
            <textarea
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Provide comments to help the student improve..."
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500] focus:bg-white resize-none"
            />
          </div>

          {/* Actions */}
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
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              {isSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Graded!</span>
                </>
              ) : (
                <>
                  <Award className="w-4 h-4" />
                  <span>Submit Grade</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
