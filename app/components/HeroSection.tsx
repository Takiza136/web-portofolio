"use client";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white px-8 pt-20 pb-10">
      <div className="max-w-4x w-full flex flex-col items-center text-center">
        {/* Profile Circle */}
        <div className="mb-10 reveal">
          <div className="w-28 h-28 rounded-full overflow-hidden border border-slate-100 bg-slate-50 flex items-center justify-center relative">
            <img src="/profile.jpg" alt="Profile Foto" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Branding & Headline */}
        <div className="space-y-6 mb-16">
          <div className="space-y-2">
            <p className="text-[11px] font-light text-slate-400 tracking-[0.4em] uppercase reveal">TAKIZA</p>
            <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-light text-slate-800 tracking-tight leading-[1.1] reveal">
              IT Student & <span className="text-blue-800 font-medium">Software Developer</span>
            </h1>
          </div>
          <p className="text-[15px] font-light text-blue-900/80 max-w-md mx-auto leading-relaxed reveal">
            Building thoughtful digital experiences, one line of code at a time.
          </p>
        </div>

        {/* Refined Small Marquee */}
        <div className="w-full overflow-hidden opacity-20 pointer-events-none mt-10 reveal">
          <div className="marquee-track py-3">
            {[...Array(8)].map((_, i) => (
              <span key={i} className="flex items-center gap-10 text-[9px] tracking-[0.4em] uppercase text-slate-500 font-light whitespace-nowrap">
                <span>BASED IN RIAU</span>
                <span className="text-slate-300">/</span>
                <span>INNOVATING WITH CODE</span>
                <span className="text-slate-300">/</span>
                <span>ALWAYS LEARNING</span>
                <span className="text-slate-300">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
