'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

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
    <header className="sticky top-0 z-40 border-b border-[#C6A052]/20 bg-[#FAF8F3]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[4.75rem] sm:px-8 lg:h-20 lg:px-12">
        <a href="#" className="flex items-center gap-3" aria-label="MakLia, beranda">
          <Image
            src="/logo.png"
            alt="Logo MakLia"
            width={854}
            height={437}
            className="h-9 w-[120px] object-contain sm:h-10 sm:w-[138px]"
          />
          <span className="hidden border-l border-[#C6A052]/50 pl-3 text-[0.63rem] font-semibold leading-[1.45] text-[#4A5D55] sm:block">
            Mentor Keuangan Syariah
            <span className="block text-[#10231C]">Ex-Banker 15 Tahun</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[0.72rem] font-semibold text-[#4A5D55] transition-colors duration-300 hover:text-[#0D4735]"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={waConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-10 items-center rounded-full border border-[#C6A052]/70 px-4 text-[0.7rem] font-bold text-[#10231C] transition-colors duration-300 hover:bg-[#C6A052]/10 md:inline-flex"
        >
          Konsultasi Privat
          <span aria-hidden="true" className="ml-2 text-[#A77F37]">↗</span>
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A052]/40 text-[#10231C] lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#C6A052]/20 bg-[#FAF8F3] px-5 transition-[max-height,opacity,transform] duration-300 ease-out lg:hidden ${
          isOpen
            ? 'max-h-[calc(100svh-4rem)] translate-y-0 overflow-y-auto py-2 opacity-100'
            : 'pointer-events-none max-h-0 -translate-y-2 py-0 opacity-0'
        }`}
        aria-label="Navigasi seluler"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => setIsOpen(false)}
            className="block border-b border-[#10231C]/10 py-3 text-sm font-semibold text-[#10231C]"
          >
            {label}
          </a>
        ))}
        <a
          href={waConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsOpen(false)}
          className="primary-button mt-4 min-h-12 w-full"
        >
          Konsultasi Privat <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
