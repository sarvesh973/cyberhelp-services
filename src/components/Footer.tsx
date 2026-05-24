import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-semibold text-slate-900">Cyberhelp.services</h3>
            <p className="mt-2 text-sm text-slate-600">
              Confidential support for victims of cybercrime. We help you understand
              what happened and what to do next.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Quick links</h4>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              <li><Link href="/report" className="hover:text-teal-700">Report a Complaint</Link></li>
              <li><Link href="/contact" className="hover:text-teal-700">Contact Us</Link></li>
              <li><Link href="/about" className="hover:text-teal-700">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">In an emergency</h4>
            <p className="mt-2 text-sm text-slate-600">
              If you are in immediate danger or have lost significant money, contact
              your local police and your bank first. This site is not a substitute
              for law enforcement.
            </p>
          </div>
        </div>
        <p className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Cyberhelp.services. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
