"use client";
import { useState, useEffect } from "react";
import api, { endpoints } from "@/lib/api";
import { Enrollment } from "@/types";
import toast from "react-hot-toast";
import { DollarSign, Clock, CheckCircle, Calendar, CreditCard, ExternalLink, RefreshCw, FileText } from "lucide-react";
import Link from "next/link";
import InvoiceModal from "@/components/InvoiceModal";

interface FeePayment {
  id: number;
  amount: number;
  paymentDate: string;
  paymentMode: string;
  status: string;
  transactionId: string;
  feeMonth: string;
  remarks: string;
}

export default function StudentPaymentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [paymentsMap, setPaymentsMap] = useState<Record<number, FeePayment[]>>({});
  const [payingMonth, setPayingMonth] = useState<Record<number, string>>({});
  const [processing, setProcessing] = useState<Record<number, boolean>>({});
  const [showMasterBill, setShowMasterBill] = useState<Enrollment | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get(endpoints.enrollment.myEnrollments);
      const enrs: Enrollment[] = res.data.responseData || [];
      setEnrollments(enrs);

      // Fetch payments for each enrollment
      const pMap: Record<number, FeePayment[]> = {};
      for (const e of enrs) {
        const pRes = await api.get(endpoints.feePayments.byEnrollment(e.id));
        pMap[e.id] = pRes.data.responseData || [];
      }
      setPaymentsMap(pMap);

    } catch {
      toast.error("Failed to load fee details");
    } finally {
      setLoading(false);
    }
  };

  const handleOnlinePayment = async (enrollment: Enrollment, amount: number, month?: string) => {
    setProcessing({ ...processing, [enrollment.id]: true });
    try {
      // 1. Initiate Payment Request on backend
      const res = await api.post(endpoints.feePayments.initiateOnline, {
        enrollmentId: enrollment.id,
        amount: amount,
        paymentMode: "Online",
        feeMonth: month || ""
      });

      const payment = res.data.responseData;

      // 2. Open Razorpay (Mocked here since it's a template)
      // In a real app, you would initialize window.Razorpay here
      
      // Simulating a successful online payment
      setTimeout(async () => {
        try {
          await api.post(endpoints.feePayments.updateStatus(payment.id), {
            status: "Completed",
            transactionId: "TXN_" + Math.random().toString(36).substring(2, 9).toUpperCase()
          });
          toast.success("Payment completed successfully!");
          fetchData(); // Refresh UI
        } catch {
          toast.error("Failed to confirm payment status");
        } finally {
          setProcessing({ ...processing, [enrollment.id]: false });
        }
      }, 2000);

    } catch {
      toast.error("Payment initialization failed");
      setProcessing({ ...processing, [enrollment.id]: false });
    }
  };

  if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      
      <div className="bg-gradient-to-r from-primary to-primary-dark p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <DollarSign size={160} />
        </div>
        <div className="relative z-10">
          <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
            Fees & Payments
          </h1>
          <p className="text-primary-100 max-w-xl">
            Manage your course fees, view payment history, and pay upcoming installments.
          </p>
        </div>
      </div>

      {enrollments.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-[2rem] shadow-sm border border-gray-100">
          <DollarSign className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">No active enrollments</h3>
          <p className="text-gray-500 mb-6">You need to enroll in a course to view fee details.</p>
          <Link href="/courses" className="btn-primary inline-flex items-center gap-2">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {enrollments.map((enrollment) => {
            const payments = paymentsMap[enrollment.id] || [];
            const isMonthly = true; // Based on Course FeeType, if we had it in Enrollment. We assume Monthly UI for now or Check ValidUpto
            const hasPaidAny = payments.some(p => p.status === 'Completed');
            
            // Check overdue
            let isOverdue = false;
            let validUptoDate = null;
            if (enrollment.validUpto) {
              validUptoDate = new Date(enrollment.validUpto);
              isOverdue = validUptoDate < new Date();
            }

            return (
              <div key={enrollment.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 transition-all hover:shadow-md">
                <div className="border-b border-gray-100 p-6 sm:p-8 bg-gray-50/50 flex flex-col sm:flex-row justify-between gap-6 sm:items-center">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-primary/10 text-primary text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest">
                        {enrollment.batchName}
                      </span>
                      <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest ${enrollment.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {enrollment.status}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{enrollment.courseName}</h2>
                    <p className="text-sm text-gray-500 mt-1">Course Fee: ₹{enrollment.feeAmount || 0}</p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 min-w-[200px]">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Status</p>
                    
                    {!validUptoDate ? (
                      <div className="flex items-center gap-2 text-green-600 font-bold">
                        <CheckCircle size={18} /> Lifetime Access
                      </div>
                    ) : isOverdue ? (
                      <div className="flex items-center gap-2 text-red-600 font-bold">
                        <Clock size={18} /> Overdue (Expired {validUptoDate.toLocaleDateString()})
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-green-600 font-bold">
                        <CheckCircle size={18} /> Active (Valid till {validUptoDate.toLocaleDateString()})
                      </div>
                    )}

                    {(isOverdue || !hasPaidAny) && enrollment.status === 'Approved' && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <input 
                            type="text" 
                            placeholder="Month (e.g. May)" 
                            value={payingMonth[enrollment.id] || ""}
                            onChange={e => setPayingMonth({...payingMonth, [enrollment.id]: e.target.value})}
                            className="w-full text-xs border-gray-200 rounded-lg px-3 py-2"
                          />
                          <button 
                            disabled={processing[enrollment.id]}
                            onClick={() => handleOnlinePayment(enrollment, enrollment.feeAmount || 0, payingMonth[enrollment.id])}
                            className="bg-primary hover:bg-primary-dark text-white p-2 rounded-lg transition-colors whitespace-nowrap"
                            title="Pay Now"
                          >
                            {processing[enrollment.id] ? <RefreshCw size={16} className="animate-spin" /> : <CreditCard size={16} />}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {payments.length > 0 && (
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest">Payment History</h3>
                      <button 
                        onClick={() => setShowMasterBill(enrollment)} 
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 font-bold rounded-lg hover:bg-blue-100 transition-colors text-xs uppercase tracking-wider"
                      >
                        <FileText size={14} /> Fee Statement
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                            <th className="pb-3 font-semibold">Date</th>
                            <th className="pb-3 font-semibold">Amount</th>
                            <th className="pb-3 font-semibold">Month/Type</th>
                            <th className="pb-3 font-semibold">Method</th>
                            <th className="pb-3 font-semibold">Status</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-gray-50">
                          {payments.map(p => (
                            <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-4 text-gray-600 flex items-center gap-2">
                                <Calendar size={14} className="text-gray-400" />
                                {new Date(p.paymentDate).toLocaleDateString()}
                              </td>
                              <td className="py-4 font-bold text-gray-900">₹{p.amount}</td>
                              <td className="py-4 text-gray-600">
                                {p.feeMonth ? <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">{p.feeMonth}</span> : '-'}
                              </td>
                              <td className="py-4 text-gray-600">
                                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase">
                                  {p.paymentMode}
                                  {p.transactionId && <span className="text-gray-400 font-mono font-normal">#{p.transactionId}</span>}
                                </span>
                              </td>
                              <td className="py-4">
                                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${
                                  p.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                                  p.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                }`}>
                                  {p.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      
      {showMasterBill && (
        <InvoiceModal 
          payments={paymentsMap[showMasterBill.id] || []} 
          enrollment={showMasterBill} 
          onClose={() => setShowMasterBill(null)} 
        />
      )}
    </div>
  );
}
