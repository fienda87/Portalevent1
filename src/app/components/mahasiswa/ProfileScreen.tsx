import { User, Mail, BookOpen, Briefcase, Phone, Edit3, LogOut, ChevronRight, Ticket, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TopBar } from '../shared/TopBar';
import { BottomNav } from '../shared/BottomNav';

export function ProfileScreen() {
  const { userProfile, navigateTo, handleLogout, myTickets, myApplications } = useApp();

  const stats = [
    { label: 'Tiket Dibeli', value: myTickets.length, icon: Ticket, color: '#2563EB', bg: '#EFF6FF' },
    { label: 'Lamaran', value: myApplications.length, icon: Briefcase, color: '#7C3AED', bg: '#F5F3FF' },
    { label: 'Diterima', value: myApplications.filter(a => a.status === 'approved').length, icon: Award, color: '#16A34A', bg: '#DCFCE7' },
  ];

  const infoRows = [
    { label: 'Email Kampus', value: userProfile.email || '-', icon: Mail, color: '#2563EB', bg: '#EFF6FF' },
    { label: 'Jurusan / Prodi', value: userProfile.jurusan || 'Belum diisi', icon: BookOpen, color: '#7C3AED', bg: '#F5F3FF' },
    { label: 'No. WhatsApp', value: userProfile.phone || 'Belum diisi', icon: Phone, color: '#16A34A', bg: '#DCFCE7' },
    {
      label: 'Link CV / Portfolio',
      value: userProfile.cvLink || 'Belum diisi (Wajib Oprec)',
      icon: Briefcase,
      color: userProfile.cvLink ? '#D97706' : '#EF4444',
      bg: userProfile.cvLink ? '#FFFBEB' : '#FEF2F2',
      warn: !userProfile.cvLink,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F0F4FF] pb-24">
      {/* Header */}
      <div
        className="relative px-5 pt-12 pb-8 overflow-hidden"
        style={{ background: 'linear-gradient(160deg,#1D4ED8,#2563EB,#4F46E5)' }}
      >
        <div className="absolute top-[-30px] right-[-30px] w-40 h-40 rounded-full opacity-10" style={{ background: 'white' }} />

        {/* Edit button */}
        <button
          onClick={() => navigateTo('profile-edit')}
          className="absolute top-12 right-5 w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-all"
          style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)' }}
        >
          <Edit3 size={16} color="white" strokeWidth={2.5} />
        </button>

        <div className="flex flex-col items-center">
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-4 relative"
            style={{
              background: 'rgba(255,255,255,0.25)',
              backdropFilter: 'blur(12px)',
              border: '3px solid rgba(255,255,255,0.4)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              fontSize: 30,
              fontWeight: 900,
              color: 'white',
            }}
          >
            {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : <User size={32} color="white" />}
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: 'white', letterSpacing: '-0.02em', marginBottom: 4 }}>
            {userProfile.name || 'Nama Belum Diatur'}
          </h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginBottom: 4 }}>
            NIM: {userProfile.nim || '—'}
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-4 -mt-5 grid grid-cols-3 gap-3 mb-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-[16px] p-3 text-center" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ background: bg }}>
              <Icon size={15} style={{ color }} />
            </div>
            <p style={{ fontSize: 20, fontWeight: 900, color: '#0F172A', letterSpacing: '-0.02em' }}>{value}</p>
            <p style={{ fontSize: 10, color: '#9CA3AF', fontWeight: 600 }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Info Rows */}
      <div className="mx-4 bg-white rounded-[24px] overflow-hidden mb-4" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
        {infoRows.map(({ label, value, icon: Icon, color, bg, warn }, idx) => (
          <div
            key={label}
            className="flex items-center gap-3 px-4 py-4"
            style={{ borderBottom: idx < infoRows.length - 1 ? '1px solid #F9FAFB' : 'none' }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: bg }}>
              <Icon size={16} style={{ color }} />
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600 }}>{label}</p>
              <p style={{ fontSize: 13, fontWeight: warn ? 700 : 600, color: warn ? '#EF4444' : '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {value}
              </p>
            </div>
            <ChevronRight size={15} style={{ color: '#D1D5DB', flexShrink: 0 }} />
          </div>
        ))}
      </div>

      {/* Edit Profile Button */}
      <div className="px-4 mb-3">
        <button
          onClick={() => navigateTo('profile-edit')}
          className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
          style={{ background: '#EFF6FF', color: '#2563EB', fontSize: 14, fontWeight: 700, border: '1.5px solid #BFDBFE' }}
        >
          <Edit3 size={16} /> Edit Profil
        </button>
      </div>

      {/* Logout */}
      <div className="px-4">
        <button
          onClick={handleLogout}
          className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
          style={{ background: '#FEF2F2', color: '#EF4444', fontSize: 14, fontWeight: 700, border: '1.5px solid #FECACA' }}
        >
          <LogOut size={16} /> Keluar Aplikasi
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
