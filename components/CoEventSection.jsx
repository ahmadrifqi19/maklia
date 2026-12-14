import { ArrowUpRight, BriefcaseBusiness, Building2, MicVocal, Users } from 'lucide-react';

const partners = [
  { label: 'DKM Masjid', icon: Building2 },
  { label: 'Komunitas Bisnis & UMKM', icon: Users },
  { label: 'Perusahaan & Instansi', icon: BriefcaseBusiness },
  { label: 'Event Organizer', icon: MicVocal },
];

export default function CoEventSection({ onOpenCoEvent }) {
  const message =
    'Bismillah, hallo Admin MakLia. Kami dari [Nama Instansi/Komunitas] bermaksud untuk mengajukan undangan pembicara / kerja sama Co-Seminar bersama MakLia. Boleh dibantu informasi prosedurnya?';
  const waCoEventUrl = `https://wa.me/6282154430644?text=${encodeURIComponent(message)}`;

  return (
    <section
      id="co-event"
      className="pine-atmosphere pine-footer relative isolate overflow-hidden py-16 text-[#F7F5EE] sm:py-24 lg:py-24"
    >
      <div aria-hidden="true" className="noise-overlay" />
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C4A259]/45 to-transparent"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-12">
        <div>
          <p className="section-kicker section-kicker-light">05 — Kemitraan &amp; Co-Event</p>
          <h2 className="editorial-heading mt-4 max-w-[14ch] text-4xl text-[#F7F5EE] sm:mt-5 sm:text-5xl lg:text-6xl">
            Hadirkan ruang belajar yang{' '}
            <em className="font-normal italic text-[#D9BC7A]">menenangkan.</em>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-[#F7F5EE]/80 sm:mt-5 sm:text-[0.9375rem]">
            Terbuka untuk undangan seminar, pelatihan praktisi, webinar, maupun kajian
            muamalah bersama masjid, komunitas, korporasi, dan pelaku UMKM.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {partners.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-[#C4A259]/25 bg-white/[0.04] px-3.5 py-2 text-xs text-[#F7F5EE]/85"
              >
                <Icon className="h-3.5 w-3.5 text-[#D9BC7A]" strokeWidth={1.5} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-stretch gap-3 sm:items-start lg:items-end">
          <button
            type="button"
            onClick={onOpenCoEvent}
            className="primary-button min-h-[48px] w-full sm:w-auto"
          >
            <span>Ajukan Kolaborasi</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <a
            href={waCoEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button min-h-[48px] w-full sm:w-auto"
          >
            <span>Hubungi Admin via WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 text-[#D9BC7A]" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <p className="text-xs text-[#F7F5EE]/60">
            Admin akan membantu menyelaraskan topik dan jadwal kegiatan.
          </p>
        </div>
      </div>
    </section>
  );
}
