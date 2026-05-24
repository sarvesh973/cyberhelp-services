import type { Metadata } from "next";
import ReportForm from "@/components/ReportForm";

export const metadata: Metadata = {
  title: "Report a Complaint",
  description:
    "Tell us about a cybercrime incident. Your information is delivered confidentially to our intake team.",
};

export default function ReportPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Report a Complaint
      </h1>
      <p className="mt-3 text-slate-700">
        Share what happened. The more detail you can give, the better we can help.
        All fields except those marked optional are required.
      </p>
      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <ReportForm />
      </div>
    </div>
  );
}
