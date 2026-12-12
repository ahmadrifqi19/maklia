'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarCheck, Check, Compass, Landmark, X } from 'lucide-react';

const waNumber = '6282154430644';

const services = [
  {
    id: 'consult',
    number: '01',
    icon: Landmark,
    title: 'Konsultasi keuangan keluarga',
    subtitle: 'Arah yang lebih tenang untuk keputusan finansial keluarga.',
    description:
      'Pendampingan 1-on-1 untuk memetakan arus kas, utang, dan rencana keuangan keluarga dengan pendekatan syariah.',
    details: [
      'Analisis arus kas dan pemetaan utang secara terperinci.',
      'Penyusunan langkah pelepasan utang yang realistis.',
      'Perencanaan keuangan keluarga dan penataan aset syariah.',
      'Sesi privat bersama MakLia melalui Zoom atau pertemuan.',
    ],
    action: 'Booking konsultasi privat',
    message:
      'Bismillah, hallo Admin MakLia. Saya tertarik dengan layanan Konsultasi & Perencanaan Syariah Privat. Mohon info alur booking sesinya.',
  },
  {
    id: 'umkm',
    number: '02',
    icon: Compass,
    title: 'Pendampingan UMKM syariah',
    subtitle: 'Menata keuangan usaha dengan lebih rapi dan berprinsip.',
    description:
      'Pendampingan bagi pelaku UMKM untuk memahami muamalah, membaca kondisi keuangan, dan merencanakan pertumbuhan usaha.',
    details: [
      'Pemetaan kondisi dan arus kas usaha.',
      'Edukasi fikih muamalah dan praktik keuangan usaha.',
      'Pembahasan studi kasus bisnis secara aplikatif.',
      'Rencana tindak lanjut sesuai kebutuhan usaha.',
    ],
    action: 'Tanyakan pendampingan UMKM',
    message:
      'Bismillah, hallo Admin MakLia. Saya ingin bertanya mengenai pendampingan keuangan UMKM syariah.',
  },
  {
    id: 'education',
    number: '03',
    icon: CalendarCheck,
    title: 'Seminar & co-event',
    subtitle: 'Membawa literasi keuangan syariah ke lebih banyak ruang.',
    description:
      'Seminar, webinar, dan kajian edukatif untuk masyarakat, perusahaan, masjid, komunitas, dan pelaku usaha.',
    details: [
      'Materi edukasi keuangan dan fikih muamalah yang aplikatif.',
      'Studi kasus keuangan keluarga dan UMKM.',
      'Format sesi tatap muka maupun webinar.',
      'Materi disesuaikan dengan kebutuhan penyelenggara.',
    ],
    action: 'Bicarakan kolaborasi',
    message:
      'Bismillah, hallo Admin MakLia. Kami ingin bertanya mengenai seminar atau kolaborasi event bersama MakLia.',
  },
];

export default function Services({ onOpenConsult }) {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (!selectedService) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedService(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedService]);

  return (
    <section id="services" className="emerald-atmosphere emerald-services relative isolate overflow-hidden py-16 text-[#F9F6EE] sm:py-24 lg:py-28">
      <div aria-hidden="true" className="noise-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <p className="section-kicker section-kicker-light">03 — Layanan utama</p>
            <h2 className="editorial-heading mt-5 max-w-[10ch] text-5xl text-[#F9F6EE] sm:text-6xl lg:text-7xl">
              Keuangan syariah, langkah demi langkah.
            </h2>
          </div>
          <p className="max-w-xl pb-1 text-sm leading-[1.9] text-[#E5E8DF]/75">
            Setiap kebutuhan memiliki konteksnya sendiri. Pilih bentuk
            pendampingan yang paling sesuai—dari keluarga, usaha, hingga ruang
            belajar bersama.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-3">
          {services.map(({ icon: Icon, ...service }) => (
            <article
              key={service.id}
              className="group flex min-h-full flex-col rounded-2xl border border-[#C6A052]/30 bg-white/[0.04] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E2C275]/60 hover:bg-white/[0.07] hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)] sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A052]/25 bg-[#C6A052]/15 text-[#E2C275]">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="mt-7">
                <p className="text-[0.58rem] font-bold tracking-[0.16em] text-[#E2C275]/75">{service.number} / PENDAMPINGAN</p>
                <h3 className="mt-3 font-editorial text-[1.75rem] leading-tight text-[#F9F6EE] sm:text-[2rem]">{service.title}</h3>
                <p className="mt-3 text-xs leading-[1.8] text-[#E5E8DF]/70 sm:text-sm">{service.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => service.id === 'consult' && onOpenConsult ? onOpenConsult() : setSelectedService(service)}
                className="mt-auto inline-flex items-center gap-2 pt-8 text-xs font-bold text-[#E2C275] transition-colors hover:text-[#F9F6EE]"
              >
                Pelajari pendampingan
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06281E]/80 p-4 backdrop-blur-sm"
          onClick={(event) => event.target === event.currentTarget && setSelectedService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#C6A052]/45 bg-[#FAF8F3] p-6 text-[#10231C] shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-[#C6A052]/35 text-[#4A5D55] hover:bg-[#C6A052]/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="section-kicker">Pendampingan MakLia</p>
            <h3 id="service-modal-title" className="editorial-heading mt-4 pr-8 text-4xl sm:text-5xl">
              {selectedService.title}
            </h3>
            <p className="mt-5 text-sm leading-[1.85] text-[#4A5D55]">{selectedService.description}</p>
            <ul className="mt-6 space-y-3 border-y border-[#C6A052]/30 py-5">
              {selectedService.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-[#30473D]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#9A7534]" aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(selectedService.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button mt-6 w-full sm:w-auto"
            >
              {selectedService.action}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
