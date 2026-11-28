import React, { useState } from 'react';
import { 
  FileText, 
  Clock, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  Calendar,
  X,
  FileUp,
  Download
} from 'lucide-react';
import { assignmentsList } from '../data/studentData';

export default function AssessmentsView() {
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'submitted'
  const [assignments, setAssignments] = useState(assignmentsList);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [submissionComments, setSubmissionComments] = useState('');
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const pendingCount = assignments.filter(a => a.status === 'Pending').length;
  const submittedCount = assignments.filter(a => a.status === 'Submitted').length;

  const filteredAssignments = assignments.filter(a => {
    if (filter === 'pending') return a.status === 'Pending';
    if (filter === 'submitted') return a.status === 'Submitted';
    return true;
  });

  const handleOpenSubmit = (assignment) => {
    setSelectedAssignment(assignment);
    setIsSubmitModalOpen(true);
    setSubmissionSuccess(false);
    setUploadedFile(null);
    setSubmissionComments('');
  };

  const handleOpenDetail = (assignment) => {
    setSelectedAssignment(assignment);
    setIsDetailModalOpen(true);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleSubmitAssignment = (e) => {
    e.preventDefault();
    if (!uploadedFile) {
      alert("Please choose a file to submit!");
      return;
    }

    // Update assignment status in state
    setAssignments(prev => prev.map(a => {
      if (a.id === selectedAssignment.id) {
        return {
          ...a,
          status: 'Submitted',
          daysLeft: 'Submitted Just Now',
          score: 'Pending Review'
        };
      }
      return a;
    }));

    setSubmissionSuccess(true);
    setTimeout(() => {
      setIsSubmitModalOpen(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Assignments
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            View and submit your course assignments.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            filter === 'all'
              ? 'bg-[#FFF5EE] text-[#FF6500] shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          All ({assignments.length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            filter === 'pending'
              ? 'bg-[#FFF5EE] text-[#FF6500] shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          Pending ({pendingCount})
        </button>
        <button
          onClick={() => setFilter('submitted')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            filter === 'submitted'
              ? 'bg-[#FFF5EE] text-[#FF6500] shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          Submitted ({submittedCount})
        </button>
      </div>

      {/* Assignments List Cards */}
      <div className="space-y-3">
        {filteredAssignments.map((a) => {
          const isPending = a.status === 'Pending';
          return (
            <div
              key={a.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs hover:shadow-xs transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              {/* Left Details */}
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 ${
                  isPending ? 'bg-orange-50 text-[#FF6500]' : 'bg-emerald-50 text-emerald-600'
                }`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                      {a.title}
                    </h3>
                    <span className="text-xs text-gray-400 font-medium hidden sm:inline">
                      • {a.course} ({a.courseCode})
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-medium mt-0.5 sm:hidden">
                    {a.course} ({a.courseCode})
                  </p>

                  <div className="flex items-center gap-3 mt-1.5 text-xs">
                    <span className="text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      <span>{a.due}</span>
                    </span>
                    <span className={`font-bold ${a.urgent ? 'text-rose-500' : 'text-[#FF6500]'}`}>
                      {a.daysLeft}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Status Badge & Action Buttons */}
              <div className="flex items-center gap-3 self-end sm:self-center">
                {/* Status Pill */}
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isPending ? 'bg-[#FFF5EE] text-[#FF6500]' : 'bg-emerald-50 text-emerald-700'
                }`}>
                  {a.status}
                </span>

                {/* Primary or View button */}
                {isPending && a.id === 'a1' ? (
                  <button
                    onClick={() => handleOpenSubmit(a)}
                    className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#FF6500] hover:bg-[#E55A00] text-white transition shadow-xs"
                  >
                    Submit
                  </button>
                ) : (
                  <button
                    onClick={() => handleOpenDetail(a)}
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200/80 transition"
                  >
                    View
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submission Modal */}
      {isSubmitModalOpen && selectedAssignment && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-base font-bold text-gray-900">Submit Assignment</h3>
                <p className="text-xs text-gray-500">{selectedAssignment.title} • {selectedAssignment.course}</p>
              </div>
              <button 
                onClick={() => setIsSubmitModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submissionSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-gray-900">Assignment Submitted Successfully!</h4>
                <p className="text-xs text-gray-500">Your file has been delivered to {selectedAssignment.course} instructor.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitAssignment} className="mt-4 space-y-4">
                <div className="p-3 bg-orange-50/60 rounded-xl border border-orange-100 text-xs text-gray-700">
                  <p className="font-bold text-[#FF6500]">Instruction:</p>
                  <p className="mt-0.5">{selectedAssignment.description}</p>
                </div>

                {/* File Dropzone */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Upload Your Submission (ZIP, PDF, Code file up to 25MB)
                  </label>
                  <div className="border-2 border-dashed border-gray-200 hover:border-[#FF6500] rounded-xl p-6 text-center cursor-pointer transition bg-gray-50/50 relative">
                    <input 
                      type="file" 
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <FileUp className="w-8 h-8 text-[#FF6500] mx-auto mb-2" />
                    <span className="text-xs font-semibold text-gray-800 block">
                      {uploadedFile ? uploadedFile.name : 'Click to select or drag and drop file here'}
                    </span>
                    <span className="text-[11px] text-gray-400 mt-1 block">
                      {uploadedFile ? `${(uploadedFile.size / 1024).toFixed(1)} KB` : 'Supported: .pdf, .zip, .c, .cpp, .java, .py'}
                    </span>
                  </div>
                </div>

                {/* Comments input */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Student Notes for Instructor (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={submissionComments}
                    onChange={(e) => setSubmissionComments(e.target.value)}
                    placeholder="Add any execution instructions, test cases, or notes..."
                    className="w-full p-3 rounded-xl border border-gray-200 text-xs text-gray-800 outline-none focus:border-[#FF6500] focus:ring-1 focus:ring-[#FF6500]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-[#FF6500] hover:bg-[#E55A00] text-white rounded-xl shadow-xs transition"
                  >
                    Confirm Submission
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Detail / View Modal */}
      {isDetailModalOpen && selectedAssignment && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">{selectedAssignment.title}</h3>
              <button 
                onClick={() => setIsDetailModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <span className="text-gray-400 block font-medium">Course:</span>
                <span className="text-sm font-bold text-gray-900">{selectedAssignment.course} ({selectedAssignment.courseCode})</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Deadline:</span>
                <span className="font-semibold text-[#FF6500]">{selectedAssignment.due}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Status:</span>
                <span className="inline-block mt-0.5 px-2.5 py-0.5 rounded-md font-bold bg-orange-50 text-[#FF6500]">
                  {selectedAssignment.status}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Description:</span>
                <p className="text-gray-700 mt-1 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                  {selectedAssignment.description}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition"
              >
                Close
              </button>
              {selectedAssignment.status === 'Pending' && (
                <button
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleOpenSubmit(selectedAssignment);
                  }}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#FF6500] hover:bg-[#E55A00] rounded-xl transition shadow-xs"
                >
                  Submit Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
