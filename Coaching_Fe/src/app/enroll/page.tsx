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
});

type FormData = z.infer<typeof schema>;

export default function EnrollPage() {
  const [submitted, setSubmitted] = useState(false);
  const [batches, setBatches] = useState<Batch[]>([]);
  const { settings } = useSiteSettings();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const contactPhone = settings.contact_phone || "9934457741";
  const notificationText = settings.site_notification || "नया बैच 2 अप्रैल 2026 से शुरू हो रहा है!";

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/batch`)
      .then((r) => r.json())
      .then((d) => setBatches(d.responseData ?? []))
      .catch(() => {});
  }, []);

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.responseCode === 200) {
        setSubmitted(true);
        toast.success("Enrollment submitted successfully!");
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
                <label className="block text-sm font-medium mb-1">Select Batch *</label>
                <select {...register("batchId", { valueAsNumber: true })} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                  <option value={0}>-- Select Batch --</option>
                  {batches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.courseName} - {b.batchName} ({new Date(b.startDate).toLocaleDateString("en-IN")})
                    </option>
                  ))}
                </select>
                {errors.batchId && <p className="text-red-500 text-xs mt-1">{errors.batchId.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Previous Class *</label>
                <select {...register("previousClass")} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                  <option value="">-- Select --</option>
                  <option value="10th">Class 10th (Passed)</option>
                  <option value="10th-appearing">Class 10th (Appearing)</option>
                </select>
                {errors.previousClass && <p className="text-red-500 text-xs mt-1">{errors.previousClass.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Address *</label>
              <textarea {...register("address")} rows={3} className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="Full address" />
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full text-lg py-4 disabled:opacity-60">
              {isSubmitting ? "Submitting..." : "Submit Enrollment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
