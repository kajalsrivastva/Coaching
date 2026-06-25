"use client";
import { useState, useEffect } from "react";
import api, { endpoints } from "@/lib/api";
import toast from "react-hot-toast";
import { X, Plus, DollarSign, Calendar, FileText, CheckCircle, Clock } from "lucide-react";
import { Enrollment } from "@/types";
import InvoiceModal from "./InvoiceModal";

interface FeePayment {
  id: number;
  enrollmentId: number;
  amount: number;
  paymentDate: string;
  paymentMode: string;
  status: string;
  transactionId: string;
  feeMonth: string;
  remarks: string;
}

export function PaymentManagerModal({ enrollment, onClose, onUpdate }: { enrollment: Enrollment; onClose: () => void; onUpdate: () => void }) {
  const [payments, setPayments] = useState<FeePayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showMasterBill, setShowMasterBill] = useState(false);

  const [form, setForm] = useState({
    amount: enrollment.feeAmount || 0,
    paymentMode: "Cash",
    feeMonth: "",
    transactionId: "",
    remarks: ""
  });

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await api.get(endpoints.feePayments.byEnrollment(enrollment.id));
      setPayments(res.data.responseData || []);
    } catch {
      toast.error("Failed to fetch payment history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [enrollment.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(endpoints.feePayments.recordOffline, {
        enrollmentId: enrollment.id,
        ...form
      });
      toast.success("Payment recorded successfully");
      setShowAdd(false);
      fetchPayments();
      onUpdate();
    } catch {
      toast.error("Failed to record payment");
    } finally {
      setSubmitting(false);
    }
  };

  const getValidBadge = () => {
    if (!enrollment.validUpto) return <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-bold">LIFETIME</span>;
    const validUptoDate = new Date(enrollment.validUpto);
    const isOverdue = validUptoDate < new Date();
    
    return isOverdue 
      ? <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold">OVERDUE ({validUptoDate.toLocaleDateString()})</span>
      : <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">VALID TILL {validUptoDate.toLocaleDateString()}</span>;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-gray-50 to-white">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <DollarSign className="text-primary" />
              Manage Payments
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {enrollment.studentName} • {enrollment.courseName}
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowMasterBill(true)} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 font-bold rounded-lg hover:bg-blue-100 transition-colors text-sm">
              <FileText size={16} /> Fee Card / Bill
            </button>
            <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary font-bold rounded-lg hover:bg-primary/20 transition-colors text-sm">
              <Plus size={16} /> Record Payment
            </button>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto flex-1">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-bold text-gray-800">Payment History</h3>
              {getValidBadge()}
            </div>
            {!showAdd && (
              <button onClick={() => setShowAdd(true)} className="btn-primary py-2 px-4 text-sm flex items-center gap-2">
                <Plus size={16} /> Record Payment
              </button>
            )}
          </div>

          {showAdd && (
            <div className="bg-primary/5 rounded-2xl p-6 mb-8 border border-primary/10">
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <DollarSign size={16} className="text-primary" />
                Record Offline Payment
              </h4>
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Amount (₹)</label>
                  <input type="number" required value={form.amount} onChange={e => setForm({...form, amount: +e.target.value})} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Payment Mode</label>
                  <select value={form.paymentMode} onChange={e => setForm({...form, paymentMode: e.target.value})} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary text-sm transition-all bg-white">
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cheque">Cheque</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Fee Month (Optional)</label>
                  <input type="text" placeholder="e.g. April 2024" value={form.feeMonth} onChange={e => setForm({...form, feeMonth: e.target.value})} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Transaction ID / Ref (Optional)</label>
                  <input type="text" placeholder="e.g. UPI Ref No" value={form.transactionId} onChange={e => setForm({...form, transactionId: e.target.value})} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary text-sm transition-all" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Remarks</label>
                  <input type="text" placeholder="Any admin notes..." value={form.remarks} onChange={e => setForm({...form, remarks: e.target.value})} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary text-sm transition-all" />
                </div>
                <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                  <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 text-gray-500 font-semibold hover:bg-gray-100 rounded-xl transition-colors">Cancel</button>
                  <button type="submit" disabled={submitting} className="btn-primary py-2 px-6 shadow-md shadow-primary/20">{submitting ? 'Saving...' : 'Save Payment'}</button>
                </div>
              </form>
            </div>
          )}

          {loading ? (
            <div className="py-12 flex justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>
          ) : payments.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <FileText className="mx-auto h-12 w-12 text-gray-300 mb-3" />
              <h3 className="text-sm font-medium text-gray-900">No payments found</h3>
              <p className="text-sm text-gray-500 mt-1">This student hasn't made any payments yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {payments.map(p => (
                <div key={p.id} className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${p.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>
                      {p.status === 'Completed' ? <CheckCircle size={20} /> : <Clock size={20} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                        ₹{p.amount}
                        {p.feeMonth && <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-md uppercase tracking-wider">{p.feeMonth}</span>}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1 font-medium">
                        <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(p.paymentDate).toLocaleDateString()}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="flex items-center gap-1 uppercase">{p.paymentMode}</span>
                        {p.transactionId && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                            <span className="font-mono bg-gray-100 px-1 rounded">Ref: {p.transactionId}</span>
                          </>
                        )}
                      </div>
                      {p.remarks && <p className="text-xs text-gray-400 mt-2 bg-gray-50 inline-block px-2 py-1 rounded">Note: {p.remarks}</p>}
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${p.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {p.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {showMasterBill && (
        <InvoiceModal 
          payments={payments} 
          enrollment={enrollment} 
          onClose={() => setShowMasterBill(false)} 
        />
      )}
    </div>
  );
}
