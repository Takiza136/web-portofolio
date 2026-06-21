"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 bg-white/50 backdrop-blur-md">
      <nav className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Sisi Kiri: Logo TAKIZA */}
        <Link href="/" className="text-sm font-medium text-slate-800 tracking-tighter">
          © TAKIZA
        </Link>

        {/* Sisi Kanan: Navigasi */}
        <div className="flex items-center gap-8">
          {["Work", "About", "Contact", "Experience"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[15px] text-slate-500 hover:text-slate-900 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

