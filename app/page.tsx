'use client';

import { useState, useEffect } from 'react';
import { X, Send, ShieldCheck, CalendarCheck, UserCheck } from 'lucide-react';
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
    <div className="flex min-h-screen flex-col justify-between bg-[#FAF9F5] text-[#112621]">
      <Navbar />

      <main className="flex-grow">
        <Hero onOpenCoEvent={() => setModalType('co-event')} />
        <About />
        <Impact />
        <Services onOpenConsult={() => setModalType('consult')} />
        <Events />
        <CoEventSection onOpenCoEvent={() => setModalType('co-event')} />
      </main>

      <Footer />

      {/* ==================== MODAL CO-EVENT / SEMINAR ==================== */}
      {modalType === 'co-event' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#082620]/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={(e) => e.target === e.currentTarget && setModalType(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="co-event-modal-title"
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#C4A259]/35 bg-[#FAF9F5] p-6 text-[#112621] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setModalType(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[#C4A259]/35 text-[#4A5E58] transition-colors hover:bg-[#E8F0EC] hover:text-[#112621]"
              aria-label="Tutup"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="mb-4 flex items-center gap-3.5 pr-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C4A259]/45 bg-[#0F3D34] text-[#D9BC7A]">
                <CalendarCheck className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <h3
                  id="co-event-modal-title"
                  className="font-editorial text-2xl font-medium leading-tight text-[#112621] sm:text-3xl"
                >
                  Pengajuan Co-Event
                </h3>
                <p className="text-xs text-[#4A5E58] sm:text-sm">
                  Kolaborasi seminar &amp; kajian bersama MakLia
                </p>
              </div>
            </div>

            <form onSubmit={handleCoEventSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="co-lembaga" className="mb-1.5 block text-xs font-semibold text-[#112621]">
                  Nama Lembaga / Komunitas / DKM
                </label>
                <input
                  id="co-lembaga"
                  required
                  type="text"
                  value={coForm.lembaga}
                  onChange={(e) => setCoForm({ ...coForm, lembaga: e.target.value })}
                  placeholder="Contoh: DKM Masjid Agung / Komunitas UMKM"
                  className="w-full rounded-xl border border-[#C4A259]/35 bg-white px-4 py-3 text-sm text-[#112621] placeholder-[#4A5E58]/60 focus:border-[#0F3D34] focus:outline-none focus:ring-1 focus:ring-[#0F3D34]"
                />
              </div>

              <div>
                <label htmlFor="co-wa" className="mb-1.5 block text-xs font-semibold text-[#112621]">
                  Nomor WhatsApp PIC / Panitia
                </label>
                <input
                  id="co-wa"
                  required
                  type="tel"
                  value={coForm.whatsapp}
                  onChange={(e) => setCoForm({ ...coForm, whatsapp: e.target.value })}
                  placeholder="Contoh: 081234567890"
                  className="w-full rounded-xl border border-[#C4A259]/35 bg-white px-4 py-3 text-sm text-[#112621] placeholder-[#4A5E58]/60 focus:border-[#0F3D34] focus:outline-none focus:ring-1 focus:ring-[#0F3D34]"
                />
              </div>

              <div>
                <label htmlFor="co-rencana" className="mb-1.5 block text-xs font-semibold text-[#112621]">
                  Rencana Tanggal &amp; Estimasi Peserta
                </label>
                <input
                  id="co-rencana"
                  required
                  type="text"
                  value={coForm.rencana}
                  onChange={(e) => setCoForm({ ...coForm, rencana: e.target.value })}
                  placeholder="Contoh: 20 November 2026, ~100 Peserta"
                  className="w-full rounded-xl border border-[#C4A259]/35 bg-white px-4 py-3 text-sm text-[#112621] placeholder-[#4A5E58]/60 focus:border-[#0F3D34] focus:outline-none focus:ring-1 focus:ring-[#0F3D34]"
                />
              </div>

              <div className="pt-2">
                <button type="submit" className="primary-button min-h-[48px] w-full">
                  <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#082620]/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={(e) => e.target === e.currentTarget && setModalType(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="consult-modal-title"
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#C4A259]/35 bg-[#FAF9F5] p-6 text-[#112621] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setModalType(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[#C4A259]/35 text-[#4A5E58] transition-colors hover:bg-[#E8F0EC] hover:text-[#112621]"
              aria-label="Tutup"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="mb-4 flex items-center gap-3.5 pr-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C4A259]/45 bg-[#0F3D34] text-[#D9BC7A]">
                <UserCheck className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <h3
                  id="consult-modal-title"
                  className="font-editorial text-2xl font-medium leading-tight text-[#112621] sm:text-3xl"
                >
                  Booking Konsultasi Privat
                </h3>
                <p className="text-xs text-[#4A5E58] sm:text-sm">
                  Sesi 1-on-1 bersama MakLia
                </p>
              </div>
            </div>

            <form onSubmit={handleConsultSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="consult-nama" className="mb-1.5 block text-xs font-semibold text-[#112621]">
                  Nama Lengkap
                </label>
                <input
                  id="consult-nama"
                  required
                  type="text"
                  value={consultForm.nama}
                  onChange={(e) => setConsultForm({ ...consultForm, nama: e.target.value })}
                  placeholder="Masukkan nama lengkap Anda"
                  className="w-full rounded-xl border border-[#C4A259]/35 bg-white px-4 py-3 text-sm text-[#112621] placeholder-[#4A5E58]/60 focus:border-[#0F3D34] focus:outline-none focus:ring-1 focus:ring-[#0F3D34]"
                />
              </div>

              <div>
                <label htmlFor="consult-wa" className="mb-1.5 block text-xs font-semibold text-[#112621]">
                  Nomor WhatsApp (Aktif)
                </label>
                <input
                  id="consult-wa"
                  required
                  type="tel"
                  value={consultForm.whatsapp}
                  onChange={(e) => setConsultForm({ ...consultForm, whatsapp: e.target.value })}
                  placeholder="Contoh: 081234567890"
                  className="w-full rounded-xl border border-[#C4A259]/35 bg-white px-4 py-3 text-sm text-[#112621] placeholder-[#4A5E58]/60 focus:border-[#0F3D34] focus:outline-none focus:ring-1 focus:ring-[#0F3D34]"
                />
              </div>

              <div>
                <label htmlFor="consult-topik" className="mb-1.5 block text-xs font-semibold text-[#112621]">
                  Topik Utama Konsultasi
                </label>
                <select
                  id="consult-topik"
                  value={consultForm.topik}
                  onChange={(e) => setConsultForm({ ...consultForm, topik: e.target.value })}
                  className="w-full rounded-xl border border-[#C4A259]/35 bg-white px-4 py-3 text-sm text-[#112621] focus:border-[#0F3D34] focus:outline-none focus:ring-1 focus:ring-[#0F3D34]"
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
                <button type="submit" className="primary-button min-h-[48px] w-full">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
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
