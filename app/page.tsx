'use client';

import { useState, useEffect } from 'react';
import { X, Send, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Impact from '@/components/Impact';
import Services from '@/components/Services';
import Events from '@/components/Events';
import CoEventSection from '@/components/CoEventSection';
import Footer from '@/components/Footer';

const waNumber = '6282154430644'; // Nomor WA Admin MakLia

export default function Home() {
  const [modalType, setModalType] = useState<'consult' | 'co-event' | null>(null);

  // State untuk Form Co-Event
  const [coForm, setCoForm] = useState({
    lembaga: '',
    whatsapp: '',
    rencana: '',
  });

  // State untuk Form Konsultasi
  const [consultForm, setConsultForm] = useState({
    nama: '',
    whatsapp: '',
    topik: 'Penyelesaian / Restrukturisasi Utang Riba',
  });

  // Kunci Scroll Halaman saat Modal Terbuka
  useEffect(() => {
    if (!modalType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalType(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalStyle;
    };
  }, [modalType]);

  // Handler Submit Form Co-Event (Kirim via WhatsApp)
  const handleCoEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Bismillah, hallo Admin MakLia. Kami ingin mengajukan Kolaborasi Co-Seminar / Event:\n\n• Nama Lembaga: ${coForm.lembaga}\n• WA PIC: ${coForm.whatsapp}\n• Rencana Tanggal & Peserta: ${coForm.rencana}`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank');
    setModalType(null);
    setCoForm({ lembaga: '', whatsapp: '', rencana: '' });
  };

  // Handler Submit Form Konsultasi Privat (Kirim via WhatsApp)
  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Bismillah, hallo Admin MakLia. Saya ingin melakukan Booking Sesi Konsultasi Privat:\n\n• Nama Lengkap: ${consultForm.nama}\n• Nomor WA: ${consultForm.whatsapp}\n• Topik Utama: ${consultForm.topik}`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank');
    setModalType(null);
    setConsultForm({ nama: '', whatsapp: '', topik: 'Penyelesaian / Restrukturisasi Utang Riba' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF8F3] text-[#10231C]">
      <Navbar />

      <main className="flex-grow">
        <Hero onOpenCoEvent={() => setModalType('co-event')} />
        <About />
        <Services onOpenConsult={() => setModalType('consult')} />
        <Events />
        <Impact />
        <CoEventSection onOpenCoEvent={() => setModalType('co-event')} />
      </main>

      <Footer />

      {/* ==================== MODAL CO-EVENT / SEMINAR ==================== */}
      {modalType === 'co-event' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06281E]/80 p-4 sm:p-6 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setModalType(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-lg overflow-hidden border border-[#C6A052]/50 bg-[#FAF8F3] p-6 text-[#10231C] shadow-2xl sm:p-8"
          >
            {/* Tombol Close */}
            <button
              onClick={() => setModalType(null)}
              className="absolute right-4 top-4 border border-[#C6A052]/35 p-2 text-[#4A5D55] transition-colors hover:bg-[#C6A052]/10 hover:text-[#10231C]"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header Modal */}
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-12 w-12 items-center justify-center border border-[#C6A052]/50 bg-[#06281E] text-[#E2C275]">
                <Sparkles className="h-6 w-6 text-[#E2C275]" />
              </span>
              <div>
                <h3 className="font-editorial text-2xl font-semibold leading-tight text-[#10231C] sm:text-3xl">
                  Pengajuan Co-Event
                </h3>
                <p className="text-xs sm:text-sm text-[#4a6154]">Kolaborasi seminar &amp; kajian bersama MakLia</p>
              </div>
            </div>

            {/* Form Co-Event */}
            <form onSubmit={handleCoEventSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#04251b] mb-1.5">
                  Nama Lembaga / Komunitas / DKM
                </label>
                <input
                  required
                  type="text"
                  value={coForm.lembaga}
                  onChange={(e) => setCoForm({ ...coForm, lembaga: e.target.value })}
                  placeholder="Contoh: DKM Masjid Agung / Komunitas UMKM"
                  className="w-full border border-[#C6A052]/40 bg-white px-4 py-3 text-sm text-[#10231C] placeholder-[#8A9E93] focus:border-[#0D4735] focus:outline-none focus:ring-1 focus:ring-[#0D4735]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#04251b] mb-1.5">
                  Nomor WhatsApp PIC / Panitia
                </label>
                <input
                  required
                  type="tel"
                  value={coForm.whatsapp}
                  onChange={(e) => setCoForm({ ...coForm, whatsapp: e.target.value })}
                  placeholder="Contoh: 081234567890"
                  className="w-full border border-[#C6A052]/40 bg-white px-4 py-3 text-sm text-[#10231C] placeholder-[#8A9E93] focus:border-[#0D4735] focus:outline-none focus:ring-1 focus:ring-[#0D4735]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#04251b] mb-1.5">
                  Rencana Tanggal &amp; Estimasi Peserta
                </label>
                <input
                  required
                  type="text"
                  value={coForm.rencana}
                  onChange={(e) => setCoForm({ ...coForm, rencana: e.target.value })}
                  placeholder="Contoh: 20 November 2026, ~100 Peserta"
                  className="w-full border border-[#C6A052]/40 bg-white px-4 py-3 text-sm text-[#10231C] placeholder-[#8A9E93] focus:border-[#0D4735] focus:outline-none focus:ring-1 focus:ring-[#0D4735]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="primary-button w-full"
                >
                  <Send className="h-4 w-4 text-[#8C6B31]" />
                  <span>Kirim Pengajuan via WA</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL KONSULTASI PRIVAT ==================== */}
      {modalType === 'consult' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06281E]/80 p-4 sm:p-6 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setModalType(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-lg overflow-hidden border border-[#C6A052]/50 bg-[#FAF8F3] p-6 text-[#10231C] shadow-2xl sm:p-8"
          >
            {/* Tombol Close */}
            <button
              onClick={() => setModalType(null)}
              className="absolute right-4 top-4 border border-[#C6A052]/35 p-2 text-[#4A5D55] transition-colors hover:bg-[#C6A052]/10 hover:text-[#10231C]"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header Modal */}
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-12 w-12 items-center justify-center border border-[#C6A052]/50 bg-[#06281E] text-[#E2C275]">
                <UserCheck className="h-6 w-6 text-[#E2C275]" />
              </span>
              <div>
                <h3 className="font-editorial text-2xl font-semibold leading-tight text-[#10231C] sm:text-3xl">
                  Booking Konsultasi Privat
                </h3>
                <p className="text-xs sm:text-sm text-[#4a6154]">Sesi 1-on-1 bersama MakLia</p>
              </div>
            </div>

            {/* Form Konsultasi */}
            <form onSubmit={handleConsultSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#04251b] mb-1.5">
                  Nama Lengkap
                </label>
                <input
                  required
                  type="text"
                  value={consultForm.nama}
                  onChange={(e) => setConsultForm({ ...consultForm, nama: e.target.value })}
                  placeholder="Masukkan nama lengkap Anda"
                  className="w-full border border-[#C6A052]/40 bg-white px-4 py-3 text-sm text-[#10231C] placeholder-[#8A9E93] focus:border-[#0D4735] focus:outline-none focus:ring-1 focus:ring-[#0D4735]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#04251b] mb-1.5">
                  Nomor WhatsApp (Aktif)
                </label>
                <input
                  required
                  type="tel"
                  value={consultForm.whatsapp}
                  onChange={(e) => setConsultForm({ ...consultForm, whatsapp: e.target.value })}
                  placeholder="Contoh: 081234567890"
                  className="w-full border border-[#C6A052]/40 bg-white px-4 py-3 text-sm text-[#10231C] placeholder-[#8A9E93] focus:border-[#0D4735] focus:outline-none focus:ring-1 focus:ring-[#0D4735]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#04251b] mb-1.5">
                  Topik Utama Konsultasi
                </label>
                <select
                  value={consultForm.topik}
                  onChange={(e) => setConsultForm({ ...consultForm, topik: e.target.value })}
                  className="w-full border border-[#C6A052]/40 bg-white px-4 py-3 text-sm text-[#10231C] focus:border-[#0D4735] focus:outline-none focus:ring-1 focus:ring-[#0D4735]"
                >
                  <option value="Penyelesaian / Restrukturisasi Utang Riba">
                    Penyelesaian / Restrukturisasi Utang Riba
                  </option>
                  <option value="Perencanaan Portofolio & Investasi Syariah">
                    Perencanaan Portofolio &amp; Investasi Syariah
                  </option>
                  <option value="Pembersihan Aset Non-Halal">
                    Pembersihan Aset Non-Halal
                  </option>
                  <option value="Perencanaan Keuangan Keluarga Syariah">
                    Perencanaan Keuangan Keluarga Syariah
                  </option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="primary-button w-full"
                >
                  <ShieldCheck className="h-4 w-4 text-[#8C6B31]" />
                  <span>Ajukan Konsultasi via WA</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}