import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/report", label: "Report a Complaint" },
  { href: "/contact", label: "Contact Us" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 font-bold text-white">
            C
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            Cyberhelp<span className="text-teal-600">.services</span>
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-teal-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/report"
          className="hidden rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 md:inline-block"
        >
          Report Now
        </Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-slate-100 px-6 py-2 md:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap text-sm font-medium text-slate-700"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
