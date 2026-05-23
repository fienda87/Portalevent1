import { useState } from 'react';
import {
  ArrowLeft, Share2, Heart, Calendar, MapPin, Clock,
  Users, Star, ChevronRight, Ticket, Briefcase, CheckCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function DetailScreen() {
  const { selectedItem, navigateTo, openModal, myApplications, myTickets, wishlist, toggleWishlist } = useApp();
  const [expanded, setExpanded] = useState(false);

  if (!selectedItem) {
    navigateTo('home');
    return null;
  }

  const wishlisted = wishlist.includes(selectedItem.id);

  const handleShare = async () => {
    const shareData = {
      title: selectedItem.title,
      text: `Yuk ikut event "${selectedItem.title}" di ${selectedItem.location}! ${selectedItem.date}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        // show toast
        openModal('info_copied');
      }
    } catch (_) {
      // user cancelled share — ignore
    }
  };

  const isEvent = selectedItem.type === 'event';
  const isApplied = myApplications.some(a => a.eventId === selectedItem.id);
  const isTicketBought = myTickets.some(t => t.id === selectedItem.id);

  const fillPct = isEvent
    ? ((selectedItem.sold || 0) / selectedItem.quota) * 100
    : ((selectedItem.applied || 0) / selectedItem.quota) * 100;

  const remaining = selectedItem.quota - (isEvent ? (selectedItem.sold || 0) : (selectedItem.applied || 0));

  const canBuy   = !isTicketBought && remaining > 0;
  const canApply = !isApplied && remaining > 0;

  const urgency = fillPct >= 85
    ? { bar: 'linear-gradient(90deg,#F97316,#EF4444)', text: '#EF4444', bg: '#FEF2F2', label: `${Math.max(0, remaining)} sisa` }
    : fillPct >= 60
    ? { bar: 'linear-gradient(90deg,#FBBF24,#F59E0B)', text: '#D97706', bg: '#FFFBEB', label: `${Math.max(0, remaining)} sisa` }
    : { bar: isEvent ? 'linear-gradient(90deg,#2563EB,#4F46E5)' : 'linear-gradient(90deg,#7C3AED,#6D28D9)', text: '#2563EB', bg: '#EFF6FF', label: `${Math.max(0, remaining)} tersedia` };

  const infoItems = [
    { label: 'Tanggal', value: selectedItem.date, icon: Calendar, iconColor: '#2563EB', iconBg: '#EFF6FF' },
    { label: 'Waktu', value: selectedItem.time, icon: Clock, iconColor: '#7C3AED', iconBg: '#F5F3FF' },
    { label: 'Lokasi', value: selectedItem.location, icon: MapPin, iconColor: '#EC4899', iconBg: '#FDF2F8' },
    {
      label: 'Peserta',
      value: `${isEvent ? selectedItem.sold || 0 : selectedItem.applied || 0} terdaftar`,
      icon: Users, iconColor: '#D97706', iconBg: '#FFFBEB',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F0F4FF] pb-32">
      {/* ── Hero Image ── */}
      <div className="relative w-full h-[300px]">
        <ImageWithFallback src={selectedItem.image} alt={selectedItem.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(0,0,0,0.5) 0%,transparent 45%,rgba(0,0,0,0.5) 100%)' }} />

        {/* Top Buttons */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-12">
          <button
            onClick={() => navigateTo('home')}
            className="w-10 h-10 rounded-full flex items-center justify-center active:scale-95 transition-all"
            style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <ArrowLeft size={20} color="white" strokeWidth={2.5} />
          </button>
          <div className="flex gap-2">
            <button
              onClick={handleShare}
              className="w-10 h-10 rounded-full flex items-center justify-center active:scale-95 transition-all"
              style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              <Share2 size={18} color="white" strokeWidth={2.5} />
            </button>
            <button
              onClick={() => toggleWishlist(selectedItem.id)}
              className="w-10 h-10 rounded-full flex items-center justify-center active:scale-95 transition-all"
              style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              <Heart size={18} color={wishlisted ? '#f87171' : 'white'} fill={wishlisted ? '#f87171' : 'none'} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Bottom hero info */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <span
            className="px-3 py-1.5 rounded-full"
            style={{
              background: isEvent ? 'linear-gradient(135deg,#2563EB,#4F46E5)' : 'linear-gradient(135deg,#7C3AED,#6D28D9)',
              fontSize: 11, fontWeight: 700, color: 'white', letterSpacing: '0.06em',
              textTransform: 'uppercase', boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
            }}
          >
            {selectedItem.category}
          </span>
          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <Star size={11} fill="#FBBF24" color="#FBBF24" />
            <span style={{ fontSize: 12, fontWeight: 700, color: 'white' }}>4.8</span>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="relative -mt-6 rounded-t-[28px] bg-[#F0F4FF]">
        {/* Title Card */}
        <div className="mx-4 bg-white rounded-[24px] px-5 pt-5 pb-5" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h1 style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.02em', lineHeight: 1.3, marginBottom: 14 }}>
            {selectedItem.title}
          </h1>

          {/* Organizer */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: isEvent ? 'linear-gradient(135deg,#2563EB,#4F46E5)' : 'linear-gradient(135deg,#7C3AED,#6D28D9)',
                fontSize: 13, fontWeight: 800, color: 'white',
              }}
            >
              HM
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>Diselenggarakan oleh</p>
              <p style={{ fontSize: 13, color: '#0F172A', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                Himpunan Mahasiswa Kampus
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full shrink-0" style={{ fontSize: 11, fontWeight: 700, color: '#16A34A', background: '#DCFCE7' }}>
              Verified
            </span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="mt-4 px-4 grid grid-cols-2 gap-3">
          {infoItems.map(({ label, value, icon: Icon, iconColor, iconBg }) => (
            <div key={label} className="bg-white rounded-[18px] p-4 flex flex-col gap-3" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div className="w-9 h-9 rounded-[12px] flex items-center justify-center" style={{ background: iconBg }}>
                <Icon size={16} style={{ color: iconColor }} />
              </div>
              <div>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 2 }}>
                  {label}
                </p>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', lineHeight: 1.4 }}>{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mt-4 mx-4 bg-white rounded-[20px] p-5" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginBottom: 10 }}>Deskripsi Event</p>
          <p style={{ fontSize: 14, color: '#4B5563', lineHeight: 1.75 }}>
            {expanded
              ? selectedItem.description
              : selectedItem.description.slice(0, 150) + (selectedItem.description.length > 150 ? '...' : '')}
          </p>
          {selectedItem.description.length > 150 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2 flex items-center gap-1"
              style={{ fontSize: 13, fontWeight: 700, color: isEvent ? '#2563EB' : '#7C3AED' }}
            >
              {expanded ? 'Sembunyikan' : 'Selengkapnya'}
              <ChevronRight size={14} style={{ transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
          )}
        </div>

        {/* Quota / Divisi */}
        <div className="mt-4 mx-4 bg-white rounded-[20px] p-5" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <p style={{ fontSize: 15, fontWeight: 800, color: '#0F172A' }}>
              {isEvent ? 'Ketersediaan Kursi' : 'Status Oprec'}
            </p>
            <span
              className="px-2.5 py-1 rounded-full"
              style={{
                fontSize: 11, fontWeight: 700,
                color: remaining <= 0 ? '#DC2626' : urgency.text,
                background: remaining <= 0 ? '#FEE2E2' : urgency.bg,
              }}
            >
              {remaining <= 0
                ? (isEvent ? 'Penuh' : 'Kuota Terpenuhi')
                : `${Math.max(0, remaining)} ${isEvent ? 'sisa' : 'slot tersisa'}`}
            </span>
          </div>

          {/* Numbers */}
          <div className="flex items-end justify-between mb-3">
            <div>
              <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {isEvent ? 'Tiket Terjual' : 'Total Pendaftar'}
              </p>
              <p style={{ fontSize: 26, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                {isEvent ? selectedItem.sold || 0 : selectedItem.applied || 0}
                <span style={{ fontSize: 15, color: '#9CA3AF', fontWeight: 600 }}> / {selectedItem.quota}</span>
              </p>
              <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>
                Sisa:{' '}
                <strong style={{ color: remaining <= 0 ? '#DC2626' : '#0F172A' }}>
                  {Math.max(0, remaining)} {isEvent ? 'kursi' : 'slot'}
                </strong>
              </p>
            </div>
            {/* Persentase: clamp 0–100% */}
            <div className="text-right">
              <p style={{ fontSize: 28, fontWeight: 900, color: remaining <= 0 ? '#DC2626' : urgency.text, letterSpacing: '-0.02em', lineHeight: 1 }}>
                {Math.min(100, Math.round(fillPct))}<span style={{ fontSize: 14 }}>%</span>
              </p>
              <p style={{ fontSize: 10, color: '#9CA3AF', fontWeight: 600 }}>terisi</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: '#F3F4F6' }}>
            <div
              className="h-3 rounded-full transition-all duration-700"
              style={{
                width: `${Math.min(fillPct, 100)}%`,
                background: remaining <= 0 ? 'linear-gradient(90deg,#EF4444,#DC2626)' : urgency.bar,
              }}
            />
          </div>

          {/* Divisi (hanya untuk Oprec) */}
          {!isEvent && selectedItem.divisions && selectedItem.divisions.length > 0 && (
            <div className="mt-4">
              <p style={{ fontSize: 12, color: '#6B7280', fontWeight: 600, marginBottom: 8 }}>Divisi yang Dibuka:</p>
              <div className="flex flex-wrap gap-2">
                {selectedItem.divisions.map((div, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg" style={{ background: '#F5F3FF', color: '#7C3AED', fontSize: 12, fontWeight: 600 }}>
                    {div}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Urgency Warning */}
          {remaining <= 0 ? (
            <p className="mt-3 text-center py-2 rounded-xl" style={{ fontSize: 12, fontWeight: 700, color: '#DC2626', background: '#FEF2F2' }}>
              ⛔ {isEvent ? 'Kursi sudah penuh' : 'Kuota pendaftar sudah penuh'}
            </p>
          ) : fillPct >= 80 ? (
            <p className="mt-3 text-center" style={{ fontSize: 12, fontWeight: 600, color: urgency.text }}>
              🔥 Segera daftar! {isEvent ? 'Kursi' : 'Slot'} hampir habis.
            </p>
          ) : null}
        </div>
      </div>

      {/* ── Floating Bottom Bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30"
        style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(0,0,0,0.07)', boxShadow: '0 -8px 32px rgba(0,0,0,0.1)' }}
      >
        <div className="flex items-center gap-4 px-5 py-4 max-w-[390px] mx-auto">
          <div className="flex-1">
            <p style={{ fontSize: 10, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {isEvent ? 'Harga Tiket' : 'Biaya Daftar'}
            </p>
            <p style={{ fontSize: 22, fontWeight: 900, color: selectedItem.price === 0 ? '#16A34A' : '#0F172A', letterSpacing: '-0.03em' }}>
              {selectedItem.price === 0 ? 'GRATIS' : `Rp ${selectedItem.price.toLocaleString('id-ID')}`}
            </p>
            {selectedItem.price > 0 && (
              <p style={{ fontSize: 10, color: '#9CA3AF' }}>termasuk pajak</p>
            )}
          </div>

          {isEvent ? (
            <button
              onClick={() => { if (canBuy) openModal('qris'); }}
              disabled={!canBuy}
              className="flex items-center gap-2 px-7 py-4 rounded-2xl transition-all"
              style={{
                background: canBuy ? 'linear-gradient(135deg,#2563EB,#1D4ED8)' : '#F3F4F6',
                color: canBuy ? 'white' : '#9CA3AF',
                fontSize: 14,
                fontWeight: 700,
                boxShadow: canBuy ? '0 6px 20px rgba(37,99,235,0.45)' : 'none',
                cursor: canBuy ? 'pointer' : 'not-allowed',
              }}
            >
              {isTicketBought ? (
                <><CheckCircle size={18} /><span>Tiket Dimiliki</span></>
              ) : remaining <= 0 ? (
                <span>⛔ Kuota Habis</span>
              ) : (
                <><Ticket size={18} strokeWidth={2.5} /><span>Beli Tiket</span></>
              )}
            </button>
          ) : (
            <button
              onClick={() => { if (canApply) openModal('apply_oprec'); }}
              disabled={!canApply}
              className="flex items-center gap-2 px-7 py-4 rounded-2xl transition-all"
              style={{
                background: !canApply ? '#F3F4F6' : 'linear-gradient(135deg,#7C3AED,#6D28D9)',
                color: !canApply ? '#9CA3AF' : 'white',
                fontSize: 14,
                fontWeight: 700,
                boxShadow: !canApply ? 'none' : '0 6px 20px rgba(124,58,237,0.45)',
                cursor: !canApply ? 'not-allowed' : 'pointer',
              }}
            >
              {isApplied ? (
                <><CheckCircle size={18} /><span>Terdaftar</span></>
              ) : remaining <= 0 ? (
                <span>⛔ Kuota Penuh</span>
              ) : (
                <><Briefcase size={18} /><span>Daftar Panitia</span></>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}