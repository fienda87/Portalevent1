import { useState } from 'react';
import { PlusCircle, Camera, FileText, ShieldCheck, BarChart3, Users, Ticket, ChevronRight, Trash2, Filter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PanitiaBottomNav } from '../shared/BottomNav';

export function PanitiaDashboard() {
  const { events, applicants, navigateTo, openModal, handleApproveApplicant, handleRejectApplicant } = useApp();
  const [filterEventId, setFilterEventId] = useState<number | 'all'>('all');

  const pendingCount = applicants.filter(a => a.status === 'pending').length;
  const totalSold = events.reduce((s, e) => s + (e.sold || 0), 0);

  // Oprec events for filter tabs
  const oprecEvents = events.filter(e => e.type === 'oprec');

  const filteredApplicants = filterEventId === 'all'
    ? applicants
    : applicants.filter(a => a.eventId === filterEventId);

  return (
    <div className="min-h-screen bg-[#F0F4FF] pb-24">
      {/* ── Header ── */}
      <div
        className="relative px-5 pt-12 pb-6 overflow-hidden"
        style={{ background: 'linear-gradient(160deg,#4C1D95,#5B21B6,#4F46E5)' }}
      >
        <div className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full opacity-10" style={{ background: 'white' }} />
        <div className="absolute bottom-[-10px] left-[30%] w-32 h-32 rounded-full opacity-10" style={{ background: 'white' }} />

        <div className="flex items-start justify-between mb-5">
          <div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Dashboard Panitia</p>
            <h1 style={{ fontSize: 22, fontWeight: 900, color: 'white', letterSpacing: '-0.02em' }}>
              BEM Fakultas 🛡️
            </h1>
          </div>
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <ShieldCheck size={22} color="white" />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Event Aktif', value: events.length, icon: Ticket },
            { label: 'Pendaftar', value: applicants.length, icon: Users },
            { label: 'Tiket Terjual', value: totalSold, icon: BarChart3 },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl p-3 text-center"
              style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <p style={{ fontSize: 22, fontWeight: 900, color: 'white', letterSpacing: '-0.03em' }}>{value}</p>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4 space-y-5">
        {/* ── Quick Actions ── */}
        <div>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
            Aksi Cepat
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigateTo('panitia-create')}
              className="bg-white rounded-[20px] p-5 flex flex-col items-center gap-2 active:scale-[0.97] transition-all"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1.5px solid #EEF2FF' }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#4F46E5,#6D28D9)' }}>
                <PlusCircle size={24} color="white" strokeWidth={2} />
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', marginBottom: 2 }}>Buat Baru</p>
                <p style={{ fontSize: 11, color: '#9CA3AF' }}>Publikasi event/oprec</p>
              </div>
            </button>
            <button
              onClick={() => navigateTo('panitia-scan')}
              className="bg-white rounded-[20px] p-5 flex flex-col items-center gap-2 active:scale-[0.97] transition-all"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: '1.5px solid #EEF2FF' }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0EA5E9,#0284C7)' }}>
                <Camera size={24} color="white" strokeWidth={2} />
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', marginBottom: 2 }}>Scan Tiket</p>
                <p style={{ fontSize: 11, color: '#9CA3AF' }}>Verifikasi peserta</p>
              </div>
            </button>
          </div>
        </div>

        {/* ── Pending Alert — clickable ── */}
        {pendingCount > 0 && (
          <button
            className="w-full flex items-center gap-3 p-4 rounded-[18px] text-left active:scale-[0.98] transition-all"
            style={{ background: 'linear-gradient(135deg,#FFFBEB,#FEF3C7)', border: '1.5px solid #FDE68A' }}
            onClick={() => setFilterEventId('all')}
          >
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background: '#FEF3C7' }}>
              <Users size={18} style={{ color: '#D97706' }} />
            </div>
            <div className="flex-1">
              <p style={{ fontSize: 13, fontWeight: 700, color: '#92400E' }}>
                {pendingCount} Lamaran Menunggu Review
              </p>
              <p style={{ fontSize: 11, color: '#D97706' }}>Ketuk untuk lihat semua pendaftar</p>
            </div>
            <ChevronRight size={16} style={{ color: '#D97706' }} />
          </button>
        )}

        {/* ── Applicant List ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 style={{ fontSize: 13, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Kelola Pendaftar Oprec
            </h3>
            <span className="px-2.5 py-1 rounded-full" style={{ background: '#EEF2FF', fontSize: 11, fontWeight: 700, color: '#4F46E5' }}>
              {filteredApplicants.length} total
            </span>
          </div>

          {/* Filter by Event tabs */}
          {oprecEvents.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 mb-3 no-scrollbar">
              <button
                onClick={() => setFilterEventId('all')}
                className="flex-shrink-0 px-3.5 py-1.5 rounded-full transition-all active:scale-95"
                style={{
                  background: filterEventId === 'all' ? '#4F46E5' : 'white',
                  color: filterEventId === 'all' ? 'white' : '#6B7280',
                  fontSize: 11,
                  fontWeight: filterEventId === 'all' ? 700 : 500,
                  border: filterEventId === 'all' ? 'none' : '1.5px solid #E5E7EB',
                  boxShadow: filterEventId === 'all' ? '0 4px 12px rgba(79,70,229,0.35)' : 'none',
                }}
              >
                <span className="flex items-center gap-1">
                  <Filter size={10} /> Semua
                </span>
              </button>
              {oprecEvents.map(ev => (
                <button
                  key={ev.id}
                  onClick={() => setFilterEventId(ev.id)}
                  className="flex-shrink-0 px-3.5 py-1.5 rounded-full transition-all active:scale-95"
                  style={{
                    background: filterEventId === ev.id ? '#4F46E5' : 'white',
                    color: filterEventId === ev.id ? 'white' : '#6B7280',
                    fontSize: 11,
                    fontWeight: filterEventId === ev.id ? 700 : 500,
                    border: filterEventId === ev.id ? 'none' : '1.5px solid #E5E7EB',
                    boxShadow: filterEventId === ev.id ? '0 4px 12px rgba(79,70,229,0.35)' : 'none',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {ev.title.length > 18 ? ev.title.slice(0, 18) + '…' : ev.title}
                </button>
              ))}
            </div>
          )}

          {filteredApplicants.length === 0 ? (
            <div
              className="bg-white rounded-[20px] p-10 text-center"
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '2px dashed #E5E7EB' }}
            >
              <Users size={36} style={{ color: '#D1D5DB', margin: '0 auto 12px' }} />
              <p style={{ fontSize: 14, fontWeight: 700, color: '#6B7280' }}>Belum ada pendaftar</p>
              <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>untuk event ini</p>
            </div>
          ) : (
            <div className="bg-white rounded-[24px] overflow-hidden" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
              {filteredApplicants.map((app, idx) => {
                const isLast = idx === filteredApplicants.length - 1;
                return (
                  <div
                    key={app.id}
                    className="px-4 py-4"
                    style={{ borderBottom: isLast ? 'none' : '1px solid #F9FAFB' }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: 'linear-gradient(135deg,#4F46E5,#7C3AED)', fontSize: 13, fontWeight: 800, color: 'white' }}
                        >
                          {app.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {app.name}
                          </p>
                          <p style={{ fontSize: 11, color: '#9CA3AF' }}>
                            {app.jurusan || app.nim} · Div. <strong style={{ color: '#4F46E5' }}>{app.division}</strong>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => openModal('view_cv', app)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl shrink-0 active:scale-95 transition-all"
                        style={{ background: '#EFF6FF', color: '#2563EB', fontSize: 10, fontWeight: 700 }}
                      >
                        <FileText size={11} /> Profil
                      </button>
                    </div>

                    {app.status === 'pending' ? (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleRejectApplicant(app.id)}
                          className="flex-1 py-2.5 rounded-xl text-center active:scale-95 transition-all"
                          style={{ background: '#FEF2F2', color: '#DC2626', fontSize: 12, fontWeight: 700 }}
                        >
                          Tolak
                        </button>
                        <button
                          onClick={() => handleApproveApplicant(app.id)}
                          className="flex-1 py-2.5 rounded-xl text-center active:scale-95 transition-all"
                          style={{ background: '#DCFCE7', color: '#16A34A', fontSize: 12, fontWeight: 700 }}
                        >
                          Terima ✓
                        </button>
                      </div>
                    ) : (
                      <div
                        className="mt-2 py-2 text-center rounded-xl"
                        style={{
                          background: app.status === 'approved' ? '#DCFCE7' : '#FEF2F2',
                          color: app.status === 'approved' ? '#16A34A' : '#DC2626',
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        {app.status === 'approved' ? '✓ Telah Diterima' : '✗ Telah Ditolak'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── Event List Preview ── */}
        <div>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>
            Event yang Dipublikasikan
          </h3>

          {events.length === 0 ? (
            <div
              className="bg-white rounded-[20px] p-10 text-center"
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '2px dashed #E5E7EB' }}
            >
              <Ticket size={36} style={{ color: '#D1D5DB', margin: '0 auto 12px' }} />
              <p style={{ fontSize: 14, fontWeight: 700, color: '#6B7280' }}>Belum ada event</p>
              <button
                onClick={() => navigateTo('panitia-create')}
                className="mt-4 px-5 py-2.5 rounded-xl active:scale-95 transition-all"
                style={{ background: '#EEF2FF', color: '#4F46E5', fontSize: 13, fontWeight: 700 }}
              >
                + Buat Event Pertama
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {events.map(e => (
                <div
                  key={e.id}
                  className="bg-white rounded-[18px] px-4 py-3 flex items-center gap-3"
                  style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}
                >
                  <div
                    className="w-2.5 h-8 rounded-full shrink-0"
                    style={{ background: e.type === 'event' ? 'linear-gradient(180deg,#2563EB,#4F46E5)' : 'linear-gradient(180deg,#7C3AED,#6D28D9)' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {e.title}
                    </p>
                    <p style={{ fontSize: 11, color: '#9CA3AF' }}>{e.date} · {e.location}</p>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-lg shrink-0"
                    style={{
                      fontSize: 10, fontWeight: 700,
                      background: e.type === 'event' ? '#EFF6FF' : '#F5F3FF',
                      color: e.type === 'event' ? '#2563EB' : '#7C3AED',
                    }}
                  >
                    {e.price === 0 ? 'GRATIS' : `Rp ${e.price.toLocaleString('id-ID')}`}
                  </span>
                  {/* Delete button */}
                  <button
                    onClick={() => openModal('confirm_delete_event', { id: e.id, title: e.title })}
                    className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 active:scale-95 transition-all"
                    style={{ background: '#FEF2F2' }}
                  >
                    <Trash2 size={14} style={{ color: '#EF4444' }} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <PanitiaBottomNav />
    </div>
  );
}
