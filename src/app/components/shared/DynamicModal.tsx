import { useState, useEffect } from 'react';
import {
  XCircle, CheckCircle, CreditCard, Briefcase, QrCode,
  FileText, Info, Trash2, AlertTriangle, Copy,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function DynamicModal() {
  const {
    showModal, modalData, closeModal, navigateTo,
    handleConfirmPayment, handleSubmitApplication, handleDeleteEvent,
    selectedItem, userProfile,
  } = useApp();
  const [customDivision, setCustomDivision] = useState('');

  useEffect(() => {
    if (!showModal) { setCustomDivision(''); }
  }, [showModal]);

  if (!showModal) return null;
  const { type, payload } = modalData;

  // Divisions available for apply_oprec
  const divisions = selectedItem?.divisions ?? [];
  const hasDivisions = divisions.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
    >
      <div
        className="bg-white w-full max-w-sm rounded-[28px] p-6 shadow-2xl relative overflow-y-auto"
        style={{ maxHeight: '90vh', animation: 'slideUp 0.3s ease-out' }}
      >
        {/* Close */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95"
          style={{ background: '#F3F4F6' }}
        >
          <XCircle size={16} style={{ color: '#6B7280' }} />
        </button>

        {/* ── QRIS Payment ── */}
        {type === 'qris' && (
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: '#EFF6FF' }}>
              <CreditCard size={24} style={{ color: '#2563EB' }} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#111827', marginBottom: 4 }}>Pembayaran QRIS</h3>
            <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 20 }}>
              Total: <strong style={{ color: '#2563EB', fontSize: 14 }}>Rp {selectedItem?.price.toLocaleString('id-ID')}</strong>
            </p>

            <div
              className="w-44 h-44 mx-auto rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden"
              style={{ border: '2px solid #E5E7EB', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
            >
              <QrCode size={120} style={{ color: '#0F172A', opacity: 0.85 }} />
              <div className="absolute inset-0" style={{ background: 'rgba(255,255,255,0.1)' }} />
            </div>

            <p style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 20 }}>
              Scan via M-Banking · Gopay · OVO · ShopeePay
            </p>
            <button
              onClick={handleConfirmPayment}
              className="w-full py-3.5 rounded-2xl font-bold transition-all active:scale-95"
              style={{ background: 'linear-gradient(135deg,#2563EB,#1D4ED8)', color: 'white', fontSize: 14, boxShadow: '0 6px 20px rgba(37,99,235,0.4)' }}
            >
              ✓ Simulasi Pembayaran Selesai
            </button>
          </div>
        )}

        {/* ── One-Click Apply ── */}
        {type === 'apply_oprec' && (
          <div>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3" style={{ background: '#F5F3FF' }}>
              <Briefcase size={22} style={{ color: '#7C3AED' }} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#111827', marginBottom: 4 }}>One-Click Apply</h3>
            <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 16 }}>Data profil berikut akan dikirimkan ke panitia.</p>

            <div className="rounded-2xl p-3 mb-4 space-y-2" style={{ background: '#F8FAFF', border: '1px solid #E0EAFF' }}>
              {[
                { label: 'Nama', val: userProfile.name },
                { label: 'Jurusan', val: userProfile.jurusan || '-' },
                { label: 'Link CV', val: userProfile.cvLink || 'BELUM DIISI', warn: !userProfile.cvLink },
              ].map(({ label, val, warn }) => (
                <div key={label} className="flex gap-2" style={{ fontSize: 12 }}>
                  <span style={{ color: '#9CA3AF', width: 60, flexShrink: 0 }}>{label}</span>
                  <span style={{ color: warn ? '#EF4444' : '#111827', fontWeight: warn ? 700 : 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    : {val}
                  </span>
                </div>
              ))}
            </div>

            {!userProfile.cvLink && (
              <div className="flex gap-2 p-3 rounded-xl mb-4" style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}>
                <Info size={14} style={{ color: '#EF4444', flexShrink: 0, marginTop: 1 }} />
                <p style={{ fontSize: 11, color: '#DC2626' }}>Belum ada link CV. Isi di Profil agar lamaran lebih kuat.</p>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const divVal = hasDivisions
                  ? (e.target as any).division?.value
                  : customDivision.trim();
                if (!divVal) return;
                handleSubmitApplication(divVal);
              }}
            >
              <label style={{ fontSize: 12, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 6 }}>
                Pilih Divisi yang Dilamar:
              </label>

              {hasDivisions ? (
                <select
                  required
                  name="division"
                  className="w-full p-3 rounded-xl mb-5 outline-none"
                  style={{ background: '#F9FAFB', border: '1.5px solid #E5E7EB', fontSize: 14, color: '#111827' }}
                >
                  <option value="">-- Pilih Divisi --</option>
                  {divisions.map((div, i) => <option key={i} value={div}>{div}</option>)}
                </select>
              ) : (
                <input
                  required
                  value={customDivision}
                  onChange={e => setCustomDivision(e.target.value)}
                  placeholder="Tulis nama divisi / posisi yang dilamar"
                  className="w-full p-3 rounded-xl mb-5 outline-none"
                  style={{ background: '#F9FAFB', border: '1.5px solid #E5E7EB', fontSize: 14, color: '#111827' }}
                />
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl font-bold transition-all active:scale-95"
                style={{ background: 'linear-gradient(135deg,#7C3AED,#6D28D9)', color: 'white', fontSize: 14, boxShadow: '0 6px 20px rgba(124,58,237,0.4)' }}
              >
                Kirim Lamaran Sekarang
              </button>
            </form>
          </div>
        )}

        {/* ── Apply Success ── */}
        {type === 'apply_success' && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#DCFCE7', border: '4px solid #BBF7D0' }}>
              <CheckCircle size={40} style={{ color: '#16A34A' }} />
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: '#111827', marginBottom: 8 }}>Lamaran Terkirim! 🎉</h3>
            <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, marginBottom: 24 }}>
              Profil Anda berhasil masuk ke database panitia. Pantau status di menu Aktivitas.
            </p>
            <button
              onClick={() => { closeModal(); navigateTo('home'); }}
              className="w-full py-3.5 rounded-2xl font-bold transition-all active:scale-95"
              style={{ background: '#F3F4F6', color: '#111827', fontSize: 14 }}
            >
              Kembali Eksplor
            </button>
          </div>
        )}

        {/* ── Show QR Ticket ── */}
        {type === 'show_qr' && (
          <div className="text-center">
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#111827', marginBottom: 2 }}>E-Ticket Anda</h3>
            <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>
              {payload?.title || 'Event'}
            </p>
            <div
              className="inline-block px-3 py-1 rounded-full mb-4"
              style={{ background: '#EFF6FF', fontSize: 11, fontWeight: 700, color: '#2563EB' }}
            >
              📅 {payload?.date}
            </div>

            <div
              className="w-52 h-52 mx-auto rounded-2xl flex items-center justify-center mb-4"
              style={{ border: '2.5px solid #111827', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}
            >
              <QrCode size={160} style={{ color: '#111827' }} />
            </div>

            <p style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{userProfile.name}</p>
            <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>{userProfile.nim || 'NIM: —'}</p>
            <p style={{ fontSize: 11, color: '#6B7280', marginBottom: 16 }}>
              📍 {payload?.location || '—'}
            </p>
            <p
              className="py-2.5 px-4 rounded-xl inline-block"
              style={{ fontSize: 11, color: '#92400E', background: '#FEF3C7', fontWeight: 600 }}
            >
              🎫 Simpan screenshot tiket ini sebagai backup
            </p>
          </div>
        )}

        {/* ── Info Copied (share fallback) ── */}
        {type === 'info_copied' && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#DCFCE7', border: '3px solid #BBF7D0' }}>
              <Copy size={28} style={{ color: '#16A34A' }} />
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', marginBottom: 8 }}>Link Disalin! 📋</h3>
            <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, marginBottom: 20 }}>
              Link event berhasil disalin ke clipboard. Bagikan ke teman-temanmu!
            </p>
            <button
              onClick={closeModal}
              className="w-full py-3 rounded-2xl font-bold"
              style={{ background: '#EFF6FF', color: '#2563EB', fontSize: 14 }}
            >
              Tutup
            </button>
          </div>
        )}

        {/* ── Scan Result: Valid ── */}
        {type === 'scan_result' && payload?.status === 'success' && (
          <div className="text-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: '#DCFCE7', border: '4px solid #BBF7D0', animation: 'bounce 1s ease' }}
            >
              <CheckCircle size={40} style={{ color: '#16A34A' }} />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: '#16A34A', marginBottom: 16 }}>TIKET VALID!</h3>
            <div className="rounded-2xl p-4 mb-6 text-left" style={{ background: '#F8FAFF', border: '1px solid #E0EAFF' }}>
              <p style={{ fontSize: 11, color: '#9CA3AF' }}>Nama Peserta</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 12 }}>{payload.name}</p>
              <p style={{ fontSize: 11, color: '#9CA3AF' }}>Jenis Tiket</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{payload.ticket}</p>
            </div>
            <button onClick={closeModal} className="w-full py-3.5 rounded-2xl font-bold" style={{ background: 'linear-gradient(135deg,#4F46E5,#6D28D9)', color: 'white', fontSize: 14 }}>
              Scan Tiket Berikutnya
            </button>
          </div>
        )}

        {/* ── Scan Result: Invalid ── */}
        {type === 'scan_result' && payload?.status === 'failed' && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#FEE2E2', border: '4px solid #FECACA' }}>
              <XCircle size={40} style={{ color: '#EF4444' }} />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: '#EF4444', marginBottom: 8 }}>TIKET DITOLAK</h3>
            <p className="p-4 rounded-2xl mb-6" style={{ fontSize: 13, color: '#DC2626', background: '#FEF2F2', border: '1px solid #FECACA' }}>
              {payload.reason}
            </p>
            <button onClick={closeModal} className="w-full py-3.5 rounded-2xl font-bold" style={{ background: '#F3F4F6', color: '#374151', fontSize: 14 }}>
              Tutup
            </button>
          </div>
        )}

        {/* ── View CV / Applicant Profile ── */}
        {type === 'view_cv' && (
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid #F3F4F6' }}>
              Detail Pelamar
            </h3>

            <div className="space-y-3">
              {[
                { label: 'Nama & NIM', val: `${payload?.name} (${payload?.nim})` },
                { label: 'Jurusan', val: payload?.jurusan || '-' },
                { label: 'Divisi', val: payload?.division, chip: true },
              ].map(({ label, val, chip }) => (
                <div key={label}>
                  <p style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 2 }}>{label}</p>
                  {chip ? (
                    <span className="px-2.5 py-1 rounded-lg" style={{ fontSize: 12, fontWeight: 700, background: '#EEF2FF', color: '#4F46E5' }}>
                      {val}
                    </span>
                  ) : (
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{val}</p>
                  )}
                </div>
              ))}
              <div>
                <p style={{ fontSize: 11, color: '#9CA3AF', marginBottom: 6 }}>Portofolio / CV</p>
                <a
                  href="#"
                  className="flex items-center gap-2 p-3 rounded-xl transition-all"
                  style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', fontSize: 13, color: '#2563EB', fontWeight: 600 }}
                >
                  <FileText size={14} />
                  {payload?.cv || 'Tidak melampirkan link'}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ── Confirm Delete Event ── */}
        {type === 'confirm_delete_event' && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#FEF2F2', border: '3px solid #FECACA' }}>
              <AlertTriangle size={30} style={{ color: '#EF4444' }} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#111827', marginBottom: 8 }}>Hapus Event?</h3>
            <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, marginBottom: 6 }}>
              Kamu akan menghapus:
            </p>
            <p
              className="py-2 px-4 rounded-xl mb-6"
              style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', background: '#F8FAFF', border: '1px solid #E0EAFF' }}
            >
              {payload?.title}
            </p>
            <p style={{ fontSize: 12, color: '#EF4444', marginBottom: 20 }}>
              Tindakan ini tidak dapat dibatalkan. Semua data pendaftar terkait juga akan dihapus.
            </p>
            <div className="flex gap-3">
              <button
                onClick={closeModal}
                className="flex-1 py-3.5 rounded-2xl font-bold"
                style={{ background: '#F3F4F6', color: '#374151', fontSize: 14 }}
              >
                Batal
              </button>
              <button
                onClick={() => handleDeleteEvent(payload?.id)}
                className="flex-1 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg,#EF4444,#DC2626)', color: 'white', fontSize: 14, boxShadow: '0 4px 16px rgba(239,68,68,0.4)' }}
              >
                <Trash2 size={16} /> Hapus
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}
