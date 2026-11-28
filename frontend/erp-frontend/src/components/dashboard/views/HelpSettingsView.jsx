import React, { useState } from 'react';
import { HelpCircle, Settings as SettingsIcon, MessageSquare, PhoneCall, Shield, Bell, Lock, CheckCircle2 } from 'lucide-react';

export default function HelpSettingsView({ mode = 'help' }) {
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  const handleSendTicket = (e) => {
    e.preventDefault();
    setTicketSent(true);
    setTimeout(() => {
      setTicketSubject('');
      setTicketMessage('');
      setTicketSent(false);
    }, 2500);
  };

  if (mode === 'settings') {
    return (
      <div className="space-y-6 animate-in fade-in duration-200">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Account Settings
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Manage your account preferences, security and notifications.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs space-y-6 max-w-2xl">
          <div>
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#FF6500]" />
              <span>Notification Preferences</span>
            </h3>
            <div className="mt-3 space-y-3">
              {[
                { label: "Assignment Deadlines & Reminders", desc: "Receive email & push notifications 48h before due dates", checked: true },
                { label: "Attendance Alerts", desc: "Notify if attendance drops below the 80% safe zone", checked: true },
                { label: "Institutional Circulars & Notices", desc: "Instant announcements from academic and exam cell", checked: true }
              ].map((item, i) => (
                <label key={i} className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked={item.checked} className="mt-1 accent-[#FF6500] w-4 h-4 rounded" />
                  <div>
                    <span className="text-xs font-bold text-gray-800">{item.label}</span>
                    <p className="text-[11px] text-gray-400">{item.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#FF6500]" />
              <span>Security & Passwords</span>
            </h3>
            <p className="text-xs text-gray-500 mt-1">Multi-factor authentication is enforced by Orbit College SSO.</p>
            <button className="mt-3 px-4 py-2 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition">
              Reset SSO Password
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
          Help & Campus Support
        </h1>
        <p className="text-sm text-gray-500 mt-1 font-medium">
          Get assistance with ERP access, fee queries, coursework and campus facilities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {/* Contact Info */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-gray-900">Emergency Contacts & Helpdesk</h3>
          
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-gray-50 flex items-center gap-3">
              <PhoneCall className="w-4 h-4 text-[#FF6500]" />
              <div>
                <span className="text-gray-400 font-medium">Academic Helpdesk:</span>
                <p className="font-bold text-gray-800">+91 080 4422 9900 (Ext. 204)</p>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-gray-50 flex items-center gap-3">
              <MessageSquare className="w-4 h-4 text-[#FF6500]" />
              <div>
                <span className="text-gray-400 font-medium">IT & ERP Support Email:</span>
                <p className="font-bold text-gray-800">erp.support@orbit.edu</p>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-gray-50 flex items-center gap-3">
              <Shield className="w-4 h-4 text-[#FF6500]" />
              <div>
                <span className="text-gray-400 font-medium">Campus Medical Emergency:</span>
                <p className="font-bold text-rose-600">+91 080 4422 9108 (24x7 Ambulance)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Raise Ticket */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
          <h3 className="text-base font-bold text-gray-900">Raise Support Ticket</h3>
          {ticketSent ? (
            <div className="py-8 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold text-gray-900">Ticket #ORB-9821 Registered</p>
              <p className="text-xs text-gray-400">Campus support will respond within 4 business hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSendTicket} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block text-gray-600 font-bold mb-1">Issue Category / Subject</label>
                <input
                  type="text"
                  required
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder="e.g. Attendance discrepancy in CS303"
                  className="w-full p-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#FF6500]"
                />
              </div>
              <div>
                <label className="block text-gray-600 font-bold mb-1">Description</label>
                <textarea
                  rows={4}
                  required
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder="Describe your issue with course code or transaction details..."
                  className="w-full p-2.5 rounded-xl border border-gray-200 outline-none focus:border-[#FF6500]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-xs font-bold text-white bg-[#FF6500] hover:bg-[#E55A00] rounded-xl transition shadow-xs"
              >
                Submit Ticket
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
