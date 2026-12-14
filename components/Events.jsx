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
    width: 1024,
    height: 1280,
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
    width: 1080,
    height: 1350,
    wa: '6285842274166',
    message:
      "Assalamualaikum Pak Firman, saya ingin mendaftar untuk Kajian MakLia: 'Pentingnya Menjauhi Riba' pada Jum'at, 18 Desember 2026 di Masjid Al-Munawwar, Bandung.",
  },
];

export default function Events() {
  return (
    <section id="events" className="surface-alabaster py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 border-b border-[#C4A259]/25 pb-8 md:grid-cols-[1fr_.75fr] md:items-end">
          <div>
            <p className="section-kicker">04 — Agenda Kajian &amp; Events</p>
            <h2 className="editorial-heading mt-3 text-4xl text-[#112621] sm:mt-4 sm:text-5xl lg:text-6xl">
              Belajar bersama{' '}
              <em className="font-normal italic text-[#8F6F2E]">MakLia.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.75] text-[#4A5E58] md:justify-self-end">
            Temukan ruang belajar muamalah, kajian rutin, dan sesi diskusi terbuka,
            lalu hubungi admin untuk informasi pendaftaran.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {eventsData.map((event) => (
            <article
              key={event.id}
              className="grid grid-cols-1 gap-5 rounded-2xl border border-[#C4A259]/25 bg-white p-5 transition-colors duration-200 hover:border-[#C4A259]/50 sm:grid-cols-[184px_1fr] sm:gap-6 sm:p-6"
            >
              <div className="mx-auto aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-xl border border-[#C4A259]/25 bg-[#0F3D34] sm:mx-0 sm:max-w-none">
                <Image
                  src={event.poster}
                  alt={`Poster ${event.title}`}
                  width={event.width}
                  height={event.height}
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 184px, 220px"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col items-start">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#C4A259]/25 bg-[#E8F0EC] px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#0F3D34]">
                  <CalendarCheck className="h-3.5 w-3.5 text-[#8F6F2E]" strokeWidth={1.5} aria-hidden="true" />
                  <span>{event.category}</span>
                </p>

                <h3 className="mt-3.5 font-editorial text-2xl font-medium leading-tight text-[#112621] sm:text-[1.75rem]">
                  {event.title}
                </h3>

                <div className="mt-4 w-full space-y-2.5 border-y border-[#C4A259]/20 py-4 text-xs text-[#4A5E58] sm:text-[0.8125rem]">
                  <p className="flex items-center gap-2.5">
                    <CalendarCheck className="h-4 w-4 shrink-0 text-[#8F6F2E]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{event.date}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock3 className="h-4 w-4 shrink-0 text-[#8F6F2E]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{event.time}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6F2E]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{event.type}</span>
                  </p>
                </div>

                <a
                  href={`https://wa.me/${event.wa || waNumber}?text=${encodeURIComponent(event.message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-button mt-5 min-h-[48px] w-full sm:w-auto"
                >
                  <span>Tanya pendaftaran</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
