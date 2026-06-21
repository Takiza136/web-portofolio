"use client";

const experiences = [
  {
    id: 1,
    company: "PT Telkom Indonesia",
    role: "Government Support Internship",
    period: "Agustus 2024 - Sekarang",
    location: "Pekanbaru, Indonesia",
    description: "Mendukung operasional teknis dan administrasi digital untuk layanan sektor pemerintah, memastikan integrasi infrastruktur berjalan efisien.",
    type: "Internship",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-24 px-8 bg-white flex justify-center border-t border-slate-50">
      <div className="max-w-5xl w-full">
        <p className="text-[13px] tracking-[0.3em] uppercase text-blue-800 mb-12 reveal font-medium">
          Experience
        </p>

        <div className="space-y-0">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="group py-12 flex flex-col md:flex-row gap-8 md:gap-16 border-b border-slate-50 last:border-0 reveal"
            >
              <div className="md:w-1/3">
                <p className="text-xs text-slate-400 mb-2 font-light">
                  {exp.period}
                </p>
                <h3 className="text-lg font-medium text-slate-800">
                  {exp.company}
                </h3>
                <p className="text-sm text-slate-400 font-light mt-1">
                  {exp.type} — {exp.location}
                </p>
              </div>
              
              <div className="md:w-2/3">
                <h4 className="text-base font-light text-slate-700 mb-4 tracking-tight">
                  {exp.role}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed font-light max-w-xl">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

