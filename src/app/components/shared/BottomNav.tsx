import { Home, Ticket, User, BarChart3, QrCode, LogOut, Bell } from 'lucide-react';
import { useApp, ViewType } from '../../context/AppContext';

export function BottomNav() {
  const { currentView, navigateTo, myTickets, myApplications, unreadNotifCount } = useApp();

  const items = [
    { view: 'home' as ViewType, icon: Home, label: 'Eksplor' },
    { view: 'my-tickets' as ViewType, icon: Ticket, label: 'Tiket', badge: myTickets.length + myApplications.length },
    { view: 'notifications' as ViewType, icon: Bell, label: 'Notif', badge: unreadNotifCount },
    { view: 'profile' as ViewType, icon: User, label: 'Profil' },
  ];

  const isActive = (view: ViewType) =>
    view === 'profile'
      ? currentView === 'profile' || currentView === 'profile-edit'
      : currentView === view;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30"
      style={{
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,0,0,0.07)',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
      }}
    >
      <div className="flex justify-around px-2 py-2 max-w-[390px] mx-auto">
        {items.map(({ view, icon: Icon, label, badge }) => {
          const active = isActive(view);
          return (
            <button
              key={view}
              onClick={() => navigateTo(view)}
              className="flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-2xl relative transition-all duration-200 active:scale-95"
              style={{ background: active ? '#EFF6FF' : 'transparent', minWidth: 60 }}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} style={{ color: active ? '#2563EB' : '#9CA3AF' }} />
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, color: active ? '#2563EB' : '#9CA3AF' }}>
                {label}
              </span>
              {badge !== undefined && badge > 0 && (
                <span
                  className="absolute top-1 right-2 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: '#EF4444', fontSize: 9, fontWeight: 700, color: 'white' }}
                >
                  {badge > 9 ? '9+' : badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PanitiaBottomNav() {
  const { currentView, navigateTo, handleLogout } = useApp();

  const items = [
    { view: 'panitia-dashboard' as ViewType, icon: BarChart3, label: 'Kelola' },
    { view: 'panitia-scan' as ViewType, icon: QrCode, label: 'Scan' },
  ];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30"
      style={{
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,0,0,0.07)',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
      }}
    >
      <div className="flex justify-around px-2 py-2 max-w-[390px] mx-auto">
        {items.map(({ view, icon: Icon, label }) => {
          const active = currentView === view;
          return (
            <button
              key={view}
              onClick={() => navigateTo(view)}
              className="flex flex-col items-center gap-0.5 py-1.5 px-4 rounded-2xl transition-all duration-200 active:scale-95"
              style={{ background: active ? '#EEF2FF' : 'transparent', minWidth: 68 }}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} style={{ color: active ? '#4F46E5' : '#9CA3AF' }} />
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, color: active ? '#4F46E5' : '#9CA3AF' }}>
                {label}
              </span>
            </button>
          );
        })}
        <button
          onClick={handleLogout}
          className="flex flex-col items-center gap-0.5 py-1.5 px-4 rounded-2xl transition-all active:scale-95"
          style={{ minWidth: 68 }}
        >
          <LogOut size={22} strokeWidth={1.8} style={{ color: '#F87171' }} />
          <span style={{ fontSize: 10, fontWeight: 500, color: '#F87171' }}>Keluar</span>
        </button>
      </div>
    </div>
  );
}