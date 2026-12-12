import { Quote, Sparkles } from 'lucide-react';

const impact = [
  { value: '15', suffix: 'tahun', label: 'pengalaman perbankan' },
  { value: '100+', suffix: '', label: 'sesi seminar' },
  { value: '150+', suffix: '', label: 'klien terdampingi' },
];

export default function Impact() {
  return (
    <section className="surface-light py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:gap-10 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:items-center lg:gap-20 lg:px-12">
        <div>
          <p className="section-kicker">Kata &amp; dampak</p>
          <h2 className="editorial-heading mt-3 max-w-[10ch] text-4xl text-[#10231C] sm:mt-4 sm:text-5xl lg:text-6xl">
            Berkah dalam setiap langkah.
          </h2>
        </div>

        <div>
          <div className="grid grid-cols-3 border-y border-[#C6A052]/35 py-5 sm:py-8">
            {impact.map(({ value, suffix, label }) => (
              <div key={label} className="border-r border-[#C6A052]/30 px-2 last:border-r-0 first:pl-0 sm:px-6">
                <p className="font-editorial text-2xl leading-none text-[#0D4735] sm:text-4xl lg:text-5xl">
                  {value}<span className="ml-1 text-xs sm:text-lg">{suffix}</span>
                </p>
                <p className="mt-2 text-[0.56rem] leading-[1.5] text-[#4A5D55] sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
          <figure className="relative mt-5 overflow-hidden rounded-2xl border border-[#C6A052]/30 bg-white/80 p-5 shadow-[0_18px_48px_rgba(16,35,28,0.07)] sm:mt-7 sm:p-8">
            <Sparkles className="absolute right-5 top-5 h-5 w-5 text-[#C6A052]/70 sm:right-6 sm:top-6" strokeWidth={1.5} aria-hidden="true" />
            <Quote className="h-6 w-6 text-[#B28B45]" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-3 max-w-2xl font-editorial text-xl leading-[1.4] text-[#17392B] sm:mt-4 sm:text-2xl lg:text-3xl">
              “Misi saya adalah membantu Anda menata masa depan finansial yang
              aman, legal, syar&apos;i, dan berkeberkahan.”
            </blockquote>
            <figcaption className="mt-5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#8C6B31]">
              Refleksi MakLia
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
