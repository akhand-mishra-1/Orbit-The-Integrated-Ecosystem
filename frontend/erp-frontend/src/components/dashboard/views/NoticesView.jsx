import React, { useState } from 'react';
import { 
  Bell, 
  Megaphone, 
  Info, 
  Calendar, 
  Download, 
  FileText, 
  X, 
  ExternalLink,
  Tag
} from 'lucide-react';
import { noticesList } from '../data/studentData';

export default function NoticesView() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState(null);

  const categories = ['All', 'Academic', 'Examination', 'General', 'Placement'];

  const filteredNotices = noticesList.filter(n => {
    if (activeCategory === 'All') return true;
    return n.category === activeCategory;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Notices & Announcements
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Stay updated with the latest information.
          </p>
        </div>
      </div>

      {/* Filter Tabs matching Screen 8 */}
      <div className="flex items-center gap-2 border-b border-gray-100 pb-3 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-[#FFF5EE] text-[#FF6500] shadow-xs'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notices List */}
      <div className="space-y-3">
        {filteredNotices.map((n) => (
          <div
            key={n.id}
            onClick={() => setSelectedNotice(n)}
            className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs hover:shadow-xs hover:border-orange-200/80 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF6500] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                {n.category === 'Examination' && <Megaphone className="w-5 h-5" />}
                {n.category === 'Academic' && <FileText className="w-5 h-5" />}
                {n.category === 'General' && <Info className="w-5 h-5" />}
                {n.category === 'Placement' && <Bell className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#111827] group-hover:text-[#FF6500] transition">
                  {n.title}
                </h3>
                <p className="text-xs text-gray-400 font-medium mt-1">
                  {n.office} • {n.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-center">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-gray-50 text-gray-600 border border-gray-200/60">
                {n.category}
              </span>
              <span className="text-xs font-bold text-[#FF6500] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                <span>Read</span>
                <span>→</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Notice Reader Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-orange-50 text-[#FF6500]">
                  {selectedNotice.category}
                </span>
                <span className="text-xs text-gray-400">{selectedNotice.date}</span>
              </div>
              <button 
                onClick={() => setSelectedNotice(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <h2 className="text-lg font-bold text-[#111827]">{selectedNotice.title}</h2>
              <p className="text-xs text-gray-500 font-medium">Issued by: <strong>{selectedNotice.office}</strong></p>

              <div className="p-4 rounded-xl bg-gray-50 text-xs sm:text-sm text-gray-700 leading-relaxed border border-gray-100">
                {selectedNotice.content}
              </div>

              <div className="p-3 bg-orange-50/60 rounded-xl border border-orange-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#FF6500]" />
                  <span className="font-semibold text-gray-800">Official_Circular_{selectedNotice.id}.pdf</span>
                </div>
                <button 
                  onClick={() => alert(`Downloading circular ${selectedNotice.title}...`)}
                  className="text-xs font-bold text-[#FF6500] hover:underline"
                >
                  Download PDF
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedNotice(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
