import Link from "next/link";

const incidentTypes = [
  { title: "Phishing & Scams", body: "Suspicious emails, fake websites, romance scams, investment fraud." },
  { title: "Account Hacking", body: "Compromised email, social media, or banking accounts." },
  { title: "Online Harassment", body: "Cyberstalking, doxxing, threats, or abusive messages." },
  { title: "Identity Theft", body: "Someone is using your name, photos, or personal data." },
  { title: "Financial Fraud", body: "Unauthorized transactions, UPI fraud, card skimming." },
  { title: "Ransomware & Malware", body: "Files encrypted or device behaving strangely after a download." },
];

const steps = [
  { n: "1", title: "Tell us what happened", body: "Fill in the Report a Complaint form with as much detail as you can." },
  { n: "2", title: "We review your report", body: "A team member reads every submission and responds with next steps." },
  { n: "3", title: "Get clear guidance", body: "We point you to the right authorities, recovery steps, and protections." },
];

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              Confidential support
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Help for victims of online crime.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              Been scammed, hacked, or harassed online? You are not alone, and you have
              options. Tell us what happened and we&apos;ll guide you through what to do next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/report"
                className="rounded-md bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
              >
                Report a Complaint
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400"
              >
                Contact Us
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Your information stays confidential. We are not a law-enforcement agency.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-slate-900">We can help with</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {incidentTypes.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold text-slate-900">How it works</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-700">
                  {s.n}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-lg bg-slate-900 p-8 text-center md:text-left md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white">Ready to report an incident?</h3>
              <p className="mt-1 text-sm text-slate-300">
                It takes about 5 minutes. Share as much detail as you&apos;re comfortable with.
              </p>
            </div>
            <Link
              href="/report"
              className="mt-4 inline-block rounded-md bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-400 md:mt-0"
            >
              Start your report
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
