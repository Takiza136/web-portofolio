"use client";

const stats = [
  { label: "Projects Completed", value: "12+" },
  { label: "Technologies Used", value: "8+" },
  { label: "Months of Internship", value: "3" },
  { label: "GPA", value: "3.72" },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-32 px-6 bg-white flex justify-center">
      <div className="max-w-5xl w-full">
        <p className="text-[13px] tracking-[0.3em] uppercase text-blue-800 mb-6 reveal font-medium">
          About
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          {/* Bio text */}
          <div className="space-y-10">
            <h2
              className="text-4xl font-light leading-tight text-slate-800 reveal"
            >
              Building digital solutions that prioritize <span className="text-slate-400">clarity and impact.</span>
            </h2>
            <div className="space-y-6 reveal">
              <p className="text-base text-slate-500 leading-relaxed font-light">
                Halo, saya JOKOWI. Saya adalah mantan presiden dengan pakai topeng orang susah, lalu saya masuk gorong2 untuk
                memenangkan 2 periode
              </p>
              <p className="text-base text-slate-500 leading-relaxed font-light">
                Fokus utama saya adalah membuiat utang negara numpuk, lalu saya membuat dinasti di pemerintahan
                supaya anak saya tidak menjadi pengangguran karena keduanya tolol aslinya
              </p>
            </div>

            {/* Current focus */}
            <div className="pt-6 reveal">
              <p className="text-[10px] tracking-[0.2em] text-slate-400 uppercase mb-5 font-medium">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-2.5">
                {["System Design", "Docker", "Go Lang", "Cloud AWS", "PostgreSQL"].map(
                  (item) => (
                    <span
                      key={item}
                      className="text-[11px] px-4 py-2 rounded-lg border border-slate-100 text-slate-500 font-light"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Stats & Profile */}
          <div className="reveal space-y-10">
            {/* Profile card - Googley style */}
            <div className="bg-slate-50/50 rounded-[2rem] p-10 border border-slate-100">
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-full bg-slate-100 overflow-hidden flex items-center justify-center border border-slate-200/50 relative">
                  <img src="/profile.jpg" alt="Profile Foto" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800 tracking-tight">TAKIZA</p>
                  <p className="text-[11px] text-slate-400 font-light">IT Student · Indonesia</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light italic">
                &ldquo;Saya percaya teknologi harus membuat bla bla, HIDUP JOKOWI!!!!!.&rdquo;
              </p>
            </div>

            {/* Stat grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="border border-slate-100 rounded-2xl p-6 bg-white"
                >
                  <p
                    className="text-3xl font-light text-slate-800 mb-2"
                  >
                    {s.value}
                  </p>
                  <p className="text-[10px] tracking-widest text-slate-400 uppercase font-light">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
