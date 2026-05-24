"use client";

import { useState } from "react";

const incidentTypes = [
  "Phishing or scam",
  "Account hacked",
  "Online harassment / cyberstalking",
  "Identity theft",
  "Financial fraud (UPI, card, bank)",
  "Ransomware or malware",
  "Other",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function ReportForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Submission failed. Please try again.");
      }
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Submission failed.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-md bg-teal-50 p-6 ring-1 ring-teal-200">
        <h2 className="text-lg font-semibold text-teal-900">Report received</h2>
        <p className="mt-2 text-sm text-teal-800">
          Thank you for trusting us. A team member will review your report and respond
          to the email you provided. If your situation is urgent, please also contact
          your local police and your bank.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-semibold text-teal-700 underline"
        >
          Submit another report
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Your name" name="name" required />
      <Field label="Email" name="email" type="email" required />
      <Field label="Phone (optional)" name="phone" type="tel" />

      <div>
        <label htmlFor="incidentType" className="mb-1 block text-sm font-medium text-slate-800">
          Type of incident <span className="text-rose-600">*</span>
        </label>
        <select
          id="incidentType"
          name="incidentType"
          required
          defaultValue=""
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
        >
          <option value="" disabled>Select one&hellip;</option>
          {incidentTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <Field label="When did it happen?" name="incidentDate" type="date" required />

      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium text-slate-800">
          What happened? <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={6}
          placeholder="Describe what happened, in your own words. Include amounts, account names, suspicious links, and anything else useful."
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
        />
      </div>

      <Field
        label="Evidence link (optional)"
        name="evidence"
        type="url"
        placeholder="Google Drive / Dropbox link to screenshots, emails, etc."
      />

      <div className="flex items-start gap-2">
        <input id="consent" name="consent" type="checkbox" required className="mt-1" />
        <label htmlFor="consent" className="text-sm text-slate-700">
          I understand Cyberhelp.services is not law enforcement and consent to my
          information being used to follow up on this report.
        </label>
      </div>

      {status === "error" && (
        <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-800 ring-1 ring-rose-200">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-md bg-teal-600 px-4 py-3 font-semibold text-white hover:bg-teal-700 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Submitting..." : "Submit report"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-800">
        {label} {required && <span className="text-rose-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
      />
    </div>
  );
}
