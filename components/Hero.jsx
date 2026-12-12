import Image from 'next/image';
import { ArrowUpRight, Landmark, ShieldCheck } from 'lucide-react';

export default function Hero({ onOpenCoEvent }) {
  return (
    <section className="emerald-atmosphere relative isolate overflow-hidden text-[#F9F6EE]">
      <div aria-hidden="true" className="noise-overlay" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-8 sm:px-8 sm:py-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-16 lg:px-12 lg:py-24">
        <div className="relative z-10 max-w-2xl">
          <p className="mx-auto inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#C6A052]/50 bg-[#C6A052]/10 px-3 py-2 text-center text-[0.58rem] font-semibold tracking-[0.08em] text-[#E2C275] sm:mx-0 sm:justify-start sm:px-4 sm:text-[0.68rem] sm:tracking-[0.11em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E2C275]" />
            EX-BANKER 15 TAHUN <span className="text-[#C6A052]">·</span> MENTOR KEUANGAN SYARIAH
          </p>

          <h1 className="editorial-heading mt-6 max-w-none text-[clamp(2rem,8vw,3rem)] leading-[1.12] text-[#F9F6EE] sm:mt-7 sm:text-5xl sm:leading-[1.08] lg:max-w-[13ch] lg:text-7xl">
            15 tahun di dunia perbankan,
            <br />
            kini mendampingi keuangan <em className="font-normal text-[#E2C275]">berkah Anda.</em>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#F9F6EE]/85 sm:mt-6 sm:text-base sm:leading-[1.85]">
            Dari memahami sistem keuangan dari dalam, kini MakLia mendampingi
            keluarga dan pelaku usaha menemukan langkah yang lebih tenang,
            terarah, dan selaras dengan prinsip syariah.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a href="#services" className="primary-button min-h-12 w-full sm:w-auto">
              Kenali pendampingan
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <button type="button" onClick={onOpenCoEvent} className="secondary-button min-h-12 w-full sm:w-auto">
              Undang untuk kolaborasi
              <ArrowUpRight className="h-4 w-4 text-[#E2C275]" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] lg:justify-self-end">
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(226,194,117,0.3),rgba(13,71,53,0.18)_48%,transparent_74%)] blur-2xl" />
          <div className="portrait-spotlight relative mx-auto aspect-[2/3] max-h-[620px] overflow-hidden rounded-t-[140px] rounded-b-2xl border border-[#E2C275]/45 shadow-2xl shadow-[#052219]/40 ring-1 ring-inset ring-[#E2C275]/20">
            <Image
              src="/makliaa.png"
              alt="MakLia, mentor dan konsultan keuangan syariah"
              width={4000}
              height={6000}
              loading="eager"
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, 88vw"
              className="relative z-10 h-full w-full object-contain object-bottom"
            />
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            <li className="flex min-h-[82px] items-center gap-2 rounded-xl border border-[#E2C275]/25 bg-white/[0.05] p-3 text-[#F9F6EE] backdrop-blur-md">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C6A052]/15 text-[#E2C275]">
                <Landmark className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="text-[0.62rem] font-semibold leading-snug sm:text-xs">15+ Tahun Pengalaman Perbankan</span>
            </li>
            <li className="flex min-h-[82px] items-center gap-2 rounded-xl border border-[#E2C275]/25 bg-white/[0.05] p-3 text-[#F9F6EE] backdrop-blur-md">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C6A052]/15 text-[#E2C275]">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="text-[0.62rem] font-semibold leading-snug sm:text-xs">Pendekatan Bebas Riba, Tanpa Menghakimi</span>
            </li>
          </ul>
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A052]/70 to-transparent" />
    </section>
  );
}
