"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Batch } from "@/types";
import { useSiteSettings } from "@/context/SiteSettingsContext";

const schema = z.object({
  studentName: z.string().min(2, "Name required"),
  parentName: z.string().min(2, "Parent name required"),
  phone: z.string().min(10, "Valid phone required").max(10),
  email: z.string().email("Valid email required"),
  batchId: z.number().min(1, "Select a batch"),
  previousClass: z.string().min(1, "Required"),
  address: z.string().min(5, "Address required"),
  paymentMode: z.enum(["UPI", "Card", "Offline"]).default("Offline"),
  paymentAmount: z.string().optional()
});

type FormData = z.infer<typeof schema>;

export default function EnrollPage() {
  const [submitted, setSubmitted] = useState(false);
  const [batches, setBatches] = useState<Batch[]>([]);
  const { settings } = useSiteSettings();
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      paymentMode: "Offline"
    }
  });

  const [selectedClass, setSelectedClass] = useState<string>("");
  const [selectedCourseId, setSelectedCourseId] = useState<number | "">("");

  const uniqueClasses = Array.from(new Set(batches.map(b => b.courseClassName))).filter(Boolean);

  const contactPhone = settings.contact_phone || "9934457741";
  const notificationText = settings.site_notification || "नया बैच 2 अप्रैल 2026 से शुरू हो रहा है!";

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/batch`)
      .then((r) => r.json())
      .then((d) => setBatches(d.responseData ?? []))
      .catch(() => {});

    // Load Razorpay Script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const openRazorpay = (orderId: string, enrollmentId: number, amount: number) => {
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_SyVt6EWCj5z15E", // Reads from .env file
      amount: amount * 100, // in paise
      currency: "INR",
      name: "PCC Coaching",
      description: "Course Enrollment Fee",
      order_id: orderId,
      handler: async function (response: any) {
        // Verify payment
        const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payment/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            enrollmentId,
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature
          })
        });
        const verifyResult = await verifyRes.json();
        if (verifyResult.responseCode === 200) {
          toast.success("Payment Successful!");
          setSubmitted(true);
        } else {
          toast.error("Payment Verification Failed!");
        }
      },
      prefill: {
        name: watch("studentName"),
        email: watch("email"),
        contact: watch("phone")
      },
      theme: {
        color: "#2563eb"
      },
      config: {
        display: {
          blocks: {
            custom: {
              name: watch("paymentMode") === "UPI" ? "Pay using UPI" : "Pay using Card",
              instruments: [
                {
                  method: watch("paymentMode") === "UPI" ? "upi" : "card"
                }
              ]
            }
          },
          sequence: ["block.custom"],
          preferences: {
            show_default_blocks: false
          }
        }
      }
    };
    if (!(window as any).Razorpay) {
      toast.error("Razorpay SDK failed to load. Are you offline or using an adblocker?");
      setSubmitted(false);
      return;
    }
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  const onSubmit = async (data: FormData) => {
    try {
      // Convert paymentAmount to number for backend and map paymentMode
      const payload = {
        ...data,
        paymentMode: (data.paymentMode === "UPI" || data.paymentMode === "Card") ? "Online" : "Offline",
        paymentAmount: data.paymentAmount ? Number(data.paymentAmount) : null
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      
      if (result.responseCode === 200) {
        if ((data.paymentMode === "UPI" || data.paymentMode === "Card") && result.responseData?.feeAmount > 0) {
          // Create Order
          const orderRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payment/create-order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: result.responseData.feeAmount,
              enrollmentId: result.responseData.id
            })
          });
          const orderResult = await orderRes.json();
          if (orderResult.responseCode === 200) {
            openRazorpay(orderResult.responseData.orderId, result.responseData.id, result.responseData.feeAmount);
          } else {
            toast.error("Failed to initiate payment. Please check your Payment credentials.");
          }
        } else {
          setSubmitted(true);
          toast.success("Enrollment submitted successfully!");
        }
      } else {
        toast.error(result.responseMessage || "Submission failed.");
      }
    } catch {
      toast.error(`Failed. Please try again or call ${contactPhone}.`);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="card text-center max-w-md">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-primary mb-2">Enrollment Submitted!</h2>
          <p className="text-gray-500 mb-4">
            हम जल्द ही आपसे contact करेंगे। <br />
            किसी भी query के लिए call करें: <strong>{contactPhone}</strong>
          </p>
          <Link href="/" className="btn-primary inline-block">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-primary">Enrollment Form</h1>
          <p className="text-gray-500 mt-2">{notificationText}</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Student Name *</label>
                <input {...register("studentName")} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Student's full name" />
                {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Parent/Guardian Name *</label>
                <input {...register("parentName")} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Parent's name" />
                {errors.parentName && <p className="text-red-500 text-xs mt-1">{errors.parentName.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number *</label>
                <input {...register("phone")} type="tel" className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="10-digit mobile number" />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input {...register("email")} type="email" className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Email address" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Select Class *</label>
                <select 
                  value={selectedClass} 
                  onChange={(e) => {
                    setSelectedClass(e.target.value);
                    setSelectedCourseId("");
                    setValue("batchId", 0);
                  }} 
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                >
                  <option value="">-- Select Class --</option>
                  {uniqueClasses.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Select Course *</label>
                <select 
                  value={selectedCourseId} 
                  onChange={(e) => {
                    setSelectedCourseId(Number(e.target.value));
                    setValue("batchId", 0);
                  }} 
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                  disabled={!selectedClass}
                >
                  <option value="">-- Select Course --</option>
                  {Array.from(new Map(batches.filter(b => b.courseClassName === selectedClass).map(b => [b.courseId, { id: b.courseId, name: b.courseName, className: b.courseClassName }])).values()).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Select Batch *</label>
                <select {...register("batchId", { valueAsNumber: true })} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary bg-white" disabled={!selectedCourseId}>
                  <option value={0}>-- Select Batch --</option>
                  {batches.filter(b => b.courseId === selectedCourseId).map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.batchName} ({new Date(b.startDate).toLocaleDateString("en-IN")})
                    </option>
                  ))}
                </select>
                {errors.batchId && <p className="text-red-500 text-xs mt-1">{errors.batchId.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Previous Class *</label>
              <select {...register("previousClass")} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                <option value="">-- Select Class --</option>
                <option value="8th">Class 8th (Passed)</option>
                <option value="9th-appearing">Class 9th (Appearing)</option>
                <option value="9th">Class 9th (Passed)</option>
                <option value="10th-appearing">Class 10th (Appearing)</option>
                <option value="10th">Class 10th (Passed)</option>
                <option value="11th-appearing">Class 11th (Appearing)</option>
                <option value="11th">Class 11th (Passed)</option>
                <option value="12th-appearing">Class 12th (Appearing)</option>
                <option value="12th">Class 12th (Passed)</option>
                <option value="other">Other</option>
              </select>
              {errors.previousClass && <p className="text-red-500 text-xs mt-1">{errors.previousClass.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Address *</label>
              <textarea {...register("address")} rows={3} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="Full address" />
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Payment Mode *</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <label className={`cursor-pointer border p-3 rounded-lg flex items-center gap-2 ${watch("paymentMode") === "UPI" ? "border-primary bg-blue-50 text-primary" : "border-gray-200"}`}>
                  <input type="radio" value="UPI" {...register("paymentMode")} className="hidden" />
                  <span className="font-medium">UPI (GPay, PhonePe)</span>
                </label>
                <label className={`cursor-pointer border p-3 rounded-lg flex items-center gap-2 ${watch("paymentMode") === "Card" ? "border-primary bg-blue-50 text-primary" : "border-gray-200"}`}>
                  <input type="radio" value="Card" {...register("paymentMode")} className="hidden" />
                  <span className="font-medium">Credit / Debit Card</span>
                </label>
                <label className={`cursor-pointer border p-3 rounded-lg flex items-center gap-2 ${watch("paymentMode") === "Offline" ? "border-primary bg-blue-50 text-primary" : "border-gray-200"}`}>
                  <input type="radio" value="Offline" {...register("paymentMode")} className="hidden" />
                  <span className="font-medium">Pay at Center (Cash)</span>
                </label>
              </div>
              {errors.paymentMode && <p className="text-red-500 text-xs mt-1">{errors.paymentMode.message}</p>}
            </div>

            {(watch("paymentMode") === "UPI" || watch("paymentMode") === "Card") && (
              <div className="animate-in fade-in slide-in-from-top-2 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <label className="block text-sm font-medium mb-1">Enter Amount to Pay (₹) *</label>
                <input 
                  type="number" 
                  {...register("paymentAmount", { required: "Amount is required for online payment" })} 
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary bg-white" 
                  placeholder="e.g. 500" 
                  min="1"
                />
                <p className="text-xs text-gray-500 mt-2">
                  {watch("paymentMode") === "UPI" 
                    ? "Razorpay secure popup will open to enter your UPI ID." 
                    : "Razorpay secure popup will open to securely enter your Card details."}
                </p>
                {errors.paymentAmount && <p className="text-red-500 text-xs mt-1">{errors.paymentAmount.message}</p>}
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full text-lg py-4 disabled:opacity-60">
              {isSubmitting ? "Processing..." : (watch("paymentMode") === "UPI" || watch("paymentMode") === "Card") ? "Proceed to Secure Payment" : "Submit Enrollment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
