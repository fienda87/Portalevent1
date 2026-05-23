import { ChevronLeft } from 'lucide-react';
import { useApp, ViewType } from '../../context/AppContext';

interface TopBarProps {
  title: string;
  backView?: ViewType;
  onBack?: () => void;
  light?: boolean;
}

export function TopBar({ title, backView, onBack, light = false }: TopBarProps) {
  const { navigateTo, userProfile, userRole } = useApp();

  const handleBack = () => {
    if (onBack) { onBack(); return; }
    if (backView) navigateTo(backView);
  };

  const showAvatar = !backView && !onBack;

  return (
    <div
      className="flex items-center px-4 py-3 sticky top-0 z-30"
      style={{
        background: light ? 'transparent' : 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: light ? 'none' : '1px solid rgba(0,0,0,0.06)',
      }}
    >
      {(backView || onBack) && (
        <button
          onClick={handleBack}
          className="w-9 h-9 rounded-full flex items-center justify-center mr-2 active:scale-95 transition-all"
          style={{ background: '#F3F4F6' }}
        >
          <ChevronLeft size={20} strokeWidth={2.5} style={{ color: '#111827' }} />
        </button>
      )}

      <h1
        className="flex-1"
        style={{ fontSize: 17, fontWeight: 700, color: light ? 'white' : '#111827', letterSpacing: '-0.01em' }}
      >
        {title}
      </h1>

      {showAvatar && userProfile.name && (
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{
            background: userRole === 'panitia'
              ? 'linear-gradient(135deg,#7C3AED,#6D28D9)'
              : 'linear-gradient(135deg,#2563EB,#1D4ED8)',
            fontSize: 14,
            fontWeight: 800,
            color: 'white',
          }}
        >
          {userProfile.name.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  );
}
