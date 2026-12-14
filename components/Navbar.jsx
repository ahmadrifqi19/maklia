'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Tentang MakLia', '#about'],
  ['Pendampingan', '#services'],
  ['Agenda', '#events'],
  ['Kolaborasi', '#co-event'],
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const waConsultUrl = `https://wa.me/6282154430644?text=${encodeURIComponent(
    'Bismillah, hallo MakLia. Saya ingin bertanya dan konsultasi mengenai sesi perencanaan keuangan syariah privat.',
  )}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#C4A259]/20 bg-[#FAF9F5]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8 lg:h-20 lg:px-12">
        <a href="#" className="flex items-center gap-3" aria-label="MakLia Official, beranda">
          <Image
            src="/logo.png"
            alt="Logo MakLia Official"
            width={854}
            height={437}
            loading="eager"
            className="h-9 w-[114px] object-contain sm:h-10 sm:w-[128px]"
          />
          <span className="hidden border-l border-[#C4A259]/40 pl-3 text-[0.65rem] font-medium leading-[1.4] text-[#4A5E58] sm:block">
            <span className="block font-semibold text-[#112621]">@maklia.official</span>
            Banking Practitioner · Calm &amp; Barakah
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigasi utama">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[0.8rem] font-medium text-[#4A5E58] transition-colors duration-200 hover:text-[#0F3D34]"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={waConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-10 items-center gap-1.5 rounded-xl border border-[#C4A259]/60 bg-white/80 px-4 text-xs font-semibold text-[#112621] transition-colors duration-200 hover:border-[#0F3D34] hover:bg-[#E8F0EC] md:inline-flex"
        >
          <span>Konsultasi Privat</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#8F6F2E]" strokeWidth={1.75} aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4A259]/35 bg-white/70 text-[#112621] transition-colors hover:bg-[#E8F0EC] lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
        >
          {isOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#C4A259]/20 bg-[#FAF9F5] px-5 transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          isOpen
            ? 'max-h-[calc(100svh-4rem)] py-4 opacity-100'
            : 'pointer-events-none max-h-0 py-0 opacity-0'
        }`}
        aria-label="Navigasi seluler"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="divide-y divide-[#C4A259]/20">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="block py-3.5 text-sm font-medium text-[#112621] transition-colors hover:text-[#0F3D34]"
            >
              {label}
            </a>
          ))}
        </div>
        <a
          href={waConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsOpen(false)}
          className="primary-button mt-4 min-h-12 w-full"
        >
          <span>Konsultasi Privat</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
