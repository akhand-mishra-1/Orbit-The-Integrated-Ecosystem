import React from 'react';
import { User, Mail, Phone, MapPin, Award, BookOpen, Clock, Calendar, CheckCircle } from 'lucide-react';
import { teacherProfile } from '../data/teacherData';

export default function TeacherProfileView() {
  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {teacherProfile.avatar ? (
            <img
              src={teacherProfile.avatar}
              alt={teacherProfile.name}
              className="w-24 h-24 rounded-3xl object-cover ring-4 ring-[#FF6500]/20 shadow-md"
            />
          ) : (
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#FF6500] to-orange-400 text-white font-black text-2xl flex items-center justify-center ring-4 ring-[#FF6500]/20 shadow-md">
              PS
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-black text-gray-900">{teacherProfile.name}</h1>
              <span className="text-xs font-bold bg-orange-50 text-[#FF6500] px-3 py-1 rounded-full border border-orange-200/60">
                {teacherProfile.title}
              </span>
            </div>
            <p className="text-sm font-semibold text-gray-600 mt-1">{teacherProfile.department}</p>
            <p className="text-xs text-gray-400 font-medium mt-0.5">Faculty ID: {teacherProfile.facultyId}</p>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-gray-600 font-medium">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-gray-400" />
                {teacherProfile.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-gray-400" />
                {teacherProfile.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                {teacherProfile.office}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Credentials & Specializations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
          <h2 className="text-base font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#FF6500]" />
            <span>Academic Qualifications</span>
          </h2>
          <p className="text-xs text-gray-600 font-medium mt-4 leading-relaxed">
            {teacherProfile.qualifications}
          </p>

          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-3">
            Key Research Areas
          </h3>
          <div className="flex flex-wrap gap-2">
            {teacherProfile.specializations.map((spec, i) => (
              <span key={i} className="text-xs font-semibold bg-gray-100 text-gray-700 px-3 py-1.5 rounded-xl">
                {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
          <h2 className="text-base font-bold text-gray-900 pb-3 border-b border-gray-100 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#FF6500]" />
            <span>Office Hours & Mentoring Schedule</span>
          </h2>
          <p className="text-xs text-gray-600 font-medium mt-4">
            Available for student doubts, thesis advising, and academic queries:
          </p>
          <div className="mt-3 p-3.5 rounded-xl bg-orange-50/70 border border-orange-200/60 text-xs font-bold text-gray-900">
            {teacherProfile.officeHours}
          </div>
          <p className="text-[11px] text-gray-400 mt-2 font-medium">
            Location: {teacherProfile.office}
          </p>
        </div>
      </div>
    </div>
  );
}
