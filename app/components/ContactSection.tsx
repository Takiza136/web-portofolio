"use client";

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-40 px-6 bg-white flex justify-center">
      <div className="max-w-5xl w-full">
        <div className="max-w-xl">
          <p className="text-[13px] tracking-[0.3em] uppercase text-blue-800 mb-6 reveal font-medium">
            Contact
          </p>
          <h2
            className="text-4xl font-light mb-8 reveal text-slate-800 leading-tight"
          >
            Hadirkan solusi digital <span className="text-slate-400">yang bermakna.</span>
          </h2>
          <p className="text-base text-slate-500 leading-relaxed mb-10 reveal font-light">
            Saya selalu terbuka untuk kolaborasi proyek, peluang magang, atau sekadar 
            diskusi menarik tentang teknologi. Jangan ragu untuk menyapa melalui email 
            atau media sosial.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 reveal">
            <a
              href="mailto:hello@takiza.dev"
              className="px-8 py-4 rounded-full bg-blue-50 text-blue-600 text-sm font-light hover:bg-blue-100 transition-all border border-blue-100/50 inline-flex items-center gap-2.5"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              hello@takiza.dev
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-slate-100 text-slate-500 text-sm font-light hover:bg-slate-50 transition-all flex items-center gap-2"
            >
              LinkedIn <span className="text-slate-300">→</span>
            </a>
          </div>

          {/* Availability badge */}
          <div className="mt-14 flex items-center gap-3 reveal">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-20" />
              <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[11px] text-slate-400 tracking-wide font-light">
              Available for internship & freelance — Pekanbaru, Indonesia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
