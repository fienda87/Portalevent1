import { CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function Toast() {
  const { toast } = useApp();
  if (!toast.show) return null;

  return (
    <div
      className="fixed top-5 left-1/2 z-50 flex items-center gap-3 px-4 py-3.5 rounded-2xl shadow-xl"
      style={{
        transform: 'translateX(-50%)',
        minWidth: 280,
        maxWidth: '90vw',
        background: toast.type === 'success' ? '#0F172A' : '#EF4444',
        boxShadow: toast.type === 'success'
          ? '0 8px 32px rgba(15,23,42,0.35)'
          : '0 8px 32px rgba(239,68,68,0.35)',
        animation: 'slideDown 0.3s ease-out',
      }}
    >
      {toast.type === 'success'
        ? <CheckCircle size={18} style={{ color: '#4ADE80', flexShrink: 0 }} />
        : <XCircle size={18} style={{ color: 'white', flexShrink: 0 }} />
      }
      <p style={{ fontSize: 13, fontWeight: 600, color: 'white', flex: 1 }}>{toast.message}</p>
    </div>
  );
}
