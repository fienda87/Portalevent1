import React, { useState } from 'react';
import { Mail, Lock, Ticket, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function LoginScreen() {
  const { navigateTo, handleLoginSubmit } = useApp();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleLoginSubmit(email || 'mahasiswa@kampus.ac.id', 'mahasiswa');
  };

  const loginAsCommittee = () => {
    handleLoginSubmit('panitia@kampus.ac.id', 'panitia');
  };

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1D4ED8 0%, #2563EB 40%, #4F46E5 80%, #6D28D9 100%)' }}
    >
      {/* Background decorative circles */}
      <div className="absolute top-[-60px] right-[-60px] w-52 h-52 rounded-full opacity-10" style={{ background: 'white' }} />
      <div className="absolute top-[100px] left-[-40px] w-32 h-32 rounded-full opacity-10" style={{ background: 'white' }} />
      <div className="absolute bottom-[200px] right-[-20px] w-24 h-24 rounded-full opacity-10" style={{ background: 'white' }} />

      {/* Hero section */}
      <div className="flex flex-col items-center justify-center pt-16 pb-10 px-6">
        <div
          className="w-20 h-20 rounded-[24px] flex items-center justify-center mb-5 relative"
          style={{
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(12px)',
            border: '1.5px solid rgba(255,255,255,0.35)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)',
          }}
        >
          <Ticket size={36} color="white" strokeWidth={1.8} />
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: 6 }}>
          Portal Event
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>
          Satu Aplikasi, Semua Event Kampus ✨
        </p>
      </div>

      {/* Card */}
      <div
        className="flex-1 mx-4 mb-6 rounded-[32px] p-6"
        style={{
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.25)',
        }}
      >
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>Masuk ke Akun</h2>
        <p style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 24 }}>Gunakan email kampus Anda</p>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Email / NIM
            </label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                <Mail size={17} style={{ color: '#9CA3AF' }} />
              </div>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="mahasiswa@kampus.ac.id"
                className="w-full pl-10 pr-4 py-3.5 rounded-2xl outline-none transition-all"
                style={{
                  background: '#F8FAFF',
                  border: '1.5px solid #E5E7EB',
                  fontSize: 14,
                  color: '#0F172A',
                }}
                onFocus={e => e.target.style.borderColor = '#2563EB'}
                onBlur={e => e.target.style.borderColor = '#E5E7EB'}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Password
            </label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                <Lock size={17} style={{ color: '#9CA3AF' }} />
              </div>
              <input
                type={showPass ? 'text' : 'password'}
                defaultValue="password123"
                placeholder="••••••••"
                className="w-full pl-10 pr-12 py-3.5 rounded-2xl outline-none transition-all"
                style={{ background: '#F8FAFF', border: '1.5px solid #E5E7EB', fontSize: 14, color: '#0F172A' }}
                onFocus={e => e.target.style.borderColor = '#2563EB'}
                onBlur={e => e.target.style.borderColor = '#E5E7EB'}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2"
              >
                {showPass
                  ? <EyeOff size={17} style={{ color: '#9CA3AF' }} />
                  : <Eye size={17} style={{ color: '#9CA3AF' }} />
                }
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" style={{ fontSize: 12, fontWeight: 600, color: '#2563EB' }}>
              Lupa password?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl font-bold transition-all active:scale-[0.98] mt-2"
            style={{
              background: 'linear-gradient(135deg,#2563EB,#1D4ED8)',
              color: 'white',
              fontSize: 15,
              fontWeight: 700,
              boxShadow: '0 6px 20px rgba(37,99,235,0.4)',
            }}
          >
            Masuk sebagai Mahasiswa
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 py-2">
            <div className="flex-1 h-px" style={{ background: '#F3F4F6' }} />
            <span style={{ fontSize: 11, color: '#D1D5DB', fontWeight: 600 }}>ATAU</span>
            <div className="flex-1 h-px" style={{ background: '#F3F4F6' }} />
          </div>

          {/* Panitia */}
          <button
            type="button"
            onClick={loginAsCommittee}
            className="w-full py-4 rounded-2xl font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            style={{
              background: '#F5F3FF',
              color: '#7C3AED',
              fontSize: 15,
              fontWeight: 700,
              border: '1.5px solid #DDD6FE',
            }}
          >
            <ShieldCheck size={18} strokeWidth={2.5} />
            Masuk sebagai Panitia
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center mt-6" style={{ fontSize: 13, color: '#6B7280' }}>
          Belum punya akun?{' '}
          <button
            onClick={() => navigateTo('register')}
            style={{ color: '#2563EB', fontWeight: 700 }}
          >
            Daftar sekarang
          </button>
        </p>
      </div>
    </div>
  );
}