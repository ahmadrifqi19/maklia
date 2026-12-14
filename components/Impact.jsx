import { Quote } from 'lucide-react';

const impact = [
  { value: '15+', suffix: 'tahun', label: 'pengalaman praktisi perbankan' },
  { value: '100+', suffix: '', label: 'sesi seminar & kajian muamalah' },
  { value: '150+', suffix: '', label: 'keluarga & UMKM terdampingi' },
];

export default function Impact() {
  return (
    <section aria-label="Jejak dan refleksi pendampingan" className="surface-alabaster pb-16 pt-2 sm:pb-24 sm:pt-4">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="border-t border-[#C4A259]/25 pt-12 sm:pt-16">
          <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-center lg:gap-20">
            <div>
              <p className="section-kicker">02 — Jejak &amp; Dampak</p>
              <h2 className="editorial-heading mt-4 max-w-[12ch] text-3xl text-[#112621] sm:text-4xl lg:text-5xl">
                Memulihkan tenang dan{' '}
                <em className="font-normal italic text-[#8F6F2E]">barakah.</em>
              </h2>
            </div>

            <div>
              <dl className="grid grid-cols-3 divide-x divide-[#C4A259]/25 border-y border-[#C4A259]/25 py-6 sm:py-8">
                {impact.map(({ value, suffix, label }) => (
                  <div key={label} className="px-3 first:pl-0 last:pr-0 sm:px-6">
                    <dt className="font-editorial text-2xl font-medium leading-none text-[#0F3D34] sm:text-4xl lg:text-5xl">
                      {value}
                      {suffix && (
                        <span className="ml-1 text-xs font-normal text-[#8F6F2E] sm:text-lg">
                          {suffix}
                        </span>
                      )}
                    </dt>
                    <dd className="mt-2 text-[0.68rem] leading-[1.55] text-[#4A5E58] sm:text-xs">
                      {label}
                    </dd>
                  </div>
                ))}
              </dl>

              <figure className="mt-8 flex items-start gap-4 border-l-2 border-[#D8B4A6] pl-5 sm:pl-6">
                <Quote className="mt-1 h-5 w-5 shrink-0 text-[#C4A259]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <blockquote className="font-editorial text-xl leading-[1.45] text-[#112621] sm:text-2xl">
                    “Misi kami sederhana: membantu Anda keluar dari himpitan dengan
                    cara yang legal, tenang, selaras syariah, dan mengundang keberkahan.”
                  </blockquote>
                  <figcaption className="mt-3 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#8F6F2E]">
                    Refleksi Pendampingan · MakLia
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
