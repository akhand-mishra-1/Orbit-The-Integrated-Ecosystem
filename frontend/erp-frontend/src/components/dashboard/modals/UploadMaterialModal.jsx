import React, { useState } from 'react';
import { X, UploadCloud, File, Check } from 'lucide-react';
import { teacherCourses } from '../data/teacherData';

export default function UploadMaterialModal({ isOpen, onClose, onUploaded }) {
  const [course, setCourse] = useState('CSE302');
  const [title, setTitle] = useState('');
  const [materialType, setMaterialType] = useState('Lecture Slides (PPT/PDF)');
  const [fileName, setFileName] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSimulateFile = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      if (onUploaded) onUploaded();
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Upload Course Material</h3>
            <p className="text-xs text-gray-500">Share lecture notes, slides, or lab manuals with students</p>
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
            <label className="text-xs font-semibold text-gray-700 block mb-1">Target Course</label>
            <select 
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500]"
            >
              {teacherCourses.map(c => (
                <option key={c.id} value={c.code}>{c.code} - {c.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Material Title *</label>
            <input 
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chapter 4: Relational Algebra and Query Optimization"
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#FF6500] focus:bg-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Category</label>
            <select 
              value={materialType}
              onChange={(e) => setMaterialType(e.target.value)}
              className="w-full text-xs font-medium bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 outline-none focus:border-[#FF6500]"
            >
              <option>Lecture Slides (PPT/PDF)</option>
              <option>Lecture Notes (Handwritten/Typed)</option>
              <option>Lab Manual & Experiment Guide</option>
              <option>Reference Papers & Articles</option>
              <option>Previous Year Question Bank</option>
            </select>
          </div>

          {/* Drag & Drop simulated box */}
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-[#FF6500] transition bg-gray-50/50 relative">
            <input 
              type="file" 
              onChange={handleSimulateFile}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                <UploadCloud className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-gray-800">
                {fileName ? fileName : 'Click or drag file to this area to upload'}
              </p>
              <p className="text-[10px] text-gray-400 mt-1">PDF, PPTX, DOCX, ZIP up to 25MB</p>
            </div>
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
              className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition flex items-center gap-1.5"
            >
              {isSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Uploaded!</span>
                </>
              ) : (
                <>
                  <UploadCloud className="w-4 h-4" />
                  <span>Upload Document</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
