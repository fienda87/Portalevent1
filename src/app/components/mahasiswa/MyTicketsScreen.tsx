import React from 'react';
import { Ticket, Briefcase, QrCode, Calendar, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TopBar } from '../shared/TopBar';
import { BottomNav } from '../shared/BottomNav';

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  pending:  { label: 'Menunggu Review', bg: '#FEF3C7', color: '#D97706' },
  approved: { label: 'Diterima ✓',       bg: '#DCFCE7', color: '#16A34A' },
  rejected: { label: 'Ditolak',           bg: '#FEE2E2', color: '#DC2626' },
};

export function MyTicketsScreen() {
  const { myTickets, myApplications, navigateTo, openModal } = useApp();

  return (
    <div className="min-h-screen bg-[#F0F4FF] pb-24">
      <TopBar title="Aktivitas Saya" />

      <div className="px-4 pt-4 space-y-6">
        {/* ── E-Tickets Section ── */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#2563EB,#4F46E5)' }}>
              <Ticket size={15} color="white" strokeWidth={2.5} />
            </div>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A' }}>E-Ticket Saya</h2>
            {myTickets.length > 0 && (
              <span className="px-2 py-0.5 rounded-full ml-auto" style={{ background: '#EFF6FF', fontSize: 11, fontWeight: 700, color: '#2563EB' }}>
                {myTickets.length}
              </span>
            )}
          </div>

          {myTickets.length === 0 ? (
            <EmptyState
              icon={<Ticket size={36} style={{ color: '#D1D5DB' }} />}
              title="Belum ada tiket"
              desc="Beli tiket event favorit kamu"
              action={{ label: 'Cari Event', onClick: () => navigateTo('home') }}
            />
          ) : (
            <div className="space-y-3">
              {myTickets.map((ticket, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[20px] overflow-hidden flex"
                  style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}
                >
                  {/* Color accent bar */}
                  <div className="w-1.5 shrink-0" style={{ background: 'linear-gradient(180deg,#2563EB,#4F46E5)' }} />

                  {/* Content */}
                  <div className="flex-1 p-4">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {ticket.title}
                        </h3>
                        <div className="flex items-center gap-1.5 mb-3">
                          <Calendar size={11} style={{ color: '#9CA3AF' }} />
                          <span style={{ fontSize: 11, color: '#9CA3AF' }}>{ticket.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg" style={{ background: '#DCFCE7', color: '#16A34A', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            LUNAS
                          </span>
                          <span style={{ fontSize: 11, color: '#9CA3AF' }}>
                            {ticket.price > 0 ? `Rp ${ticket.price.toLocaleString('id-ID')}` : 'GRATIS'}
                          </span>
                        </div>
                      </div>

                      {/* QR side */}
                      <div
                        className="flex flex-col items-center gap-2 pl-4 shrink-0"
                        style={{ borderLeft: '1.5px dashed #F3F4F6' }}
                      >
                        <QrCode size={44} style={{ color: '#0F172A' }} />
                        <button
                          onClick={() => openModal('show_qr', ticket)}
                          className="px-2.5 py-1 rounded-lg active:scale-95 transition-all"
                          style={{ background: '#EFF6FF', color: '#2563EB', fontSize: 10, fontWeight: 700 }}
                        >
                          Tampilkan
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Applications Section ── */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7C3AED,#6D28D9)' }}>
              <Briefcase size={15} color="white" strokeWidth={2.5} />
            </div>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A' }}>Status Lamaran Panitia</h2>
            {myApplications.length > 0 && (
              <span className="px-2 py-0.5 rounded-full ml-auto" style={{ background: '#F5F3FF', fontSize: 11, fontWeight: 700, color: '#7C3AED' }}>
                {myApplications.length}
              </span>
            )}
          </div>

          {myApplications.length === 0 ? (
            <EmptyState
              icon={<Briefcase size={36} style={{ color: '#D1D5DB' }} />}
              title="Belum ada lamaran"
              desc="Daftar kepanitiaan favorit kamu"
              action={{ label: 'Cari Oprec', onClick: () => navigateTo('home') }}
            />
          ) : (
            <div className="space-y-3">
              {myApplications.map((app, idx) => {
                const cfg = statusConfig[app.status] || statusConfig.pending;
                return (
                  <div key={idx} className="bg-white rounded-[20px] overflow-hidden" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
                    <div className="h-1.5" style={{ background: app.status === 'approved' ? 'linear-gradient(90deg,#16A34A,#22C55E)' : app.status === 'rejected' ? 'linear-gradient(90deg,#EF4444,#F97316)' : 'linear-gradient(90deg,#F59E0B,#FBBF24)' }} />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {app.title}
                        </h3>
                        <span className="px-2.5 py-1 rounded-lg shrink-0" style={{ background: cfg.bg, color: cfg.color, fontSize: 10, fontWeight: 700 }}>
                          {cfg.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: 12, color: '#6B7280' }}>Divisi:</span>
                        <span className="px-2.5 py-0.5 rounded-lg" style={{ background: '#F5F3FF', color: '#7C3AED', fontSize: 12, fontWeight: 700 }}>
                          {app.division}
                        </span>
                      </div>
                      {app.status === 'pending' && (
                        <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 8 }}>
                          ⏳ Sedang ditinjau oleh panitia
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

function EmptyState({ icon, title, desc, action }: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  action: { label: string; onClick: () => void };
}) {
  return (
    <div
      className="bg-white rounded-[20px] p-8 text-center flex flex-col items-center"
      style={{ border: '2px dashed #E5E7EB' }}
    >
      {icon}
      <p style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginTop: 12, marginBottom: 4 }}>{title}</p>
      <p style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 16 }}>{desc}</p>
      <button
        onClick={action.onClick}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl active:scale-95 transition-all"
        style={{ background: '#EFF6FF', color: '#2563EB', fontSize: 13, fontWeight: 700 }}
      >
        {action.label} <ChevronRight size={14} />
      </button>
    </div>
  );
}