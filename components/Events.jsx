import Image from 'next/image';
import { ArrowUpRight, CalendarCheck, Clock3, MapPin } from 'lucide-react';

const waNumber = '6282154430644';

const eventsData = [
  {
    id: 1,
    title: 'Zoom Kickback Bareng Circle Miracle',
    date: 'Senin – Sabtu',
    time: '06:30 – 07:30 WIB',
    type: 'Online via Zoom',
    category: 'Edukasi Publik',
    poster: '/posters/event-1.jpg',
    message:
      "Bismillah, hallo Admin MakLia. Saya ingin mendaftar untuk event: 'Zoom Kickback Bareng Circle Miracle'. Mohon info petunjuk pendaftaran & akses Zoom.",
  },
  {
    id: 2,
    title: 'Pentingnya Menjauhi Riba',
    date: "Jum'at, 18 Desember 2026",
    time: '13:00 – 14:30 WIB',
    type: 'Masjid Al-Munawwar, Bandung - Jawa Barat',
    category: 'Majelis Taklim Al-Munawwar',
    poster: '/posters/event-2.jpeg',
    wa: '6285842274166',
    message:
      "Assalamualaikum Pak Firman, saya ingin mendaftar untuk Kajian MakLia: 'Pentingnya Menjauhi Riba' pada Jum'at, 18 Desember 2026 di Masjid Al-Munawwar, Bandung.",
  },
];

export default function Events() {
  return (
    <section id="events" className="surface-light py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 border-b border-[#C6A052]/35 pb-8 md:grid-cols-[1fr_.7fr] md:items-end">
          <div>
            <p className="section-kicker">04 — Agenda muamalah</p>
            <h2 className="editorial-heading mt-3 text-4xl text-[#10231C] sm:mt-4 sm:text-5xl lg:text-6xl">
              Belajar bersama MakLia.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.85] text-[#4A5D55] md:justify-self-end">
            Temukan ruang belajar dan kajian yang sesuai, lalu hubungi admin
            untuk detail agenda dan pendaftaran.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-2">
          {eventsData.map((event) => (
            <article
              key={event.id}
              className="grid grid-cols-1 gap-4 rounded-2xl border border-[#C6A052]/30 bg-white/80 p-4 shadow-[0_16px_48px_rgba(16,35,28,0.06)] sm:grid-cols-[180px_1fr] sm:gap-6 sm:p-6"
            >
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-xl bg-[#0D4735] sm:mx-0 sm:max-w-none">
                <Image
                  src={event.poster}
                  alt={`Poster ${event.title}`}
                  width={1024}
                  height={1280}
                  sizes="(min-width: 1024px) 220px, (min-width: 640px) 180px, 40vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col items-start">
                <p className="inline-flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.15em] text-[#8C6B31]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A052]/30 bg-[#0D4735]/10 text-[#0D4735]">
                    <CalendarCheck className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  {event.category}
                </p>
                <h3 className="mt-3 font-editorial text-2xl leading-tight text-[#10231C] sm:mt-4 sm:text-3xl">
                  {event.title}
                </h3>
                <div className="mt-4 space-y-2.5 text-xs text-[#4A5D55] sm:mt-5 sm:space-y-3">
                  <p className="flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-[#A77F37]" strokeWidth={1.5} aria-hidden="true" />
                    {event.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-[#A77F37]" strokeWidth={1.5} aria-hidden="true" />
                    {event.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#A77F37]" strokeWidth={1.5} aria-hidden="true" />
                    {event.type}
                  </p>
                </div>
                <a
                  href={`https://wa.me/${event.wa || waNumber}?text=${encodeURIComponent(event.message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-button mt-5 min-h-12 w-full rounded-xl px-4 py-3 sm:mt-6 sm:w-auto"
                >
                  Tanya pendaftaran
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}