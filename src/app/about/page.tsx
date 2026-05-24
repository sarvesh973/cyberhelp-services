import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Cyberhelp.services helps victims of online crime understand what happened and what to do next.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">About Cyberhelp.services</h1>
      <p className="mt-4 text-lg text-slate-700">
        Cybercrime is overwhelming. People often don&apos;t know where to start, what to
        keep, or which authority can actually help. Cyberhelp.services exists to lower
        that barrier &mdash; one report at a time.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">What we do</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
        <li>Listen to what happened, without judgment.</li>
        <li>Help you preserve evidence (screenshots, emails, transaction IDs).</li>
        <li>Point you to the correct reporting channel &mdash; police cyber cell, bank fraud team, platform support.</li>
        <li>Suggest immediate protective steps: passwords, 2FA, freezing cards, securing accounts.</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">What we are not</h2>
      <p className="mt-3 text-slate-700">
        We are <strong>not</strong> a law-enforcement agency. We cannot arrest anyone,
        freeze accounts, or recover stolen funds directly. For urgent matters &mdash; ongoing
        threats, large financial loss, or harm to a minor &mdash; contact your local police
        and your bank first. Then come to us for follow-up support.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">Your privacy</h2>
      <p className="mt-3 text-slate-700">
        When you submit a report or contact form, your information is delivered
        confidentially to our intake inbox. We do not sell, share, or publish your
        details. We retain submissions only as long as needed to help you.
      </p>

      <div className="mt-12 rounded-lg border border-slate-200 bg-white p-6">
        <p className="text-slate-800">Ready to get started?</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/report"
            className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Report a Complaint
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-slate-400"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
