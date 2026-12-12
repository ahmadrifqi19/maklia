import { Compass, HandHeart, Landmark } from 'lucide-react';

const journey = [
  {
    number: '01',
    icon: Landmark,
    title: 'Memahami sistem dari dalam',
    text: 'Lima belas tahun pengalaman di dunia perbankan membentuk pemahaman langsung tentang cara kerja keuangan konvensional.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Memilih jalan hijrah',
    text: 'Titik balik perjalanan hidup membawa komitmen untuk meninggalkan transaksi berisiko riba dan belajar lebih dalam tentang muamalah.',
  },
  {
    number: '03',
    icon: HandHeart,
    title: 'Mendampingi dengan ilmu',
    text: 'Kini pengalaman tersebut dibagikan untuk membantu keluarga dan pelaku usaha mengambil langkah yang lebih terarah.',
  },
];

export default function About() {
  return (
    <section id="about" className="surface-light relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div className="relative">
            <p className="section-kicker">01 — Profil &amp; kredibilitas</p>
            <h2 className="editorial-heading mt-4 max-w-[11ch] text-4xl text-[#10231C] sm:mt-5 sm:text-5xl lg:text-6xl">
              Pengalaman yang menemukan <em className="text-[#A77F37]">arah baru.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-[1.9] text-[#4A5D55]">
              Perjalanan MakLia memadukan pengalaman praktis di industri
              perbankan dengan misi edukasi dan pendampingan keuangan syariah.
              Bukan sekadar teori, melainkan perspektif yang lahir dari proses
              belajar dan perubahan.
            </p>
            <div className="mt-7 border-l-2 border-[#C6A052]/60 bg-white/70 py-4 pl-5 pr-4 shadow-[0_12px_42px_rgba(16,35,28,0.06)] sm:mt-10 sm:py-5 sm:pl-8 sm:pr-5">
              <p className="font-editorial text-xl italic leading-relaxed text-[#17392B] sm:text-2xl">
                “Saya ingin membantu keluarga dan pelaku usaha mengambil langkah
                finansial dengan lebih tenang—berangkat dari pengalaman, berpijak
                pada ilmu, dan tetap memuliakan setiap proses.”
              </p>
              <p className="mt-5 font-editorial text-2xl italic text-[#8C6B31]">MakLia</p>
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.15em] text-[#64736B]">
                Mentor Keuangan Syariah
              </p>
            </div>
          </div>

          <ol className="grid gap-4 self-center">
            {journey.map(({ number, icon: Icon, title, text }) => (
              <li
                key={number}
                className="grid gap-3 rounded-xl border border-[#C6A052]/30 bg-white/65 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A052]/50 hover:shadow-[0_16px_40px_rgba(16,35,28,0.08)] sm:grid-cols-[3.5rem_1fr] sm:items-start sm:gap-4 sm:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A052]/35 bg-[#0D4735]/10 text-[#0D4735]">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-[0.58rem] font-bold tracking-[0.16em] text-[#A77F37]">{number}</span>
                    <h3 className="font-editorial text-2xl leading-tight text-[#10231C]">{title}</h3>
                  </div>
                  <p className="mt-2 text-[0.78rem] leading-[1.8] text-[#4A5D55]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
