import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Download, 
  AlertCircle, 
  QrCode, 
  ShieldCheck, 
  X,
  Receipt,
  Wallet
} from 'lucide-react';
import { feeDetails } from '../data/studentData';

export default function FeeManagementView() {
  const [fees, setFees] = useState(feeDetails);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payMethod, setPayMethod] = useState('upi'); // 'upi', 'card', 'netbanking'
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [receiptToast, setReceiptToast] = useState(null);

  const handlePayNow = () => {
    setIsPayModalOpen(true);
    setPaymentSuccess(false);
  };

  const handleConfirmPayment = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      // Update fee state dynamically
      setFees(prev => ({
        ...prev,
        paidAmount: prev.totalFee,
        pendingAmount: 0,
        history: prev.history.map(item => 
          item.status === 'Pending' 
            ? { ...item, status: 'Paid', date: 'Oct 15, 2025', receiptNo: 'REC-2025-0994', mode: 'UPI (FastPay)' }
            : item
        )
      }));
      setIsPayModalOpen(false);
      setReceiptToast("Payment of ₹2,400 completed successfully! Receipt generated.");
      setTimeout(() => setReceiptToast(null), 4000);
    }, 1200);
  };

  const handleDownloadReceipt = (receiptNo) => {
    setReceiptToast(`Downloading receipt ${receiptNo || 'REC-2025-0789'}...`);
    setTimeout(() => setReceiptToast(null), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
            Fee Management
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            View your fee status and payment history.
          </p>
        </div>
      </div>

      {/* Receipt Toast Alert */}
      {receiptToast && (
        <div className="p-3.5 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-xl border border-emerald-200 flex items-center justify-between shadow-2xs">
          <span>{receiptToast}</span>
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        </div>
      )}

      {/* Top Fee Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Card 1: Total Fee */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Total Fee ({fees.semesterLabel})</span>
            <Wallet className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-3xl font-black text-[#111827] mt-3">
            ₹{fees.totalFee.toLocaleString()}
          </div>
          <p className="text-xs text-gray-400 mt-1.5 font-medium">
            Paid to date: ₹{fees.paidAmount.toLocaleString()}
          </p>
        </div>

        {/* Card 2: Pending Amount with Pay Now */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Pending Amount</span>
            <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
              Due Oct 30
            </span>
          </div>
          <div className="flex items-baseline justify-between mt-3">
            <div className="text-3xl font-black text-rose-500">
              ₹{fees.pendingAmount.toLocaleString()}
            </div>
            {fees.pendingAmount > 0 ? (
              <button
                onClick={handlePayNow}
                className="px-5 py-2.5 bg-[#FF6500] hover:bg-[#E55A00] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs hover:shadow-md transition active:scale-98"
              >
                Pay Now
              </button>
            ) : (
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>All Cleared</span>
              </span>
            )}
          </div>
          <p className="text-xs text-gray-400 mt-1.5 font-medium">
            Semester 7 tuition balance
          </p>
        </div>

        {/* Card 3: Payment Security Assurance */}
        <div className="bg-gradient-to-br from-orange-50/50 to-orange-100/30 p-6 rounded-2xl border border-orange-100/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FF6500]" />
            <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider">Secured Portal</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mt-2">
            Instant GST-compliant receipts generated with digital verification for tax benefits and educational loan reimbursements.
          </p>
          <div className="mt-2 text-[11px] text-gray-400 font-medium">
            Supports UPI, Cards & Net Banking
          </div>
        </div>

      </div>

      {/* Payment History List (Screen 7 from design image) */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
        <div className="flex items-center justify-between pb-4 border-b border-gray-50">
          <div>
            <h2 className="text-base font-bold text-[#111827]">Payment History</h2>
            <p className="text-xs text-gray-400 font-medium mt-0.5">Transactions recorded for current academic year</p>
          </div>
        </div>

        <div className="divide-y divide-gray-50 mt-2">
          {fees.history.map((item) => {
            const isPaid = item.status === 'Paid';
            return (
              <div 
                key={item.id} 
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/50 px-2 rounded-xl transition"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    isPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-[#FF6500]'
                  }`}>
                    {isPaid ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#111827]">{item.title}</h3>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">
                      {item.date} {item.mode ? `• ${item.mode}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  <span className="text-sm sm:text-base font-extrabold text-[#111827]">
                    {item.amount}
                  </span>

                  {/* Status Pill matching image */}
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    isPaid 
                      ? 'bg-emerald-50 text-emerald-700' 
                      : 'bg-[#FFF5EE] text-[#FF6500]'
                  }`}>
                    {isPaid ? '+ Paid' : 'Pending'}
                  </span>

                  {isPaid ? (
                    <button
                      onClick={() => handleDownloadReceipt(item.receiptNo)}
                      className="p-2 text-gray-400 hover:text-[#FF6500] hover:bg-orange-50 rounded-lg transition"
                      title="Download Fee Receipt"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handlePayNow}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#FF6500] hover:bg-[#E55A00] rounded-xl transition shadow-2xs"
                    >
                      Pay
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Pay Now Modal */}
      {isPayModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-base font-bold text-gray-900">Fee Payment Gateway</h3>
                <p className="text-xs text-gray-500">Orbit University Institutional Accounts</p>
              </div>
              <button 
                onClick={() => setIsPayModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {paymentSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-gray-900">Payment Processed!</h4>
                <p className="text-xs text-gray-500">Your fee clearance status has been updated immediately.</p>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-500 font-medium">Payable Amount:</span>
                    <div className="text-xl font-black text-[#111827]">₹2,400</div>
                  </div>
                  <span className="text-xs font-bold text-[#FF6500] bg-white px-2.5 py-1 rounded-lg border border-orange-200">
                    7th Semester Balance
                  </span>
                </div>

                {/* Payment Method selector */}
                <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-xl">
                  {['upi', 'card', 'netbanking'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setPayMethod(m)}
                      className={`flex-1 py-1.5 text-xs font-bold capitalize rounded-lg transition ${
                        payMethod === m ? 'bg-white text-[#FF6500] shadow-xs' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {m === 'netbanking' ? 'Net Banking' : m.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Method Content */}
                {payMethod === 'upi' && (
                  <div className="text-center py-3 space-y-2">
                    <div className="w-36 h-36 mx-auto bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center p-3">
                      <QrCode className="w-28 h-28 text-gray-800" />
                    </div>
                    <p className="text-xs font-semibold text-gray-700">Scan QR via GPay, PhonePe, Paytm</p>
                    <p className="text-[11px] text-gray-400 font-mono">UPI ID: orbitfees@axisbank</p>
                  </div>
                )}

                {payMethod === 'card' && (
                  <div className="space-y-3 py-2 text-xs">
                    <div>
                      <label className="block text-gray-600 font-bold mb-1">Card Number</label>
                      <input 
                        type="text" 
                        placeholder="4532 •••• •••• 8892" 
                        className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-gray-600 font-bold mb-1">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="w-full p-2.5 rounded-xl border border-gray-200 text-xs" />
                      </div>
                      <div>
                        <label className="block text-gray-600 font-bold mb-1">CVV</label>
                        <input type="password" placeholder="•••" maxLength={3} className="w-full p-2.5 rounded-xl border border-gray-200 text-xs" />
                      </div>
                    </div>
                  </div>
                )}

                {payMethod === 'netbanking' && (
                  <div className="space-y-2 py-2 text-xs">
                    <label className="block text-gray-600 font-bold mb-1">Select Bank</label>
                    <select className="w-full p-2.5 rounded-xl border border-gray-200 text-xs text-gray-700">
                      <option>HDFC Bank</option>
                      <option>State Bank of India (SBI)</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                    </select>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setIsPayModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmPayment}
                    className="px-5 py-2.5 text-xs font-bold bg-[#FF6500] hover:bg-[#E55A00] text-white rounded-xl shadow-xs transition"
                  >
                    Authorize Payment (₹2,400)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
