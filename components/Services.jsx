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
    subtitle: 'Resolusi finansial yang tenang dan terarah untuk ketenangan rumah tangga.',
    description:
      'Pendampingan privat 1-on-1 untuk memetakan arus kas, kewajiban utang, dan strategi penyelesaian tanpa menghakimi agar keluarga kembali merasakan ketenangan.',
    details: [
      'Analisis arus kas dan pemetaan utang secara menyeluruh.',
      'Penyusunan langkah pelepasan dan restrukturisasi utang yang realistis.',
      'Penataan keuangan keluarga dan aset selaras prinsip syariah.',
      'Sesi privat bersama MakLia melalui Zoom atau tatap muka.',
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
    subtitle: 'Menata arus kas dan akad usaha agar bertumbuh sehat serta berbarakah.',
    description:
      'Pendampingan bagi pemilik bisnis dan pelaku UMKM untuk membaca kesehatan finansial usaha, membenahi akad muamalah, dan menyusun langkah pertumbuhan.',
    details: [
      'Pemetaan kondisi keuangan dan pemisahan arus kas usaha.',
      'Edukasi fikih muamalah dan praktik operasional usaha bebas riba.',
      'Bedah studi kasus bisnis secara aplikatif dan realistis.',
      'Rencana tindak lanjut yang terukur sesuai skala usaha.',
    ],
    action: 'Tanyakan pendampingan UMKM',
    message:
      'Bismillah, hallo Admin MakLia. Saya ingin bertanya mengenai pendampingan keuangan UMKM syariah.',
  },
  {
    id: 'education',
    number: '03',
    icon: CalendarCheck,
    title: 'Seminar, training & co-event',
    subtitle: 'Menghadirkan literasi muamalah dan Jalur Langit ke ruang publik.',
    description:
      'Training, seminar, webinar, dan kajian tematik untuk komunitas, masjid, instansi, perusahaan, maupun himpunan pelaku usaha.',
    details: [
      'Materi edukasi keuangan syariah dan fikih muamalah yang membumi.',
      'Pembahasan studi kasus nyata keluarga dan pelaku UMKM.',
      'Tersedia format tatap muka (offline) maupun webinar interaktif.',
      'Kurikulum dan topik disesuaikan dengan kebutuhan audiens penyelenggara.',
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
    <section
      id="services"
      className="pine-atmosphere pine-services relative isolate overflow-hidden py-16 text-[#F7F5EE] sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="noise-overlay" />
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C4A259]/45 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-[#C4A259]/25 pb-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end lg:gap-16">
          <div>
            <p className="section-kicker section-kicker-light">03 — Layanan Pendampingan</p>
            <h2 className="editorial-heading mt-4 max-w-[12ch] text-4xl text-[#F7F5EE] sm:text-5xl lg:text-6xl">
              Langkah tenang menuju keuangan{' '}
              <em className="font-normal italic text-[#D9BC7A]">berkah.</em>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-[1.75] text-[#F7F5EE]/80 sm:text-[0.9375rem]">
            Setiap keluarga dan usaha memiliki situasi yang unik. Pilih ruang
            pendampingan yang paling relevan—ditemani secara praktis, penuh empati,
            tanpa menghakimi, dan berorientasi pada keberkahan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {services.map(({ icon: Icon, ...service }) => (
            <article
              key={service.id}
              className="group flex min-h-full flex-col rounded-2xl border border-[#C4A259]/25 bg-white/[0.04] p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#C4A259]/55 hover:bg-white/[0.07] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C4A259]/35 bg-[#C4A259]/10 text-[#D9BC7A]">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="text-[0.65rem] font-semibold tracking-[0.18em] text-[#D9BC7A]/75">
                  {service.number} / LAYANAN
                </span>
              </div>

              <div className="mt-7">
                <h3 className="font-editorial text-[1.7rem] font-medium leading-tight text-[#F7F5EE] sm:text-[1.9rem]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#F7F5EE]/75">
                  {service.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  service.id === 'consult' && onOpenConsult
                    ? onOpenConsult()
                    : setSelectedService(service)
                }
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-7 text-xs font-semibold tracking-wide text-[#D9BC7A] transition-colors hover:text-[#F7F5EE]"
              >
                <span>Pelajari pendampingan</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A259]/45 to-transparent"
      />

      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#082620]/80 p-4 backdrop-blur-sm"
          onClick={(event) => event.target === event.currentTarget && setSelectedService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#C4A259]/35 bg-[#FAF9F5] p-6 text-[#112621] shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[#C4A259]/35 text-[#4A5E58] transition-colors hover:bg-[#E8F0EC] hover:text-[#112621]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <p className="section-kicker">Pendampingan MakLia</p>
            <h3 id="service-modal-title" className="editorial-heading mt-3 pr-8 text-3xl text-[#112621] sm:text-4xl">
              {selectedService.title}
            </h3>
            <p className="mt-4 text-sm leading-[1.75] text-[#4A5E58]">
              {selectedService.description}
            </p>
            <ul className="mt-6 space-y-3 border-y border-[#C4A259]/25 py-5">
              {selectedService.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-[#112621]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#8F6F2E]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(selectedService.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button mt-6 min-h-[48px] w-full sm:w-auto"
            >
              <span>{selectedService.action}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
