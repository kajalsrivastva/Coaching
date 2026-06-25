"use client";
import { FeePayment, Enrollment } from "@/types";
import { X, Printer, Download } from "lucide-react";
import { useSiteSettings } from "@/context/SiteSettingsContext";

interface InvoiceModalProps {
  payments: FeePayment[];
  enrollment: Enrollment;
  onClose: () => void;
}

export default function InvoiceModal({ payments, enrollment, onClose }: InvoiceModalProps) {
  const { settings } = useSiteSettings();
  
  const totalPaid = payments.reduce((sum, p) => sum + (p.status === 'Completed' ? p.amount : 0), 0);
  const totalFee = enrollment.feeAmount || 0;
  const balanceDue = Math.max(0, totalFee - totalPaid);
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        
        {/* Modal Header - Hidden in Print */}
        <div className="sticky top-0 bg-white z-10 border-b px-6 py-4 flex items-center justify-between print:hidden">
          <h2 className="text-xl font-bold text-gray-900">Fee Statement / Master Bill</h2>
          <div className="flex gap-3">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors rounded-lg font-bold text-sm"
            >
              <Printer size={16} /> Print / Save PDF
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Invoice Content - This is what gets printed */}
        <div className="p-8 md:p-12 print:p-0 print:m-0" id="invoice-content">
          <style dangerouslySetInnerHTML={{__html: `
            @media print {
              body * { visibility: hidden; }
              #invoice-content, #invoice-content * { visibility: visible; }
              #invoice-content { position: absolute; left: 0; top: 0; width: 100%; padding: 20px !important; }
              @page { size: A4; margin: 20mm; }
            }
          `}} />

          {/* Header */}
          <div className="flex justify-between items-start border-b-2 border-gray-100 pb-8 mb-8">
            <div>
              <h1 className="text-3xl font-black text-primary tracking-tight">
                {settings?.site_title || "PCC Coaching"}
              </h1>
              <p className="text-gray-500 text-sm mt-1 max-w-xs leading-relaxed">
                {settings?.site_description || "Online Coaching for Class 11th Physics & Math"}
              </p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-gray-200 mb-2">FEE STATEMENT</div>
              <p className="text-sm text-gray-600">
                <strong>Enrollment ID:</strong> ENR-{enrollment.id.toString().padStart(6, '0')}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Date Generated:</strong> {new Date().toLocaleDateString('en-IN', {
                  day: '2-digit', month: 'short', year: 'numeric'
                })}
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="p-4 bg-gray-50 rounded-xl">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Student Details</h3>
              <p className="font-bold text-gray-900 text-lg mb-1">{enrollment.studentName}</p>
              <p className="text-sm text-gray-600"><strong>Class:</strong> {enrollment.courseClassName}</p>
              <p className="text-sm text-gray-600"><strong>Phone:</strong> {enrollment.studentPhone}</p>
              {enrollment.studentEmail && <p className="text-sm text-gray-600"><strong>Email:</strong> {enrollment.studentEmail}</p>}
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Course Details</h3>
              <p className="font-bold text-gray-900 text-lg mb-1">{enrollment.courseTitle}</p>
              <p className="text-sm text-gray-600"><strong>Batch:</strong> {enrollment.batchName || 'N/A'}</p>
              <p className="text-sm text-gray-600"><strong>Enrollment ID:</strong> ENR-{enrollment.id}</p>
              <p className="text-sm text-gray-600"><strong>Status:</strong> {enrollment.status}</p>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
              <p className="text-xs font-bold text-primary uppercase mb-1">Total Course Fee</p>
              <p className="text-2xl font-black text-gray-900">₹ {totalFee.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <p className="text-xs font-bold text-green-700 uppercase mb-1">Total Paid</p>
              <p className="text-2xl font-black text-green-700">₹ {totalPaid.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-xl border border-red-100">
              <p className="text-xs font-bold text-red-700 uppercase mb-1">Balance Due</p>
              <p className="text-2xl font-black text-red-700">₹ {balanceDue.toLocaleString('en-IN')}</p>
            </div>
          </div>

          {/* Payment Table */}
          <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Payment History</h3>
          <table className="w-full text-left mb-8 border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-900">
                <th className="py-3 font-bold text-gray-900 text-sm uppercase tracking-wider">Date</th>
                <th className="py-3 font-bold text-gray-900 text-sm uppercase tracking-wider">Ref / Month</th>
                <th className="py-3 font-bold text-gray-900 text-sm uppercase tracking-wider">Payment Mode</th>
                <th className="py-3 font-bold text-gray-900 text-sm uppercase tracking-wider text-right">Amount Paid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {payments.filter(p => p.status === 'Completed').length > 0 ? payments.filter(p => p.status === 'Completed').map(p => (
                <tr key={p.id}>
                  <td className="py-4 text-gray-800">
                    {new Date(p.paymentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="py-4 text-gray-800">
                    {p.transactionId ? <span className="font-mono text-xs bg-gray-100 px-1 rounded">{p.transactionId}</span> : '-'}
                    {p.feeMonth && <div className="text-xs text-gray-500 mt-1">{p.feeMonth}</div>}
                  </td>
                  <td className="py-4 text-gray-800">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      p.paymentMode === 'Online' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {p.paymentMode}
                    </span>
                  </td>
                  <td className="py-4 text-gray-900 font-bold text-right text-lg">₹ {p.amount.toLocaleString('en-IN')}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-gray-500 italic">No completed payments found.</td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-900">
                <td colSpan={3} className="py-4 text-right font-bold text-gray-900">Total Paid:</td>
                <td className="py-4 text-right font-black text-2xl text-green-600">₹ {totalPaid.toLocaleString('en-IN')}</td>
              </tr>
            </tfoot>
          </table>

          {/* Footer Info */}
          <div className="mt-12 pt-8 border-t border-gray-100 text-sm text-gray-500 flex justify-between items-end">
            <div>
              <p className="font-bold text-gray-900 mb-1">Terms & Conditions:</p>
              <p>1. This is a computer generated receipt and does not require a physical signature.</p>
              <p>2. Fees once paid are non-refundable.</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary text-lg mb-1">{settings?.site_title || "PCC"}</p>
              <p>Authorized Signatory</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
