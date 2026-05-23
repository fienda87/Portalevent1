import React from 'react';
import { User, BookOpen, Phone, Link2, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TopBar } from '../shared/TopBar';

export function ProfileEditScreen() {
  const { userProfile, handleUpdateProfile } = useApp();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    handleUpdateProfile({
      name: fd.get('name') as string,
      jurusan: fd.get('jurusan') as string,
      phone: fd.get('phone') as string,
      cvLink: fd.get('cvLink') as string,
    });
  };

  const fields = [
    { name: 'name', label: 'Nama Lengkap', defaultVal: userProfile.name, placeholder: 'Nama lengkap kamu', type: 'text', icon: User, color: '#2563EB', bg: '#EFF6FF' },
    { name: 'jurusan', label: 'Jurusan / Program Studi', defaultVal: userProfile.jurusan, placeholder: 'S1 Teknik Informatika', type: 'text', icon: BookOpen, color: '#7C3AED', bg: '#F5F3FF' },
    { name: 'phone', label: 'No. WhatsApp', defaultVal: userProfile.phone, placeholder: '08123456789', type: 'tel', icon: Phone, color: '#16A34A', bg: '#DCFCE7' },
    { name: 'cvLink', label: 'Link GDrive CV / Portofolio', defaultVal: userProfile.cvLink, placeholder: 'https://drive.google.com/...', type: 'url', icon: Link2, color: '#D97706', bg: '#FFFBEB' },
  ];

  return (
    <div className="min-h-screen bg-[#F0F4FF]">
      <TopBar title="Edit Profil" backView="profile" />

      <div className="px-4 pt-4">
        {/* Info Banner */}
        <div
          className="flex gap-3 p-4 rounded-[18px] mb-5"
          style={{ background: 'linear-gradient(135deg,#EFF6FF,#F5F3FF)', border: '1.5px solid #BFDBFE' }}
        >
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#EFF6FF' }}>
            <Info size={15} style={{ color: '#2563EB' }} />
          </div>
          <p style={{ fontSize: 12, color: '#1E40AF', lineHeight: 1.7 }}>
            Data profil digunakan untuk <strong>One-Click Apply</strong> kepanitiaan. Pastikan Link CV valid dan bisa diakses.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit}>
          <div className="bg-white rounded-[24px] p-5 space-y-5 mb-5" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
            {fields.map(({ name, label, defaultVal, placeholder, type, icon: Icon, color, bg }) => (
              <div key={name}>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                  {label}
                </label>
                <div className="relative">
                  <div
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: bg }}
                  >
                    <Icon size={13} style={{ color }} />
                  </div>
                  <input
                    name={name}
                    type={type}
                    defaultValue={defaultVal}
                    placeholder={placeholder}
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all"
                    style={{ background: '#F8FAFF', border: '1.5px solid #E5E7EB', fontSize: 14, color: '#0F172A' }}
                    onFocus={e => { e.target.style.borderColor = '#2563EB'; }}
                    onBlur={e => { e.target.style.borderColor = '#E5E7EB'; }}
                  />
                </div>
                {name === 'cvLink' && (
                  <p style={{ fontSize: 10, color: '#9CA3AF', marginTop: 4, marginLeft: 4 }}>
                    Pastikan akses link diatur ke "Anyone with the link"
                  </p>
                )}
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl font-bold transition-all active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg,#2563EB,#1D4ED8)',
              color: 'white',
              fontSize: 15,
              boxShadow: '0 6px 20px rgba(37,99,235,0.4)',
            }}
          >
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
}
