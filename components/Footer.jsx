'use client';

import Image from 'next/image';
import { ArrowUpRight, MessageCircle, MoveUp } from 'lucide-react';
import { InstagramIcon, TikTokIcon } from '@/components/SocialIcons';

const links = [
  ['Tentang MakLia', '#about'],
  ['Pendampingan', '#services'],
  ['Agenda Kajian', '#events'],
  ['Kolaborasi', '#co-event'],
];

const waConsultUrl = `https://wa.me/6282154430644?text=${encodeURIComponent(
  'Bismillah, hallo Admin MakLia. Saya ingin berkonsultasi mengenai pendampingan keuangan syariah bersama MakLia.',
)}`;

export default function Footer() {
  return (
    <footer className="pine-atmosphere pine-footer relative isolate overflow-hidden text-[#F7F5EE]">
      <div aria-hidden="true" className="noise-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-4 sm:px-8 sm:pb-10 lg:px-12">
        <div className="border-t border-[#C4A259]/25 pt-12 sm:pt-14">
          <div className="grid gap-10 border-b border-[#C4A259]/20 pb-10 md:grid-cols-[1.25fr_.75fr_1fr] md:gap-12">
            <div>
              <Image
                src="/logo.png"
                alt="Logo MakLia Official"
                width={854}
                height={437}
                className="h-11 w-[140px] object-contain object-left brightness-0 invert"
              />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BC7A]">
                Oriented to Allah · Banking Practitioner
              </p>
              <p className="mt-3 max-w-sm text-xs leading-[1.8] text-[#F7F5EE]/75 sm:text-[0.8125rem]">
                Supporting peaceful financial resolutions. Mendampingi keluarga
                dan UMKM memulihkan ketenangan finansial serta keberkahan hidup.
              </p>
              <a
                href={waConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button mt-6 min-h-[48px] w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Konsultasi via WhatsApp</span>
              </a>
            </div>

            <div>
              <h2 className="section-kicker section-kicker-light">Jelajahi</h2>
              <ul className="mt-4 space-y-3">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-xs text-[#F7F5EE]/80 transition-colors duration-200 hover:text-[#D9BC7A] sm:text-[0.8125rem]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="section-kicker section-kicker-light">Kanal Resmi @maklia.official</h2>
              <div className="mt-4 space-y-3">
                <a
                  href="https://www.instagram.com/maklia.official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-xs text-[#F7F5EE]/80 transition-colors duration-200 hover:text-[#D9BC7A] sm:text-[0.8125rem]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D8B4A6]" />
                  <span>Instagram · @maklia.official</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D9BC7A]" aria-hidden="true" />
                </a>
                <a
                  href="https://www.tiktok.com/@maklia.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-xs text-[#F7F5EE]/80 transition-colors duration-200 hover:text-[#D9BC7A] sm:text-[0.8125rem]"
                >
                  <TikTokIcon className="h-4 w-4 text-[#D8B4A6]" />
                  <span>TikTok · @maklia.official</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D9BC7A]" aria-hidden="true" />
                </a>
              </div>

              <a
                href="#"
                className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#D9BC7A] transition-colors hover:text-[#F7F5EE]"
              >
                <span>Kembali ke atas</span>
                <MoveUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-6 text-center text-[0.68rem] text-[#F7F5EE]/55 sm:flex-row sm:justify-between sm:text-left">
            <p>© 2026 MakLia Official (@maklia.official) — Pendampingan Keuangan Syariah.</p>
            <p>Helping people restore calm &amp; barakah.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
