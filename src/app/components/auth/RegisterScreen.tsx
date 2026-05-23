import React from 'react';
import { ChevronLeft, User, Hash, Mail, Lock, BookOpen, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function RegisterScreen() {
  const { navigateTo, handleRegisterSubmit } = useApp();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    handleRegisterSubmit({
      name: fd.get('name') as string,
      nim: fd.get('nim') as string,
      email: fd.get('email') as string,
      jurusan: fd.get('jurusan') as string,
    });
  };

  const fields = [
    { name: 'name',     label: 'Nama Lengkap',      placeholder: 'Budi Santoso',              type: 'text',     icon: User },
    { name: 'nim',      label: 'NIM',                placeholder: '12345678',                  type: 'number',   icon: Hash },
    { name: 'email',    label: 'Email Kampus',       placeholder: 'budi@kampus.ac.id',         type: 'email',    icon: Mail },
    { name: 'jurusan',  label: 'Jurusan / Prodi',   placeholder: 'S1 Teknik Informatika',     type: 'text',     icon: BookOpen },
    { name: 'password', label: 'Password',           placeholder: 'Minimal 8 karakter',        type: 'password', icon: Lock },
  ];

  return (
    <div className="min-h-screen bg-[#F0F4FF]">
      {/* Header */}
      <div
        className="px-4 pt-12 pb-8"
        style={{ background: 'linear-gradient(160deg,#2563EB,#4F46E5)' }}
      >
        <button
          onClick={() => navigateTo('login')}
          className="w-9 h-9 rounded-full flex items-center justify-center mb-6 active:scale-95"
          style={{ background: 'rgba(255,255,255,0.2)' }}
        >
          <ChevronLeft size={20} color="white" strokeWidth={2.5} />
        </button>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: 4 }}>
          Buat Akun Baru
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
          Daftar dan akses semua event kampus
        </p>
      </div>

      {/* Form Card */}
      <div className="mx-4 -mt-6 rounded-[28px] bg-white p-6 mb-8" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}>
        {/* Info banner */}
        <div
          className="flex gap-3 p-3 rounded-2xl mb-6"
          style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}
        >
          <CheckCircle size={18} style={{ color: '#2563EB', flexShrink: 0, marginTop: 1 }} />
          <p style={{ fontSize: 12, color: '#1E40AF', lineHeight: 1.6 }}>
            Data ini digunakan untuk <strong>One-Click Apply</strong> kepanitiaan. Pastikan NIM dan jurusan valid.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {fields.map(({ name, label, placeholder, type, icon: Icon }) => (
            <div key={name}>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                {label}
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <Icon size={16} style={{ color: '#9CA3AF' }} />
                </div>
                <input
                  required
                  name={name}
                  type={type}
                  placeholder={placeholder}
                  className="w-full pl-10 pr-4 py-3.5 rounded-2xl outline-none transition-all"
                  style={{ background: '#F8FAFF', border: '1.5px solid #E5E7EB', fontSize: 14, color: '#0F172A' }}
                  onFocus={e => { e.target.style.borderColor = '#2563EB'; }}
                  onBlur={e => { e.target.style.borderColor = '#E5E7EB'; }}
                  minLength={type === 'password' ? 8 : undefined}
                />
              </div>
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-4 rounded-2xl font-bold transition-all active:scale-[0.98] mt-2"
            style={{
              background: 'linear-gradient(135deg,#2563EB,#1D4ED8)',
              color: 'white',
              fontSize: 15,
              boxShadow: '0 6px 20px rgba(37,99,235,0.4)',
            }}
          >
            Daftar Sekarang 🚀
          </button>

          <p className="text-center" style={{ fontSize: 12, color: '#9CA3AF' }}>
            Sudah punya akun?{' '}
            <button type="button" onClick={() => navigateTo('login')} style={{ color: '#2563EB', fontWeight: 700 }}>
              Masuk
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
