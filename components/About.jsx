const journey = [
  {
    number: '01',
    tag: 'Banking Practitioner',
    title: 'Memahami sistem perbankan dari dalam',
    text: 'Lebih dari lima belas tahun berkarier sebagai praktisi perbankan membentuk pemahaman mendalam tentang struktur kredit, arus kas, dan cara kerja sistem keuangan modern.',
  },
  {
    number: '02',
    tag: 'Jalur Langit & Hijrah Muamalah',
    title: 'Berbalik arah dengan orientasi kepada Allah',
    text: 'Kesadaran spiritual menuntun MakLia menata ulang pijakan hidup—meninggalkan praktik berisiko riba dan mendalami fikih muamalah sebagai fondasi ketenangan.',
  },
  {
    number: '03',
    tag: 'Calm & Barakah Advisory',
    title: 'Mendampingi keluarga & UMKM tanpa menghakimi',
    text: 'Kini pengalaman teknis perbankan dipadukan dengan pendekatan Jalur Langit untuk membantu keluarga dan pelaku usaha merangkai resolusi finansial yang damai dan berkah.',
  },
];

export default function About() {
  return (
    <section id="about" className="surface-alabaster relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[.88fr_1.12fr] lg:items-start lg:gap-20">
          {/* Left Editorial Narrative */}
          <div>
            <p className="section-kicker">01 — Tentang &amp; Filosofi</p>
            <h2 className="editorial-heading mt-4 max-w-[13ch] text-4xl text-[#112621] sm:text-5xl lg:text-[3.35rem]">
              Ketika logika perbankan bertemu{' '}
              <em className="font-normal italic text-[#8F6F2E]">ketenangan Jalur Langit.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-[1.75] text-[#4A5E58] sm:text-[0.9375rem]">
              Perjalanan MakLia berangkat dari realitas dunia perbankan menuju ruang
              pendampingan yang lebih jernih. Bukan sekadar teori angka, melainkan ikhtiar
              menyelesaikan persoalan finansial dengan langkah yang legal, terukur, dan
              menjaga keberkahan.
            </p>

            <blockquote className="mt-8 border-l-2 border-[#C4A259] pl-5 sm:mt-10 sm:pl-6">
              <p className="font-editorial text-xl italic leading-[1.45] text-[#112621] sm:text-2xl">
                “Resolusi finansial terbaik lahir ketika ikhtiar profesional kita
                berjalan beriringan dengan ketundukan kepada Allah—tenang di hati,
                jernih di langkah, dan lapang di rezeki.”
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="h-px w-6 bg-[#D8B4A6]" aria-hidden="true" />
                <div>
                  <p className="font-editorial text-xl italic text-[#8F6F2E]">MakLia</p>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#4A5E58]">
                    @maklia.official · Banking Practitioner &amp; Trainer
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* Right Clean Numbered Editorial Rows (01, 02, 03) */}
          <ol className="divide-y divide-[#C4A259]/25 border-y border-[#C4A259]/25">
            {journey.map(({ number, tag, title, text }) => (
              <li
                key={number}
                className="grid gap-3 py-7 first:pt-6 last:pb-6 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:py-8"
              >
                <div className="flex items-baseline gap-3 sm:block">
                  <span className="font-editorial text-3xl font-medium leading-none text-[#C4A259] sm:text-4xl">
                    {number}
                  </span>
                </div>
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#8F6F2E]">
                    {tag}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-medium leading-tight text-[#112621] sm:text-[1.7rem]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.75] text-[#4A5E58]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
