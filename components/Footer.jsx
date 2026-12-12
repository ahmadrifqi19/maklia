'use client';

import Image from 'next/image';
import { ArrowUpRight, MoveUp } from 'lucide-react';

const links = [
  ['Tentang MakLia', '#about'],
  ['Pendampingan', '#services'],
  ['Agenda', '#events'],
  ['Kolaborasi', '#co-event'],
];

export default function Footer() {
  return (
    <footer className="emerald-atmosphere emerald-footer relative isolate overflow-hidden text-[#F9F6EE]">
      <div aria-hidden="true" className="noise-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-6 pt-14 sm:px-8 sm:pb-7 sm:pt-20 lg:px-12">
        <div className="grid gap-8 border-b border-[#C6A052]/30 pb-8 sm:gap-10 sm:pb-10 md:grid-cols-[1.2fr_.8fr_.8fr] md:gap-14">
          <div>
            <Image
              src="/logo.png"
              alt="Logo MakLia"
              width={854}
              height={437}
              className="h-12 w-[148px] object-contain object-left brightness-0 invert"
            />
            <p className="mt-5 max-w-sm text-xs leading-[1.9] text-[#E5E8DF]/70">
              Mentor dan konsultan keuangan syariah. Mendampingi keluarga dan
              pelaku usaha menata keuangan yang lebih terarah dan selaras
              dengan prinsip syariah.
            </p>
          </div>

          <div>
            <h2 className="section-kicker section-kicker-light">Jelajahi</h2>
            <ul className="mt-4 space-y-2.5">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-xs text-[#F9F6EE]/75 transition-colors duration-300 hover:text-[#E2C275]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="section-kicker section-kicker-light">Terhubung</h2>
            <a
              href="https://instagram.com/maklia.official/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs text-[#F9F6EE]/75 transition-colors duration-300 hover:text-[#E2C275]"
            >
              Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://tiktok.com/maklia.official/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 text-xs text-[#F9F6EE]/75 transition-colors duration-300 hover:text-[#E2C275]"
            >
              TikTok <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href="#" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#E2C275]">
              Kembali ke atas <MoveUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-5 text-center text-[0.62rem] text-[#E5E8DF]/50 sm:flex-row sm:justify-between sm:text-left">
          <p>© 2026 MakLia — Konsultan Keuangan Syariah.</p>
          <p>Syiar keuangan berkah &amp; bebas riba.</p>
        </div>
      </div>
    </footer>
  );
}
