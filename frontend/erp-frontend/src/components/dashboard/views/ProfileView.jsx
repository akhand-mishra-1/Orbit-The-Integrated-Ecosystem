import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  Calendar, 
  Award, 
  BookOpen, 
  ShieldCheck, 
  Download, 
  QrCode,
  CheckCircle2,
  Building2,
  Sparkles
} from 'lucide-react';
import { studentProfile, coursesList } from '../data/studentData';
import orbitLogo from '../../../assets/orbit_logo.png';

export default function ProfileView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Student Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Academic credentials, registered details and digital campus identity card.
          </p>
        </div>

        <button 
          onClick={() => alert("Downloading verified student ID Card (PDF)...")}
          className="flex items-center gap-2 px-4 py-2 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Download Digital ID Card</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Digital Identity Card (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-white via-orange-50/20 to-orange-100/30 rounded-3xl p-6 border border-orange-200/80 shadow-md relative overflow-hidden">
            {/* Top Orbit Brand */}
            <div className="flex items-center justify-between border-b border-orange-200/60 pb-4">
              <div className="flex items-center gap-2.5">
                <img src={orbitLogo} alt="Orbit" className="h-7 w-auto object-contain" />
                <div>
                  <h3 className="text-base font-black text-[#111827] leading-none">Orbit Institute</h3>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Student ID Card</span>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                ACTIVE
              </span>
            </div>

            {/* Avatar & Core ID */}
            <div className="mt-5 flex flex-col items-center text-center">
              <div className="relative">
                <img
                  src={studentProfile.avatar}
                  alt={studentProfile.name}
                  className="w-24 h-24 rounded-2xl object-cover ring-4 ring-[#FF6500]/20 shadow-sm"
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#FF6500] text-white text-xs flex items-center justify-center font-bold">
                  ✓
                </span>
              </div>

              <h2 className="text-xl font-black text-[#111827] mt-3">
                {studentProfile.name}
              </h2>
              <p className="text-xs font-semibold text-[#FF6500] mt-0.5">
                {studentProfile.program}
              </p>
              <p className="text-xs text-gray-500 font-medium">
                {studentProfile.department}
              </p>
            </div>

            {/* ID Specifications Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-orange-100">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Roll Number</span>
                <p className="font-extrabold text-[#111827]">{studentProfile.rollNo}</p>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Registration</span>
                <p className="font-extrabold text-[#111827]">{studentProfile.regNo}</p>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Current Sem</span>
                <p className="font-extrabold text-[#111827]">{studentProfile.currentSemester}</p>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Batch</span>
                <p className="font-extrabold text-[#111827]">{studentProfile.batch}</p>
              </div>
            </div>

            {/* Barcode & Security Chip */}
            <div className="mt-5 pt-3 border-t border-orange-100 flex items-center justify-between">
              <div className="text-[10px] text-gray-400 font-mono">
                ORBIT-RFID: 9948-2201-9941
              </div>
              <QrCode className="w-8 h-8 text-gray-800" />
            </div>
          </div>
        </div>

        {/* Right Column: Academic Details & Advisors (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Academic Highlights */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
            <h3 className="text-base font-bold text-[#111827] pb-3 border-b border-gray-100">
              Academic Standing
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              <div className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-100">
                <span className="text-xs text-gray-500 font-medium">Cumulative GPA</span>
                <div className="text-2xl font-black text-[#FF6500] mt-1">{studentProfile.cgpa}</div>
                <span className="text-[10px] text-gray-400 font-semibold">Scale of 10.0</span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-xs text-gray-500 font-medium">Credits Earned</span>
                <div className="text-2xl font-black text-gray-900 mt-1">{studentProfile.creditsEarned}</div>
                <span className="text-[10px] text-gray-400 font-semibold">Required: {studentProfile.totalCredits}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-xs text-gray-500 font-medium">Current Status</span>
                <div className="text-sm font-black text-emerald-600 mt-2">Regular / Pass</div>
                <span className="text-[10px] text-gray-400 font-semibold">0 Backlogs</span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-xs text-gray-500 font-medium">Class Rank</span>
                <div className="text-sm font-black text-[#FF6500] mt-2">{studentProfile.rank}</div>
                <span className="text-[10px] text-gray-400 font-semibold">CSE Department</span>
              </div>
            </div>
          </div>

          {/* Card 2: Contact & Personal Records */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
            <h3 className="text-base font-bold text-[#111827] pb-3 border-b border-gray-100">
              Registered Information
            </h3>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/50">
                <Mail className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-gray-400 font-medium block">Institutional Email</span>
                  <span className="font-bold text-gray-800">{studentProfile.email}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/50">
                <Phone className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-gray-400 font-medium block">Primary Phone</span>
                  <span className="font-bold text-gray-800">{studentProfile.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/50">
                <GraduationCap className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-gray-400 font-medium block">Faculty Academic Advisor</span>
                  <span className="font-bold text-gray-800">{studentProfile.advisor || "Dr. K. S. Ramanujan"}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/50">
                <Building2 className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-gray-400 font-medium block">Campus Hostel</span>
                  <span className="font-bold text-gray-800">Aryabhata Hall, Room 302</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
