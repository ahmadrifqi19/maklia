import { ArrowUpRight, Landmark, Sparkles, Users } from 'lucide-react';

const partners = [
  { label: 'DKM Masjid', icon: Landmark },
  { label: 'Komunitas bisnis & UMKM', icon: Users },
  { label: 'Perusahaan', icon: Landmark },
  { label: 'Event organizer', icon: Sparkles },
];

export default function CoEventSection({ onOpenCoEvent }) {
  const message =
    'Bismillah, hallo Admin MakLia. Kami dari [Nama Instansi/Komunitas] bermaksud untuk mengajukan undangan pembicara / kerja sama Co-Seminar bersama MakLia. Boleh dibantu informasi prosedurnya?';
  const waCoEventUrl = `https://wa.me/6282154430644?text=${encodeURIComponent(message)}`;

  return (
    <section
      id="co-event"
      className="emerald-atmosphere emerald-footer relative isolate overflow-hidden py-16 text-[#F9F6EE] sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="noise-overlay" />
      <div aria-hidden="true" className="absolute -right-28 top-1/2 hidden h-[125%] w-[35%] -translate-y-1/2 rounded-t-full border border-[#C6A052]/25 lg:block" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-7 px-5 sm:gap-10 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-12">
        <div>
          <p className="section-kicker section-kicker-light">05 — Kemitraan eksklusif</p>
          <h2 className="editorial-heading mt-4 max-w-[13ch] text-4xl text-[#F9F6EE] sm:mt-5 sm:text-5xl lg:text-6xl">
            Mari hadirkan percakapan yang bermakna.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-[#E5E8DF]/80 sm:mt-5 sm:leading-[1.85]">
            Terbuka untuk kolaborasi seminar, workshop, maupun kajian bersama
            komunitas, masjid, instansi, dan pelaku usaha.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-2.5">
            {partners.map(({ label, icon: Icon }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-[#E2C275]/20 bg-white/[0.04] px-3 py-2 text-[0.65rem] text-[#E5E8DF]/85">
                <Icon className="h-3.5 w-3.5 text-[#E2C275]" strokeWidth={1.5} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-start gap-3 lg:items-end">
          <button type="button" onClick={onOpenCoEvent} className="primary-button w-full sm:w-auto">
            Ajukan kolaborasi
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href={waCoEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button w-full sm:w-auto"
          >
            Hubungi admin via WhatsApp
            <ArrowUpRight className="h-4 w-4 text-[#E2C275]" aria-hidden="true" />
          </a>
          <p className="text-xs text-[#E5E8DF]/55">Admin akan membantu menjelaskan alur kerja sama.</p>
        </div>
      </div>
    </section>
  );
}
