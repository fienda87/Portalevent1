import { useState } from 'react';
import { Search, Calendar, MapPin, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { useApp, EventItem } from '../../context/AppContext';
import { BottomNav } from '../shared/BottomNav';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const CATEGORIES = ['Semua', 'Seminar', 'Hiburan', 'Kepanitiaan', 'Olahraga', 'Seni'];

export function HomeScreen() {
  const { events, navigateTo, userProfile } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filtered = events.filter(e => {
    const matchSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      activeCategory === 'Semua' ||
      e.category === activeCategory ||
      (activeCategory === 'Kepanitiaan' && e.type === 'oprec');
    return matchSearch && matchCat;
  });

  // Gunakan event pertama bertipe 'event' sebagai featured (tidak hardcode index)
  const featured = events.find(e => e.type === 'event') ?? events[0];

  return (
    <div className="min-h-screen bg-[#F0F4FF] pb-24">
      {/* ── Header ── */}
      <div
        className="px-5 pt-12 pb-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg,#1D4ED8 0%,#2563EB 50%,#4F46E5 100%)' }}
      >
        <div className="absolute top-[-30px] right-[-30px] w-40 h-40 rounded-full opacity-10" style={{ background: 'white' }} />
        <div className="absolute bottom-[-20px] left-[60%] w-24 h-24 rounded-full opacity-10" style={{ background: 'white' }} />

        <div className="flex items-start justify-between mb-5">
          <div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>Selamat datang,</p>
            <h1 style={{ fontSize: 22, fontWeight: 900, color: 'white', letterSpacing: '-0.02em' }}>
              {userProfile.name.split(' ')[0] || 'Mahasiswa'} 👋
            </h1>
          </div>
          <div
            className="px-3 py-1.5 rounded-full flex items-center gap-1"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)' }}
          >
            <TrendingUp size={12} color="white" />
            <span style={{ fontSize: 11, color: 'white', fontWeight: 700 }}>{events.length} Event</span>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl"
          style={{
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          }}
        >
          <Search size={18} style={{ color: '#9CA3AF', flexShrink: 0 }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            placeholder="Cari seminar, lomba, oprec..."
            className="flex-1 outline-none bg-transparent"
            style={{ fontSize: 14, color: '#0F172A' }}
          />
        </div>
      </div>

      {/* ── Category Filter ── */}
      <div className="px-4 mt-4 mb-2">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 px-4 py-2 rounded-full transition-all active:scale-95"
              style={{
                background: activeCategory === cat ? '#2563EB' : 'white',
                color: activeCategory === cat ? 'white' : '#6B7280',
                fontSize: 12,
                fontWeight: activeCategory === cat ? 700 : 500,
                border: activeCategory === cat ? 'none' : '1.5px solid #E5E7EB',
                boxShadow: activeCategory === cat ? '0 4px 12px rgba(37,99,235,0.35)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Featured Banner ── */}
      {featured && activeCategory === 'Semua' && !search && (
        <div className="px-4 mb-4">
          <div
            className="relative rounded-[24px] overflow-hidden cursor-pointer active:scale-[0.98] transition-all"
            style={{ height: 160, boxShadow: '0 8px 32px rgba(37,99,235,0.2)' }}
            onClick={() => navigateTo('detail', featured)}
          >
            <ImageWithFallback
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,rgba(0,0,0,0.7) 0%,rgba(0,0,0,0.2) 100%)' }} />
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-1 rounded-full flex items-center gap-1"
                  style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', fontSize: 10, fontWeight: 700, color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}
                >
                  <Sparkles size={10} /> FEATURED
                </span>
              </div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: 'white', letterSpacing: '-0.01em', marginBottom: 4 }}>
                  {featured.title}
                </h3>
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>📅 {featured.date}</span>
                  <span
                    className="px-2.5 py-1 rounded-full"
                    style={{ background: 'linear-gradient(135deg,#2563EB,#4F46E5)', fontSize: 12, fontWeight: 700, color: 'white' }}
                  >
                    {featured.price === 0 ? 'GRATIS' : `Rp ${featured.price.toLocaleString('id-ID')}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Event List ── */}
      <div className="px-4">
        <div className="flex justify-between items-center mb-3">
          <h2 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A' }}>
            {activeCategory === 'Semua' ? 'Semua Event' : activeCategory}
          </h2>
          <span style={{ fontSize: 12, color: '#6B7280', fontWeight: 500 }}>{filtered.length} tersedia</span>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-[24px] p-10 text-center" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <Search size={36} style={{ color: '#D1D5DB', margin: '0 auto 12px' }} />
            <p style={{ fontSize: 14, color: '#6B7280', fontWeight: 600 }}>Tidak ada event ditemukan</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('Semua'); }}
              style={{ fontSize: 13, color: '#2563EB', fontWeight: 700, marginTop: 8 }}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

function EventCard({ event }: { event: EventItem }) {
  const { navigateTo } = useApp();
  const isOprec = event.type === 'oprec';
  const rawFillPct = isOprec
    ? ((event.applied || 0) / event.quota) * 100
    : ((event.sold || 0) / event.quota) * 100;
  const fillPct = Math.min(100, rawFillPct);

  return (
    <div
      className="bg-white rounded-[24px] overflow-hidden cursor-pointer active:scale-[0.98] transition-all"
      style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}
      onClick={() => navigateTo('detail', event)}
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <ImageWithFallback src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.3) 100%)' }} />
        {/* Category Badge */}
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-lg"
          style={{
            background: isOprec ? 'rgba(124,58,237,0.9)' : 'rgba(37,99,235,0.9)',
            backdropFilter: 'blur(8px)',
            fontSize: 10,
            fontWeight: 700,
            color: 'white',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {event.category}
        </span>
        {/* Quota pill — capped at 100% */}
        <span
          className="absolute top-3 right-3 px-2.5 py-1 rounded-lg"
          style={{
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(8px)',
            fontSize: 10,
            fontWeight: 700,
            color: fillPct >= 80 ? '#EF4444' : '#374151',
          }}
        >
          {Math.round(fillPct)}% terisi
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0F172A', marginBottom: 10, lineHeight: 1.3 }}>
          {event.title}
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: '#EFF6FF' }}>
              <Calendar size={11} style={{ color: '#2563EB' }} />
            </div>
            <span style={{ fontSize: 12, color: '#6B7280' }}>{event.date} · {event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: '#FEF3C7' }}>
              <MapPin size={11} style={{ color: '#D97706' }} />
            </div>
            <span style={{ fontSize: 12, color: '#6B7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {event.location}
            </span>
          </div>
        </div>

        {/* Progress mini */}
        <div className="w-full h-1.5 rounded-full mb-4" style={{ background: '#F3F4F6' }}>
          <div
            className="h-1.5 rounded-full"
            style={{
              width: `${fillPct}%`,
              background: fillPct >= 80
                ? 'linear-gradient(90deg,#F97316,#EF4444)'
                : isOprec
                ? 'linear-gradient(90deg,#7C3AED,#6D28D9)'
                : 'linear-gradient(90deg,#2563EB,#4F46E5)',
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <span
            style={{
              fontSize: 17,
              fontWeight: 900,
              color: event.price === 0 ? '#16A34A' : '#0F172A',
              letterSpacing: '-0.02em',
            }}
          >
            {event.price === 0 ? 'GRATIS' : `Rp ${event.price.toLocaleString('id-ID')}`}
          </span>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: isOprec ? '#F5F3FF' : '#EFF6FF' }}
          >
            <ArrowRight size={15} style={{ color: isOprec ? '#7C3AED' : '#2563EB' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
