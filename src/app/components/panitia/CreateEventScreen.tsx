import React, { useState, useRef } from 'react';
import { Ticket, Briefcase, Calendar, Clock, MapPin, DollarSign, Users, AlignLeft, Hash, Camera } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TopBar } from '../shared/TopBar';

export function CreateEventScreen() {
  const { handleCreateEvent } = useApp();
  const [formType, setFormType] = useState<'event' | 'oprec'>('event');
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    handleCreateEvent({
      title: fd.get('title'),
      type: formType,
      date: fd.get('date'),
      time: fd.get('time'),
      location: fd.get('location'),
      description: fd.get('description'),
      price: fd.get('price'),
      quota: fd.get('quota'),
      divisions: fd.get('divisions'),
    });
  };

  const inputClass = 'w-full px-4 py-3.5 rounded-2xl outline-none transition-all';
  const inputStyle = { background: '#F8FAFF', border: '1.5px solid #E5E7EB', fontSize: 14, color: '#0F172A' };

  const focus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = formType === 'event' ? '#4F46E5' : '#7C3AED';
  };
  const blur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = '#E5E7EB';
  };

  const LabelIcon = ({ icon: Icon, label, color, bg }: { icon: any; label: string; color: string; bg: string }) => (
    <div className="flex items-center gap-2 mb-2">
      <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: bg }}>
        <Icon size={11} style={{ color }} />
      </div>
      <label style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        {label}
      </label>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F0F4FF]">
      <TopBar title="Buat Publikasi Baru" backView="panitia-dashboard" />

      <div className="px-4 pt-4 pb-10">
        {/* Type Selector */}
        <div className="mb-5">
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
            Jenis Publikasi
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { type: 'event' as const, icon: Ticket, label: 'Acara / Tiket', color: '#4F46E5', bg: '#EEF2FF', border: '#C7D2FE' },
              { type: 'oprec' as const, icon: Briefcase, label: 'Oprec Panitia', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
            ].map(({ type, icon: Icon, label, color, bg }) => {
              const active = formType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormType(type)}
                  className="p-4 rounded-[20px] flex flex-col items-center gap-2 transition-all active:scale-[0.97]"
                  style={{
                    background: active ? bg : 'white',
                    border: `2px solid ${active ? color : '#E5E7EB'}`,
                    boxShadow: active ? `0 4px 16px ${color}25` : '0 2px 8px rgba(0,0,0,0.05)',
                  }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: active ? color : '#F3F4F6' }}>
                    <Icon size={18} color={active ? 'white' : '#9CA3AF'} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: active ? color : '#6B7280' }}>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <form ref={formRef} onSubmit={onSubmit}>
          <div className="bg-white rounded-[24px] p-5 space-y-5 mb-5" style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>

            {/* Title */}
            <div>
              <LabelIcon icon={AlignLeft} label={`Judul ${formType === 'event' ? 'Acara' : 'Oprec'}`} color="#4F46E5" bg="#EEF2FF" />
              <input
                required
                name="title"
                placeholder={formType === 'event' ? 'Cth: Seminar Nasional AI 2026...' : 'Cth: Oprec BEM Periode 2026...'}
                className={inputClass}
                style={inputStyle}
                onFocus={focus}
                onBlur={blur}
              />
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <LabelIcon icon={Calendar} label="Tanggal" color="#2563EB" bg="#EFF6FF" />
                <input
                  required
                  name="date"
                  type="date"
                  className={inputClass}
                  style={{ ...inputStyle, fontSize: 13 }}
                  onFocus={focus}
                  onBlur={blur}
                />
              </div>
              <div>
                <LabelIcon icon={Clock} label="Jam" color="#7C3AED" bg="#F5F3FF" />
                <input
                  required
                  name="time"
                  type="time"
                  className={inputClass}
                  style={{ ...inputStyle, fontSize: 13 }}
                  onFocus={focus}
                  onBlur={blur}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <LabelIcon icon={MapPin} label="Lokasi / Link Online" color="#EC4899" bg="#FDF2F8" />
              <input
                required
                name="location"
                placeholder="Auditorium Kampus / Zoom Meeting..."
                className={inputClass}
                style={inputStyle}
                onFocus={focus}
                onBlur={blur}
              />
            </div>

            {/* Description + AI */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: '#EEF2FF' }}>
                    <AlignLeft size={11} style={{ color: '#4F46E5' }} />
                  </div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Deskripsi
                  </label>
                </div>
              </div>
              <textarea
                required
                name="description"
                rows={4}
                placeholder="Jelaskan detail kegiatan atau gunakan tombol AI di atas..."
                className="w-full px-4 py-3.5 rounded-2xl outline-none transition-all resize-none"
                style={{ ...inputStyle, lineHeight: 1.7 }}
                onFocus={focus}
                onBlur={blur}
              />
            </div>

            {/* Conditional fields */}
            {formType === 'event' ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <LabelIcon icon={DollarSign} label="Harga Tiket (Rp)" color="#16A34A" bg="#DCFCE7" />
                  <input
                    required
                    name="price"
                    type="number"
                    placeholder="0 = gratis"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={focus}
                    onBlur={blur}
                  />
                </div>
                <div>
                  <LabelIcon icon={Users} label="Kuota" color="#D97706" bg="#FFFBEB" />
                  <input
                    required
                    name="quota"
                    type="number"
                    placeholder="100"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={focus}
                    onBlur={blur}
                  />
                </div>
              </div>
            ) : (
              <>
                <div>
                  <LabelIcon icon={Hash} label="Target Kuota Panitia" color="#D97706" bg="#FFFBEB" />
                  <input
                    required
                    name="quota"
                    type="number"
                    placeholder="50"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={focus}
                    onBlur={blur}
                  />
                </div>
                <div>
                  <LabelIcon icon={Users} label="Divisi (pisah koma)" color="#4F46E5" bg="#EEF2FF" />
                  <input
                    required
                    name="divisions"
                    placeholder="Acara, Humas, Pubdok, Logistik"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={focus}
                    onBlur={blur}
                  />
                  <p style={{ fontSize: 10, color: '#9CA3AF', marginTop: 4 }}>Ini akan muncul sebagai pilihan saat mahasiswa mendaftar.</p>
                </div>
              </>
            )}

            {/* Poster Upload Mockup */}
            <div>
              <LabelIcon icon={Camera} label="Upload Poster" color="#EC4899" bg="#FDF2F8" />
              <div
                className="rounded-2xl p-6 text-center cursor-pointer transition-all active:scale-[0.98]"
                style={{ background: '#F8FAFF', border: '2px dashed #CBD5E1' }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: 'linear-gradient(135deg,#4F46E5,#7C3AED)' }}>
                  <Camera size={22} color="white" />
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#4F46E5' }}>Pilih Gambar Poster</p>
                <p style={{ fontSize: 10, color: '#9CA3AF', marginTop: 4 }}>Rekomendasi rasio 16:9 · Max 5MB</p>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl font-bold transition-all active:scale-[0.98]"
            style={{
              background: formType === 'event'
                ? 'linear-gradient(135deg,#4F46E5,#2563EB)'
                : 'linear-gradient(135deg,#7C3AED,#6D28D9)',
              color: 'white',
              fontSize: 15,
              boxShadow: formType === 'event'
                ? '0 6px 20px rgba(79,70,229,0.45)'
                : '0 6px 20px rgba(124,58,237,0.45)',
            }}
          >
            🚀 Publikasikan {formType === 'event' ? 'Acara' : 'Oprec'}
          </button>
        </form>
      </div>
    </div>
  );
}
