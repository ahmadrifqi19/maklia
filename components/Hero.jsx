import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '@/components/SocialIcons';

const credentials = [
  {
    eyebrow: '15+ Tahun',
    label: 'Banking Practitioner',
  },
  {
    eyebrow: 'Jalur Langit',
    label: 'Oriented to Allah',
  },
  {
    eyebrow: 'Solusi Damai',
    label: 'Calm & Barakah Financial Solutions',
  },
];

export default function Hero({ onOpenCoEvent }) {
  return (
    <section className="pine-atmosphere relative isolate overflow-hidden text-[#F7F5EE]">
      <div aria-hidden="true" className="noise-overlay" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 pb-14 pt-9 sm:px-8 sm:pb-20 sm:pt-14 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-x-16 lg:gap-y-8 lg:px-12 lg:py-20">
        {/* Editorial Copy Block */}
        <div className="relative z-10 max-w-2xl lg:col-start-1 lg:row-start-1 lg:self-end">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C4A259]/45 bg-[#C4A259]/10 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#D9BC7A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D8B4A6]" aria-hidden="true" />
              Oriented to Allah · Banking Practitioner
            </span>
            <a
              href="https://www.instagram.com/maklia.official/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5EE]/15 bg-white/[0.04] px-3 py-1.5 text-[0.68rem] font-medium text-[#F7F5EE]/85 transition-colors hover:border-[#C4A259]/50 hover:text-[#D9BC7A]"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#D8B4A6]" />
              @maklia.official
            </a>
          </div>

          <h1 className="editorial-heading mt-6 text-[clamp(2.25rem,7.2vw,4.35rem)] text-[#F7F5EE]">
            Menjemput resolusi finansial yang{' '}
            <em className="font-normal italic text-[#D9BC7A]">tenang</em> dan{' '}
            <em className="font-normal italic text-[#D8B4A6]">berbarakah.</em>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-[1.75] text-[#F7F5EE]/82 sm:mt-6 sm:text-base sm:leading-[1.8]">
            Berbekal 15+ tahun sebagai praktisi perbankan, MakLia kini mendampingi
            keluarga dan pelaku UMKM melalui pendekatan{' '}
            <span className="font-medium text-[#F7F5EE]">Jalur Langit</span>—membantu
            ikhtiar bebas riba tanpa menghakimi untuk memulihkan ketenangan batin
            dan keberkahan hidup.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a href="#services" className="primary-button min-h-[48px] w-full sm:w-auto">
              <span>Kenali Pendampingan</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenCoEvent}
              className="secondary-button min-h-[48px] w-full sm:w-auto"
            >
              <span>Undang untuk Kolaborasi</span>
              <ArrowUpRight className="h-4 w-4 text-[#D9BC7A]" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Soft-Arch Portrait Frame (Strictly zero overlapping badges) */}
        <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[400px] lg:justify-self-end">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(196,162,89,0.22)_0%,rgba(42,99,86,0.34)_48%,transparent_76%)] blur-2xl"
          />
          <div className="portrait-arch relative mx-auto aspect-[2/3] max-h-[560px] overflow-hidden rounded-t-[140px] rounded-b-2xl border border-[#C4A259]/45 shadow-2xl shadow-[#082620]/50">
            <Image
              src="/makliaa.png"
              alt="MakLia, praktisi perbankan dan mentor keuangan syariah @maklia.official"
              width={4000}
              height={6000}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 360px, 86vw"
              className="relative z-10 h-full w-full object-contain object-bottom"
            />
          </div>
        </div>

        {/* Symmetrical Structured Editorial Credential Bar:
            Beneath portrait on mobile, aligned in left editorial grid on desktop */}
        <dl className="grid grid-cols-3 divide-x divide-[#C4A259]/25 border-y border-[#C4A259]/25 py-4 lg:col-start-1 lg:row-start-2 lg:self-start lg:max-w-xl">
          {credentials.map((item) => (
            <div key={item.label} className="px-2.5 text-center first:pl-0 last:pr-0 sm:px-4 lg:text-left">
              <dt className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[#D9BC7A] sm:text-[0.65rem]">
                {item.eyebrow}
              </dt>
              <dd className="mt-1 text-[0.7rem] font-medium leading-snug text-[#F7F5EE]/85 sm:text-xs">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A259]/50 to-transparent"
      />
    </section>
  );
}
