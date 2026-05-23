import { Bell, Ticket, Briefcase, Calendar, Info, CheckCheck } from 'lucide-react';
import { useApp, NotifItem } from '../../context/AppContext';
import { TopBar } from '../shared/TopBar';
import { BottomNav } from '../shared/BottomNav';

const notifConfig: Record<NotifItem['type'], { icon: any; color: string; bg: string }> = {
  ticket:      { icon: Ticket,    color: '#2563EB', bg: '#EFF6FF' },
  application: { icon: Briefcase, color: '#7C3AED', bg: '#F5F3FF' },
  event:       { icon: Calendar,  color: '#D97706', bg: '#FFFBEB' },
  system:      { icon: Info,      color: '#16A34A', bg: '#DCFCE7' },
};

export function NotifScreen() {
  const { notifications, markAllNotifsRead, unreadNotifCount } = useApp();

  return (
    <div className="min-h-screen bg-[#F0F4FF] pb-24">
      <div
        className="flex items-center justify-between px-5 pt-12 pb-4 sticky top-0 z-30"
        style={{
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.02em' }}>
            Notifikasi
          </h1>
          {unreadNotifCount > 0 && (
            <p style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>
              {unreadNotifCount} belum dibaca
            </p>
          )}
        </div>
        {unreadNotifCount > 0 && (
          <button
            onClick={markAllNotifsRead}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl active:scale-95 transition-all"
            style={{ background: '#EFF6FF', color: '#2563EB', fontSize: 12, fontWeight: 700 }}
          >
            <CheckCheck size={14} />
            Tandai Dibaca
          </button>
        )}
      </div>

      <div className="px-4 pt-4 space-y-3">
        {notifications.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20"
            style={{ color: '#9CA3AF' }}
          >
            <Bell size={48} style={{ marginBottom: 16, color: '#D1D5DB' }} />
            <p style={{ fontSize: 15, fontWeight: 700, color: '#374151', marginBottom: 6 }}>
              Belum ada notifikasi
            </p>
            <p style={{ fontSize: 13, color: '#9CA3AF' }}>
              Kamu akan mendapat update di sini
            </p>
          </div>
        ) : (
          notifications.map((notif) => {
            const cfg = notifConfig[notif.type];
            const Icon = cfg.icon;
            return (
              <div
                key={notif.id}
                className="bg-white rounded-[20px] p-4 flex items-start gap-3 relative overflow-hidden"
                style={{
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  opacity: notif.read ? 0.75 : 1,
                }}
              >
                {/* Unread indicator */}
                {!notif.read && (
                  <div
                    className="absolute top-0 left-0 bottom-0 w-1 rounded-l-[20px]"
                    style={{ background: cfg.color }}
                  />
                )}

                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: cfg.bg }}
                >
                  <Icon size={18} style={{ color: cfg.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      style={{
                        fontSize: 13,
                        fontWeight: notif.read ? 600 : 800,
                        color: '#0F172A',
                        lineHeight: 1.4,
                        flex: 1,
                      }}
                    >
                      {notif.title}
                    </p>
                    {!notif.read && (
                      <div
                        className="w-2 h-2 rounded-full shrink-0 mt-1"
                        style={{ background: cfg.color }}
                      />
                    )}
                  </div>
                  <p
                    style={{
                      fontSize: 12,
                      color: '#6B7280',
                      lineHeight: 1.6,
                      marginTop: 4,
                      marginBottom: 6,
                    }}
                  >
                    {notif.message}
                  </p>
                  <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>
                    🕐 {notif.time}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <BottomNav />
    </div>
  );
}
