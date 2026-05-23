import { useEffect, useState, useMemo } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ScannerScreen() {
  const { navigateTo, openModal } = useApp();
  const [scanLine, setScanLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine(prev => (prev >= 100 ? 0 : prev + 1));
    }, 18);
    return () => clearInterval(interval);
  }, []);

  // Pre-hitung posisi dot sekali saja agar tidak random ulang setiap 18ms
  const noiseDots = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${(Math.random() * 100).toFixed(1)}%`,
        top: `${(Math.random() * 100).toFixed(1)}%`,
      })),
    []
  );

  const corners = [
    { top: 0, left: 0, borderT: true, borderL: true, r: 'rounded-tl-2xl' },
    { top: 0, right: 0, borderT: true, borderR: true, r: 'rounded-tr-2xl' },
    { bottom: 0, left: 0, borderB: true, borderL: true, r: 'rounded-bl-2xl' },
    { bottom: 0, right: 0, borderB: true, borderR: true, r: 'rounded-br-2xl' },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0A0A0F' }}>
      {/* Header overlay */}
      <div
        className="absolute top-0 left-0 right-0 z-20 flex items-center px-4 pt-12 pb-4"
        style={{ background: 'linear-gradient(to bottom,rgba(0,0,0,0.8),transparent)' }}
      >
        <button
          onClick={() => navigateTo('panitia-dashboard')}
          className="w-10 h-10 rounded-full flex items-center justify-center mr-3 active:scale-95 transition-all"
          style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}
        >
          <ArrowLeft size={20} color="white" strokeWidth={2.5} />
        </button>
        <div>
          <h1 style={{ fontSize: 17, fontWeight: 700, color: 'white' }}>Scan QR Check-In</h1>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Arahkan kamera ke QR tiket peserta</p>
        </div>
      </div>

      {/* Camera View */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Simulated camera background */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center,#1a1a2e 0%,#0a0a0f 100%)' }}>
          {noiseDots.map(dot => (
            <div
              key={dot.id}
              className="absolute w-1 h-1 rounded-full opacity-20"
              style={{ background: 'white', left: dot.left, top: dot.top }}
            />
          ))}
        </div>

        {/* Dark corners vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,0.7) 100%)' }}
        />

        {/* Scanner Frame */}
        <div className="relative w-64 h-64 z-10">
          {/* Corner brackets */}
          {corners.map((corner, i) => (
            <div
              key={i}
              className={`absolute w-12 h-12 ${corner.r}`}
              style={{
                top: 'top' in corner ? corner.top : undefined,
                bottom: 'bottom' in corner ? corner.bottom : undefined,
                left: 'left' in corner ? corner.left : undefined,
                right: 'right' in corner ? corner.right : undefined,
                borderTop: corner.borderT ? '3px solid #4F46E5' : undefined,
                borderBottom: corner.borderB ? '3px solid #4F46E5' : undefined,
                borderLeft: corner.borderL ? '3px solid #4F46E5' : undefined,
                borderRight: corner.borderR ? '3px solid #4F46E5' : undefined,
              }}
            />
          ))}

          {/* Scan line */}
          <div
            className="absolute left-2 right-2 h-0.5 transition-none"
            style={{
              top: `${scanLine}%`,
              background: 'linear-gradient(90deg,transparent,#4F46E5,#818CF8,#4F46E5,transparent)',
              boxShadow: '0 0 12px rgba(79,70,229,0.8), 0 0 4px rgba(129,140,248,1)',
            }}
          />

          {/* Center crosshair */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-6 h-0.5" style={{ background: '#4F46E5' }} />
            <div className="absolute w-0.5 h-6" style={{ background: '#4F46E5' }} />
          </div>
        </div>

        {/* Instruction */}
        <div
          className="absolute bottom-32 left-1/2 px-5 py-2.5 rounded-full"
          style={{
            transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.2)',
            whiteSpace: 'nowrap',
          }}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4ADE80' }} />
            <span style={{ fontSize: 12, color: 'white', fontWeight: 600 }}>Kamera aktif · Siap scan</span>
          </div>
        </div>
      </div>

      {/* Bottom Panel */}
      <div
        className="relative z-20 rounded-t-[28px] px-5 pt-6 pb-8"
        style={{ background: 'white', boxShadow: '0 -20px 40px rgba(0,0,0,0.3)' }}
      >
        <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ background: '#E5E7EB' }} />

        <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', textAlign: 'center', marginBottom: 16 }}>
          Simulasi Hasil Scan
        </h3>

        <p style={{ fontSize: 12, color: '#9CA3AF', textAlign: 'center', marginBottom: 16 }}>
          Gunakan tombol di bawah untuk mensimulasikan hasil scan
        </p>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => openModal('scan_result', { status: 'success', name: 'Budi Santoso', ticket: 'Konser Puncak Dies Natalis' })}
            className="py-4 rounded-2xl flex flex-col items-center gap-2 active:scale-[0.97] transition-all"
            style={{ background: '#DCFCE7', border: '1.5px solid #BBF7D0' }}
          >
            <CheckCircle size={24} style={{ color: '#16A34A' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#16A34A' }}>Scan Valid</span>
          </button>

          <button
            onClick={() => openModal('scan_result', { status: 'failed', reason: 'QR Code sudah pernah digunakan atau tidak valid untuk event ini.' })}
            className="py-4 rounded-2xl flex flex-col items-center gap-2 active:scale-[0.97] transition-all"
            style={{ background: '#FEE2E2', border: '1.5px solid #FECACA' }}
          >
            <XCircle size={24} style={{ color: '#EF4444' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#EF4444' }}>Scan Invalid</span>
          </button>
        </div>

        <div
          className="mt-4 flex items-center gap-3 p-3 rounded-2xl"
          style={{ background: '#EEF2FF', border: '1px solid #C7D2FE' }}
        >
          <Zap size={16} style={{ color: '#4F46E5', flexShrink: 0 }} />
          <p style={{ fontSize: 11, color: '#3730A3', lineHeight: 1.5 }}>
            Pada implementasi nyata, kamera akan otomatis mendeteksi dan memverifikasi QR code tiket peserta secara real-time.
          </p>
        </div>
      </div>
    </div>
  );
}
