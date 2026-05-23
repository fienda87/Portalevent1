import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Search, Ticket, User, PlusCircle, QrCode, 
  CheckCircle, XCircle, Camera, BarChart3, Users, 
  ChevronLeft, MapPin, Calendar, Clock, ArrowRight, 
  ShieldCheck, Mail, Lock, CreditCard, FileText, Briefcase, 
  Edit3, LogOut, Info, Sparkles, Loader2
} from 'lucide-react';

// --- GEMINI API HELPER ---
const callGeminiAPI = async (prompt) => {
  const apiKey = ""; // API Key disuntikkan secara dinamis oleh environment Canvas
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: prompt }] }]
  };

  const delays = [1000, 2000, 4000, 8000, 16000];
  for (let i = 0; i < 5; i++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, AI tidak dapat menghasilkan respons saat ini.";
    } catch (err) {
      if (i === 4) throw err; // Lempar error jika semua percobaan gagal
      await new Promise(resolve => setTimeout(resolve, delays[i])); // Exponential backoff
    }
  }
};

// --- MOCK DATA AWAL ---
const INITIAL_EVENTS = [
  { id: 1, title: 'Seminar AI & Masa Depan', type: 'event', category: 'Seminar', date: '15 Jun 2026', time: '09:00 WIB', location: 'Auditorium Kampus', price: 50000, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400', quota: 200, sold: 150, description: 'Pelajari bagaimana AI mengubah lanskap industri di masa depan bersama para pakar.' },
  { id: 2, title: 'Konser Puncak Dies Natalis', type: 'event', category: 'Hiburan', date: '20 Jun 2026', time: '19:00 WIB', location: 'Lapangan Utama', price: 75000, image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=400', quota: 1000, sold: 850, description: 'Malam puncak perayaan ulang tahun kampus dimeriahkan oleh artis ibu kota.' },
  { id: 3, title: 'Oprec Panitia Pensi 2026', type: 'oprec', category: 'Kepanitiaan', date: 'Tutup: 10 Jun 2026', time: '23:59 WIB', location: 'Online', price: 0, image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400', quota: 50, applied: 120, divisions: ['Acara', 'Humas', 'Pubdok', 'Logistik'], description: 'Jadilah bagian dari sejarah Pensi terbesar tahun ini. Kami mencari individu kreatif dan pekerja keras!' },
];

const INITIAL_APPLICANTS = [
  { id: 101, eventId: 3, name: 'Budi Santoso', nim: '12345678', jurusan: 'Teknik Informatika', division: 'Acara', status: 'pending', cv: 'link-cv.com/budi' },
  { id: 102, eventId: 3, name: 'Siti Aminah', nim: '87654321', jurusan: 'Ilmu Komunikasi', division: 'Humas', status: 'pending', cv: 'link-cv.com/siti' },
  { id: 103, eventId: 3, name: 'Andi Wijaya', nim: '11223344', jurusan: 'Desain Komunikasi Visual', division: 'Pubdok', status: 'approved', cv: 'link-cv.com/andi' },
];

export default function App() {
  // --- STATE MANAGEMENT LENGKAP ---
  const [currentUser, setCurrentUser] = useState(null); 
  const [userRole, setUserRole] = useState(null); 
  
  const [currentView, setCurrentView] = useState('login'); 
  const [selectedItem, setSelectedItem] = useState(null);
  
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [applicants, setApplicants] = useState(INITIAL_APPLICANTS);
  const [myTickets, setMyTickets] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  
  // Profil User State
  const [userProfile, setUserProfile] = useState({
    name: '', nim: '', email: '', jurusan: '', cvLink: '', phone: ''
  });

  // Modal & Toast State
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({ type: '', payload: null });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // --- HELPER FUNCTIONS ---
  const navigateTo = (view, item = null) => {
    setCurrentView(view);
    if (item !== undefined) setSelectedItem(item);
    window.scrollTo(0, 0);
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const openModal = (type, payload = null) => {
    setModalData({ type, payload });
    setShowModal(true);
  };
  const closeModal = () => setShowModal(false);

  // --- CORE ACTIONS ---
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    setUserProfile({
      name: data.get('name'),
      nim: data.get('nim'),
      email: data.get('email'),
      jurusan: '', cvLink: '', phone: ''
    });
    showToast('Registrasi berhasil! Silakan login.', 'success');
    navigateTo('login');
  };

  const handleLoginSubmit = (e, role) => {
    e.preventDefault();
    setCurrentUser({ id: 1, email: e.target.email.value });
    setUserRole(role);
    
    if (!userProfile.name) {
      setUserProfile({...userProfile, name: 'Mahasiswa Baru', email: e.target.email.value, nim: '00000000'});
    }

    showToast(`Berhasil login sebagai ${role === 'panitia' ? 'Panitia' : 'Mahasiswa'}`, 'success');
    navigateTo(role === 'panitia' ? 'panitia-dashboard' : 'home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserRole(null);
    navigateTo('login');
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    setUserProfile({
      ...userProfile,
      name: data.get('name'),
      jurusan: data.get('jurusan'),
      phone: data.get('phone'),
      cvLink: data.get('cvLink'),
    });
    showToast('Profil berhasil diperbarui!', 'success');
    navigateTo('profile');
  };

  const handleConfirmPayment = () => {
    setMyTickets([...myTickets, { ...selectedItem, purchaseDate: new Date().toLocaleDateString() }]);
    closeModal();
    showToast('Pembayaran berhasil! Tiket diterbitkan.', 'success');
    navigateTo('my-tickets');
  };

  const handleSubmitApplication = (division) => {
    setMyApplications([...myApplications, { eventId: selectedItem.id, title: selectedItem.title, division, status: 'pending' }]);
    
    // Auto-inject to panitia applicants view for simulation
    const newApplicant = {
      id: Date.now(),
      eventId: selectedItem.id,
      name: userProfile.name,
      nim: userProfile.nim,
      jurusan: userProfile.jurusan,
      division: division,
      status: 'pending',
      cv: userProfile.cvLink || 'Tidak ada link'
    };
    setApplicants([...applicants, newApplicant]);

    closeModal();
    openModal('apply_success');
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const newEvent = {
      id: events.length + 1,
      title: data.get('title'),
      type: data.get('type'),
      category: data.get('type') === 'event' ? 'Acara' : 'Kepanitiaan',
      date: data.get('date'),
      time: data.get('time'),
      location: data.get('location'),
      price: parseInt(data.get('price') || 0),
      quota: parseInt(data.get('quota')),
      description: data.get('description'),
      divisions: data.get('divisions') ? data.get('divisions').split(',') : [],
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=400',
      sold: 0, applied: 0
    };
    setEvents([newEvent, ...events]);
    showToast('Event berhasil diterbitkan!', 'success');
    navigateTo('panitia-dashboard');
  };

  // --- REUSABLE UI COMPONENTS ---
  const TopBar = ({ title, backView }) => (
    <div className="bg-white shadow-sm p-4 flex items-center sticky top-0 z-20">
      {backView && (
        <button onClick={() => navigateTo(backView)} className="mr-3 p-1 rounded-full hover:bg-gray-100 transition">
          <ChevronLeft size={24} className="text-gray-700" />
        </button>
      )}
      <h1 className="text-lg font-bold text-gray-800 flex-1">{title}</h1>
      {currentUser && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white ${userRole === 'panitia' ? 'bg-indigo-600' : 'bg-blue-600'}`}>
          {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : 'U'}
        </div>
      )}
    </div>
  );

  const BottomNav = () => (
    <div className="bg-white border-t flex justify-around p-2 pb-safe fixed bottom-0 w-full max-w-md z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <button onClick={() => navigateTo('home')} className={`flex flex-col items-center p-2 rounded-xl w-16 ${currentView === 'home' ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:bg-gray-50'}`}>
        <Home size={22} />
        <span className="text-[10px] mt-1 font-medium">Eksplor</span>
      </button>
      <button onClick={() => navigateTo('my-tickets')} className={`flex flex-col items-center p-2 rounded-xl w-16 ${currentView === 'my-tickets' ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:bg-gray-50'}`}>
        <Ticket size={22} />
        <span className="text-[10px] mt-1 font-medium">Tiket</span>
      </button>
      <button onClick={() => navigateTo('profile')} className={`flex flex-col items-center p-2 rounded-xl w-16 ${currentView.includes('profile') ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:bg-gray-50'}`}>
        <User size={22} />
        <span className="text-[10px] mt-1 font-medium">Profil</span>
      </button>
    </div>
  );

  const ToastMessage = () => {
    if (!toast.show) return null;
    return (
      <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-in slide-in-from-top-5 w-[90%] max-w-sm ${toast.type === 'success' ? 'bg-gray-800 text-white' : 'bg-red-500 text-white'}`}>
        {toast.type === 'success' ? <CheckCircle size={20} className="text-green-400"/> : <XCircle size={20}/>}
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
    );
  };

  // --- VIEWS: AUTHENTICATION ---
  const LoginScreen = () => (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-6 relative">
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30 shadow-xl">
            <Ticket size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-white mb-2">Portal Event</h1>
          <p className="text-blue-100 text-sm">Satu Aplikasi, Semua Event Kampus</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-2xl">
          <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">Masuk ke Akun</h2>
          <form onSubmit={(e) => handleLoginSubmit(e, 'mahasiswa')} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 ml-1">Email / NIM</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                <input required name="email" type="email" placeholder="mahasiswa@kampus.ac.id" className="w-full bg-gray-50 p-3 pl-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 ml-1">Password</label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                <input required type="password" placeholder="••••••••" className="w-full bg-gray-50 p-3 pl-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
              </div>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-md shadow-blue-500/30">
              Masuk sebagai Mahasiswa
            </button>
            <button type="button" onClick={(e) => { e.preventDefault(); handleLoginSubmit({preventDefault:()=>{}, target:{email:{value:'panitia@kampus.ac.id'}}}, 'panitia') }} className="w-full bg-indigo-50 text-indigo-700 py-3.5 rounded-xl font-bold hover:bg-indigo-100 transition flex justify-center items-center gap-2">
              <ShieldCheck size={18} /> Masuk sebagai Panitia
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">Belum punya akun? <button onClick={() => navigateTo('register')} className="text-blue-600 font-bold hover:underline">Daftar sekarang</button></p>
          </div>
        </div>
      </div>
    </div>
  );

  const RegisterScreen = () => (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <TopBar title="Pendaftaran Akun" backView="login" />
      <div className="p-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Buat Akun Baru</h2>
          <p className="text-sm text-gray-500 mb-6">Lengkapi data dasar Anda untuk mendaftar event dan kepanitiaan.</p>
          
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Nama Lengkap</label>
              <input required name="name" type="text" placeholder="Budi Santoso" className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Nomor Induk Mahasiswa (NIM)</label>
              <input required name="nim" type="number" placeholder="12345678" className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Email Kampus</label>
              <input required name="email" type="email" placeholder="budi@kampus.ac.id" className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Password</label>
              <input required name="password" type="password" placeholder="Minimal 8 karakter" className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition mt-4 shadow-md">
              Daftar Sekarang
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  // --- VIEWS: MAHASISWA ---
  const HomeScreen = () => (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <div className="bg-blue-600 text-white p-6 pt-10 rounded-b-[2rem] shadow-md">
        <h1 className="text-2xl font-bold mb-1">Halo, {userProfile.name.split(' ')[0]} 👋</h1>
        <p className="text-blue-100 text-sm mb-6">Mau ikut event apa minggu ini?</p>
        <div className="relative">
          <input type="text" placeholder="Cari seminar, lomba, oprec..." className="w-full bg-white text-gray-800 p-3.5 pl-12 rounded-2xl shadow-lg focus:outline-none" />
          <Search className="absolute left-4 top-4 text-gray-400" size={20} />
        </div>
      </div>

      <div className="p-5 mt-2">
        <div className="flex justify-between items-end mb-4">
          <h2 className="font-bold text-lg text-gray-800">Katalog Event Terbaru</h2>
        </div>
        
        <div className="space-y-4">
          {events.map(event => (
            <div key={event.id} onClick={() => navigateTo('detail', event)} className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer active:scale-[0.98] transition-transform border border-gray-100 flex flex-col group">
              <div className="relative h-40 overflow-hidden">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg shadow-sm">
                  <span className={`text-xs font-bold ${event.type === 'event' ? 'text-blue-600' : 'text-purple-600'}`}>
                    {event.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-lg leading-tight mb-2">{event.title}</h3>
                <div className="flex flex-col gap-1.5 mb-4">
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <Calendar size={14} className="text-blue-500" /> {event.date} • {event.time}
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <MapPin size={14} className="text-blue-500" /> {event.location}
                  </div>
                </div>
                <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="font-extrabold text-blue-600 text-base">
                    {event.price === 0 ? 'GRATIS' : `Rp ${event.price.toLocaleString('id-ID')}`}
                  </span>
                  <div className="bg-gray-50 p-1.5 rounded-full">
                    <ArrowRight size={18} className="text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );

  const DetailScreen = () => {
    const isEvent = selectedItem?.type === 'event';
    const isApplied = myApplications.some(app => app.eventId === selectedItem?.id);

    return (
      <div className="pb-24 bg-gray-50 min-h-screen">
        <TopBar title="Detail Informasi" backView="home" />
        <div className="relative">
          <img src={selectedItem?.image} alt="Poster" className="w-full h-64 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        
        <div className="p-6 bg-white -mt-8 rounded-t-3xl relative z-10 shadow-sm min-h-[50vh]">
          <span className={`text-xs px-3 py-1 rounded-full font-bold inline-block mb-3 ${isEvent ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
            {selectedItem?.category}
          </span>
          <h1 className="text-2xl font-extrabold text-gray-800 mb-6 leading-tight">{selectedItem?.title}</h1>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-3 rounded-xl flex items-start gap-3 border border-gray-100">
              <div className="bg-white p-2 rounded-lg shadow-sm text-blue-500"><Calendar size={20} /></div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Tanggal</p>
                <p className="text-sm font-bold text-gray-800 leading-tight">{selectedItem?.date}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl flex items-start gap-3 border border-gray-100">
              <div className="bg-white p-2 rounded-lg shadow-sm text-blue-500"><MapPin size={20} /></div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Lokasi</p>
                <p className="text-sm font-bold text-gray-800 leading-tight truncate">{selectedItem?.location}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-2 text-lg">Deskripsi</h3>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
              {selectedItem?.description}
            </p>
          </div>

          {/* Progress Kuota */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-gray-600">Kuota Tersedia</span>
              <span className="font-bold text-gray-800">
                {isEvent ? selectedItem.quota - selectedItem.sold : selectedItem.quota - selectedItem.applied} / {selectedItem.quota}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${isEvent ? (selectedItem.sold/selectedItem.quota)*100 : (selectedItem.applied/selectedItem.quota)*100}%` }}></div>
            </div>
          </div>
        </div>

        {/* Floating Action Button Bottom */}
        <div className="fixed bottom-0 w-full max-w-md bg-white border-t p-4 flex justify-between items-center z-20 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]">
          <div>
            <p className="text-xs text-gray-500 font-medium">{isEvent ? 'Harga Tiket' : 'Biaya Pendaftaran'}</p>
            <p className="text-xl font-extrabold text-blue-600">{selectedItem?.price === 0 ? 'GRATIS' : `Rp ${selectedItem?.price.toLocaleString('id-ID')}`}</p>
          </div>
          
          {isEvent ? (
            <button 
              onClick={() => openModal('qris')}
              className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-md shadow-blue-500/30 flex items-center gap-2"
            >
              <Ticket size={18}/> Beli Tiket
            </button>
          ) : (
            <button 
              onClick={() => isApplied ? null : openModal('apply_oprec')}
              disabled={isApplied}
              className={`px-8 py-3.5 rounded-xl font-bold shadow-md transition flex items-center gap-2 ${isApplied ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-500/30'}`}
            >
              {isApplied ? <><CheckCircle size={18}/> Terdaftar</> : <><Briefcase size={18}/> Daftar Panitia</>}
            </button>
          )}
        </div>
      </div>
    );
  };

  const MyTicketsScreen = () => (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <TopBar title="Aktivitas Saya" />
      
      <div className="p-5 space-y-6">
        {/* Section Tiket */}
        <div>
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Ticket size={18} className="text-blue-600"/> E-Ticket Saya</h2>
          {myTickets.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-gray-300">
              <Ticket size={40} className="mx-auto mb-3 text-gray-300" />
              <p className="text-sm text-gray-500">Belum ada tiket event yang dibeli.</p>
              <button onClick={()=>navigateTo('home')} className="mt-3 text-blue-600 font-medium text-sm">Cari Event Sekarang</button>
            </div>
          ) : (
            <div className="space-y-3">
              {myTickets.map((ticket, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex">
                  <div className="w-3 bg-blue-500"></div>
                  <div className="p-4 flex-1 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-gray-800 leading-tight mb-1">{ticket.title}</h3>
                      <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Calendar size={12}/> {ticket.date}</p>
                      <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-md font-bold tracking-wide">LUNAS</span>
                    </div>
                    <div className="text-center pl-3 border-l border-gray-100">
                      <QrCode size={40} className="mx-auto text-gray-800 mb-1" />
                      <button onClick={()=>openModal('show_qr')} className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded">Tampilkan</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section Lamaran Panitia */}
        <div>
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Briefcase size={18} className="text-purple-600"/> Status Pendaftaran Panitia</h2>
          {myApplications.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-gray-300">
              <Briefcase size={40} className="mx-auto mb-3 text-gray-300" />
              <p className="text-sm text-gray-500">Belum mendaftar kepanitiaan apapun.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myApplications.map((app, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800 text-sm">{app.title}</h3>
                    <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider ${app.status === 'pending' ? 'bg-orange-100 text-orange-700' : app.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {app.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Divisi Pilihan: <strong className="text-gray-700">{app.division}</strong></p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
      <BottomNav />
    </div>
  );

  const ProfileScreen = () => (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <TopBar title="Profil Saya" />
      <div className="bg-blue-600 text-white p-6 rounded-b-[2rem] text-center shadow-md relative">
        <div className="w-24 h-24 bg-white rounded-full mx-auto mb-3 flex items-center justify-center border-4 border-blue-400 shadow-lg">
          <User size={48} className="text-blue-600" />
        </div>
        <h2 className="text-xl font-bold">{userProfile.name || 'Nama Belum Diatur'}</h2>
        <p className="text-blue-100 text-sm opacity-90">{userProfile.nim || 'NIM Kosong'}</p>
        <button onClick={() => navigateTo('profile-edit')} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition">
          <Edit3 size={20} />
        </button>
      </div>

      <div className="p-5 mt-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-4 border-b border-gray-50 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500"><Mail size={18}/></div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Email Kampus</p>
              <p className="text-sm font-semibold text-gray-800">{userProfile.email}</p>
            </div>
          </div>
          <div className="p-4 border-b border-gray-50 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500"><FileText size={18}/></div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Jurusan / Fakultas</p>
              <p className="text-sm font-semibold text-gray-800">{userProfile.jurusan || '-'}</p>
            </div>
          </div>
          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500"><Briefcase size={18}/></div>
            <div className="flex-1">
              <p className="text-xs text-gray-400 font-medium">Link CV / Portofolio</p>
              {userProfile.cvLink ? (
                 <a href="#" className="text-sm font-semibold text-blue-600 truncate block underline">{userProfile.cvLink}</a>
              ) : (
                <p className="text-sm font-semibold text-red-500">Belum diisi (Wajib untuk Oprec)</p>
              )}
            </div>
          </div>
        </div>

        <button onClick={handleLogout} className="w-full bg-red-50 text-red-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition">
          <LogOut size={20} /> Keluar Aplikasi
        </button>
      </div>
      <BottomNav />
    </div>
  );

  const ProfileEditScreen = () => (
    <div className="bg-gray-50 min-h-screen">
      <TopBar title="Edit Data Profil" backView="profile" />
      <div className="p-5">
        <div className="bg-blue-50 p-4 rounded-xl flex gap-3 items-start mb-6 border border-blue-100">
          <Info size={24} className="text-blue-500 flex-shrink-0" />
          <p className="text-xs text-blue-800 leading-relaxed">
            Data profil Anda digunakan untuk sistem <strong>One-Click Apply</strong>. Pastikan Link CV dan data diri valid agar panitia mudah menyeleksi lamaran Anda.
          </p>
        </div>

        <form onSubmit={handleUpdateProfile} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">Nama Lengkap</label>
            <input required name="name" defaultValue={userProfile.name} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">Jurusan / Program Studi</label>
            <input name="jurusan" defaultValue={userProfile.jurusan} placeholder="Misal: S1 Teknik Informatika" className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">Nomor WhatsApp</label>
            <input name="phone" defaultValue={userProfile.phone} placeholder="08123456789" className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">Link GDrive CV / Portofolio</label>
            <input name="cvLink" defaultValue={userProfile.cvLink} placeholder="https://drive.google.com/..." className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            <p className="text-[10px] text-gray-400 mt-1">Pastikan akses link diatur ke "Anyone with the link".</p>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl mt-4 hover:bg-blue-700 shadow-md">
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );

  // --- VIEWS: PANITIA ---
  const PanitiaDashboard = () => (
    <div className="bg-gray-50 min-h-screen pb-24">
      <TopBar title="Dashboard Organisasi" />
      
      <div className="p-5 space-y-6">
        {/* Header Org */}
        <div className="bg-indigo-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-indigo-200 text-sm">Login sebagai</p>
              <h2 className="text-xl font-bold">BEM Fakultas</h2>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <ShieldCheck size={28} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-indigo-500/50">
            <div>
               <p className="text-3xl font-extrabold">{events.length}</p>
               <p className="text-xs text-indigo-200">Event Aktif</p>
            </div>
            <div>
               <p className="text-3xl font-extrabold">{applicants.length}</p>
               <p className="text-xs text-indigo-200">Total Pendaftar</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wide">Aksi Cepat</h3>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => navigateTo('panitia-create')} className="bg-white border-2 border-indigo-100 text-indigo-700 p-4 rounded-2xl shadow-sm flex flex-col items-center justify-center gap-2 hover:bg-indigo-50 hover:border-indigo-300 transition group">
              <div className="bg-indigo-100 p-2 rounded-full group-hover:scale-110 transition"><PlusCircle size={24} /></div>
              <span className="font-bold text-sm">Buat Baru</span>
            </button>
            <button onClick={() => navigateTo('panitia-scan')} className="bg-white border-2 border-indigo-100 text-indigo-700 p-4 rounded-2xl shadow-sm flex flex-col items-center justify-center gap-2 hover:bg-indigo-50 hover:border-indigo-300 transition group">
              <div className="bg-indigo-100 p-2 rounded-full group-hover:scale-110 transition"><Camera size={24} /></div>
              <span className="font-bold text-sm">Scan Tiket</span>
            </button>
          </div>
        </div>

        {/* Manage Applicants Section */}
        <div>
          <div className="flex justify-between items-end mb-3">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Kelola Pendaftar Oprec</h3>
            <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2 py-1 rounded">Lihat Semua</span>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y overflow-hidden">
            {applicants.map(app => (
              <div key={app.id} className="p-4 hover:bg-gray-50 transition">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{app.name}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">{app.jurusan || app.nim} • Div. <strong className="text-indigo-600">{app.division}</strong></p>
                  </div>
                  <button onClick={(e)=>{e.preventDefault(); openModal('view_cv', app)}} className="text-[10px] bg-blue-50 text-blue-600 font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-blue-100 transition">
                    <FileText size={12}/> Lihat Profil
                  </button>
                </div>
                
                {app.status === 'pending' ? (
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => {
                      setApplicants(applicants.map(a => a.id === app.id ? { ...a, status: 'rejected' } : a));
                      showToast('Pendaftar ditolak', 'success');
                    }} className="flex-1 py-2 text-xs font-bold bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition">Tolak</button>
                    <button onClick={() => {
                      setApplicants(applicants.map(a => a.id === app.id ? { ...a, status: 'approved' } : a));
                      showToast('Pendaftar diterima', 'success');
                    }} className="flex-1 py-2 text-xs font-bold bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition">Terima</button>
                  </div>
                ) : (
                  <div className={`mt-2 py-1.5 text-center text-xs font-bold rounded-lg ${app.status === 'approved' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {app.status === 'approved' ? 'Telah Diterima' : 'Telah Ditolak'}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Panitia Bottom Nav */}
      <div className="bg-white border-t flex justify-around p-2 pb-safe fixed bottom-0 w-full max-w-md z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button onClick={() => navigateTo('panitia-dashboard')} className={`flex flex-col items-center p-2 rounded-xl w-16 ${currentView === 'panitia-dashboard' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400'}`}>
          <BarChart3 size={22} />
          <span className="text-[10px] mt-1 font-medium">Kelola</span>
        </button>
        <button onClick={() => navigateTo('panitia-scan')} className={`flex flex-col items-center p-2 rounded-xl w-16 ${currentView === 'panitia-scan' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400'}`}>
          <QrCode size={22} />
          <span className="text-[10px] mt-1 font-medium">Scan</span>
        </button>
        <button onClick={handleLogout} className="flex flex-col items-center p-2 rounded-xl w-16 text-red-400 hover:bg-red-50">
          <LogOut size={22} />
          <span className="text-[10px] mt-1 font-medium">Keluar</span>
        </button>
      </div>
    </div>
  );

  const CreateEventScreen = () => {
    const [formType, setFormType] = useState('event');
    const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
    const formRef = useRef(null);

    // ✨ Fitur 1: AI Auto-Generate Deskripsi Event
    const handleAIGenerateDesc = async (e) => {
      e.preventDefault();
      if (!formRef.current) return;
      
      const title = formRef.current.title.value;
      const date = formRef.current.date.value;
      const location = formRef.current.location.value;

      if (!title) {
        showToast('Mohon isi Judul Event terlebih dahulu!', 'error');
        return;
      }

      setIsGeneratingDesc(true);
      const prompt = `Kamu adalah copywriter profesional untuk acara kampus. Buatkan deskripsi promosi yang sangat menarik, persuasif, dan energik dalam bahasa Indonesia untuk acara kampus berikut:
      Judul Kegiatan: ${title}
      Kategori: ${formType === 'event' ? 'Acara/Seminar/Hiburan' : 'Open Recruitment Panitia Mahasiswa'}
      Tanggal: ${date || 'Segera hadir'}
      Lokasi: ${location || 'Diinfokan menyusul'}
      
      Aturan:
      1. Buat maksimal 2 paragraf singkat.
      2. Jangan menggunakan salam pembuka (seperti Halo!) atau penutup. Langsung ke inti daya tarik.
      3. Fokuskan pada benefit apa yang akan didapatkan peserta/pendaftar (pengalaman, sertifikat, relasi, dll).`;

      try {
        const aiResponse = await callGeminiAPI(prompt);
        if (formRef.current && formRef.current.description) {
          formRef.current.description.value = aiResponse;
        }
        showToast('Deskripsi berhasil di-generate AI!', 'success');
      } catch (error) {
        console.error(error);
        showToast('Gagal menghubungi AI. Coba lagi nanti.', 'error');
      } finally {
        setIsGeneratingDesc(false);
      }
    };

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <TopBar title="Buat Publikasi Baru" backView="panitia-dashboard" />
        <div className="p-5">
          <form ref={formRef} onSubmit={handleCreateEvent} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-5">
            
            {/* Tipe Publikasi */}
            <div>
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block mb-2">Jenis Publikasi</label>
              <div className="grid grid-cols-2 gap-3">
                <div 
                  onClick={() => setFormType('event')}
                  className={`border-2 p-3 rounded-xl text-center cursor-pointer transition ${formType === 'event' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-500'}`}
                >
                  <Ticket className="mx-auto mb-1" size={20}/>
                  <span className="text-xs font-bold">Acara/Tiket</span>
                </div>
                <div 
                  onClick={() => setFormType('oprec')}
                  className={`border-2 p-3 rounded-xl text-center cursor-pointer transition ${formType === 'oprec' ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-500'}`}
                >
                  <Briefcase className="mx-auto mb-1" size={20}/>
                  <span className="text-xs font-bold">Oprec Panitia</span>
                </div>
              </div>
              <input type="hidden" name="type" value={formType} />
            </div>

            <hr className="border-gray-100"/>

            {/* Form Fields Dasar */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Judul {formType === 'event' ? 'Acara' : 'Oprec'}</label>
                <input required name="title" placeholder={formType === 'event' ? "Cth: Seminar Nasional..." : "Cth: Oprec BEM 2026..."} className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1">Tanggal</label>
                  <input required name="date" type="date" className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl text-sm outline-none" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1">Jam</label>
                  <input required name="time" type="time" className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl text-sm outline-none" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Lokasi (atau Link Online)</label>
                <input required name="location" placeholder="Auditorium..." className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none" />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-gray-600 block">Deskripsi Lengkap</label>
                  {/* TOMBOL AI GENERATE DESKRIPSI */}
                  <button 
                    type="button" 
                    onClick={handleAIGenerateDesc} 
                    disabled={isGeneratingDesc}
                    className="text-[10px] bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1.5 rounded-lg font-bold shadow-md hover:opacity-90 flex items-center gap-1 transition-all disabled:opacity-50"
                  >
                    {isGeneratingDesc ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />} 
                    {isGeneratingDesc ? 'Menulis...' : '✨ AI Auto-Write'}
                  </button>
                </div>
                <textarea required name="description" rows="4" placeholder="Jelaskan detail kegiatan atau gunakan tombol AI di atas..." className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none text-sm leading-relaxed"></textarea>
              </div>
            </div>

            <hr className="border-gray-100"/>

            {/* Kondisional Form */}
            <div className="space-y-4">
              {formType === 'event' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Harga Tiket (Rp)</label>
                    <input required name="price" type="number" placeholder="0 jika gratis" className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Kuota Peserta</label>
                    <input required name="quota" type="number" placeholder="Misal: 100" className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none" />
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Target Kuota Panitia</label>
                    <input required name="quota" type="number" placeholder="Misal: 50 orang" className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Daftar Divisi (Pisahkan dengan koma)</label>
                    <input required name="divisions" placeholder="Acara, Humas, Pubdok, Logistik" className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none" />
                    <p className="text-[10px] text-gray-400 mt-1">Ini akan muncul sebagai pilihan saat mahasiswa mendaftar.</p>
                  </div>
                </>
              )}

              {/* Upload Poster Mock */}
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Upload Poster Banner</label>
                <div className="border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center rounded-xl text-gray-500 hover:bg-gray-100 cursor-pointer transition">
                  <Camera size={28} className="mx-auto mb-2 text-indigo-400" />
                  <span className="text-sm font-medium text-indigo-600">Pilih Gambar Poster</span>
                  <p className="text-[10px] mt-1">Rekomendasi rasio 16:9</p>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl mt-6 shadow-md shadow-indigo-500/30 hover:bg-indigo-700 transition">
              Publikasikan {formType === 'event' ? 'Acara' : 'Oprec'}
            </button>
          </form>
        </div>
      </div>
    );
  };

  const ScannerScreen = () => (
    <div className="bg-black min-h-screen flex flex-col relative">
      <TopBar title="Scan QR Check-In" backView="panitia-dashboard" />
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Fake Camera View Feed */}
        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
            <p className="text-gray-700 font-mono text-xs opacity-50 absolute">CAMERA FEED SIMULATION</p>
        </div>
        
        {/* Scanner Overlay UI */}
        <div className="relative w-64 h-64 z-10">
          <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-indigo-500 rounded-tl-lg"></div>
          <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-indigo-500 rounded-tr-lg"></div>
          <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-indigo-500 rounded-bl-lg"></div>
          <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-indigo-500 rounded-br-lg"></div>
          
          {/* Scanning Line Animation */}
          <div className="w-full h-1 bg-indigo-500 absolute top-1/2 left-0 shadow-[0_0_10px_rgba(99,102,241,0.8)] animate-pulse"></div>
        </div>
        <p className="absolute bottom-32 text-white text-sm font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">Arahkan QR Tiket ke kotak</p>
      </div>
      
      <div className="bg-white p-6 rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.1)] z-20">
        <h3 className="font-bold text-center text-gray-800 mb-4">Simulasi Hasil Scan</h3>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => openModal('scan_result', { status: 'success', name: 'Budi Santoso', ticket: 'VIP - Konser Puncak' })} className="w-full bg-green-100 text-green-700 py-3 rounded-xl font-bold hover:bg-green-200 transition">
            Scan Valid
          </button>
          <button onClick={() => openModal('scan_result', { status: 'failed', reason: 'QR Code sudah pernah digunakan / Invalid' })} className="w-full bg-red-100 text-red-700 py-3 rounded-xl font-bold hover:bg-red-200 transition">
            Scan Invalid
          </button>
        </div>
      </div>
    </div>
  );

  // --- MODALS SYSTEM DENGAN AI ---
  const DynamicModal = () => {
    // State lokal untuk AI Analysis di dalam View CV Modal
    const [aiAnalysis, setAiAnalysis] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    useEffect(() => {
      if (!showModal) {
        setAiAnalysis("");
        setIsAnalyzing(false);
      }
    }, [showModal]);

    if (!showModal) return null;
    const { type, payload } = modalData;

    // ✨ Fitur 2: AI HR Assistant untuk Menganalisis Potensi Pelamar
    const handleAIAnalyzeApplicant = async () => {
      setIsAnalyzing(true);
      const targetEvent = events.find(e => e.id === payload.eventId) || { title: 'Kepanitiaan Kampus' };
      
      const prompt = `Kamu adalah HR Manager untuk acara kepanitiaan kampus. Berikan penilaian/analisis prospek dan 1 rekomendasi pertanyaan interview singkat untuk kandidat berikut:
      Nama: ${payload.name}
      Jurusan: ${payload.jurusan || 'Tidak diketahui'}
      Mendaftar sebagai Divisi: ${payload.division}
      Untuk Acara: ${targetEvent.title}
      
      Aturan:
      1. Berikan jawaban super singkat (maksimal 3 kalimat).
      2. Jangan menggunakan poin-poin panjang.
      3. Format: "[Komentar analisis]. Pertanyaan: [Saran Pertanyaan]".
      4. Gunakan bahasa Indonesia kasual yang profesional.`;

      try {
        const response = await callGeminiAPI(prompt);
        setAiAnalysis(response);
      } catch (err) {
        setAiAnalysis("Maaf, gagal memuat analisis AI.");
      } finally {
        setIsAnalyzing(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm transition-opacity">
        <div className="bg-white w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl relative animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh]">
          
          <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-100 p-1 rounded-full"><XCircle size={20}/></button>

          {type === 'qris' && (
            <>
              <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"><CreditCard size={24}/></div>
              <h3 className="text-lg font-bold mb-1 text-gray-800">Pembayaran QRIS</h3>
              <p className="text-xs text-gray-500 mb-4">Total Tagihan: <strong className="text-blue-600 text-sm">Rp {selectedItem?.price.toLocaleString('id-ID')}</strong></p>
              
              <div className="bg-white w-48 h-48 mx-auto flex items-center justify-center rounded-2xl mb-4 border shadow-sm relative overflow-hidden">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR Mock" className="w-3/4 opacity-80" />
                 <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]"></div>
              </div>
              <p className="text-[10px] text-gray-400 mb-4">Gunakan M-Banking atau E-Wallet (Gopay, OVO, ShopeePay)</p>
              
              <button onClick={handleConfirmPayment} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold shadow-md shadow-blue-500/30 hover:bg-blue-700">Simulasi Bayar Selesai</button>
            </>
          )}

          {type === 'apply_oprec' && (
            <div className="text-left">
              <h3 className="text-lg font-bold mb-2 text-gray-800">One-Click Apply</h3>
              <p className="text-xs text-gray-500 mb-4 border-b pb-4">Data profil berikut akan dikirimkan ke panitia:</p>
              
              <div className="bg-gray-50 p-3 rounded-xl mb-4 space-y-2 border border-gray-100">
                <p className="text-xs"><span className="text-gray-400 w-16 inline-block">Nama</span> : <strong className="text-gray-700">{userProfile.name}</strong></p>
                <p className="text-xs"><span className="text-gray-400 w-16 inline-block">Jurusan</span> : <strong className="text-gray-700">{userProfile.jurusan || '-'}</strong></p>
                <p className="text-xs flex"><span className="text-gray-400 w-16 inline-block shrink-0">Link CV</span> : <span className={`truncate ${userProfile.cvLink ? 'text-blue-600' : 'text-red-500 font-bold'}`}>{userProfile.cvLink || 'BELUM DIISI'}</span></p>
              </div>

              {!userProfile.cvLink && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs mb-4 flex gap-2">
                  <Info size={16} className="shrink-0"/>
                  Anda belum mengisi Link CV di profil. Panitia mungkin akan menolak lamaran Anda.
                </div>
              )}

              <form onSubmit={(e) => { e.preventDefault(); handleSubmitApplication(e.target.division.value); }}>
                <label className="text-xs font-bold text-gray-700 block mb-2">Pilih Divisi yang Dilamar:</label>
                <select required name="division" className="w-full bg-white border border-gray-200 p-3 rounded-xl mb-6 text-sm outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="">-- Pilih Divisi --</option>
                  {selectedItem?.divisions?.map((div, i) => <option key={i} value={div}>{div}</option>)}
                </select>
                <button type="submit" className="w-full bg-purple-600 text-white py-3.5 rounded-xl font-bold shadow-md shadow-purple-500/30 hover:bg-purple-700">Kirim Lamaran</button>
              </form>
            </div>
          )}

          {type === 'apply_success' && (
            <>
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-green-50">
                <CheckCircle size={40} className="text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Lamaran Terkirim!</h3>
              <p className="text-sm text-gray-500 mb-6">Berkas profil Anda berhasil masuk ke database panitia. Cek status berkala di menu Tiket/Aktivitas.</p>
              <button onClick={() => { closeModal(); navigateTo('home'); }} className="w-full bg-gray-100 text-gray-800 py-3.5 rounded-xl font-bold hover:bg-gray-200">Kembali Eksplor</button>
            </>
          )}

          {type === 'show_qr' && (
            <>
              <h3 className="text-lg font-bold mb-4 text-gray-800">E-Ticket Anda</h3>
              <div className="bg-white border-2 border-gray-800 w-56 h-56 mx-auto flex items-center justify-center rounded-2xl mb-4">
                 <QrCode size={160} className="text-gray-800"/>
              </div>
              <p className="text-sm font-bold text-gray-700">{userProfile.name}</p>
              <p className="text-xs text-gray-500 mb-4">{userProfile.nim}</p>
              <p className="text-xs bg-yellow-50 text-yellow-700 p-2 rounded-lg inline-block">Tunjukkan QR ini ke panitia saat pintu masuk acara.</p>
            </>
          )}

          {type === 'scan_result' && payload?.status === 'success' && (
            <>
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-green-50 animate-bounce">
                <CheckCircle size={40} className="text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-1 text-green-600">TIKET VALID!</h3>
              <div className="bg-gray-50 p-4 rounded-xl mt-4 mb-6 border border-gray-100 text-left">
                <p className="text-xs text-gray-500">Nama Peserta</p>
                <p className="font-bold text-gray-800 mb-2">{payload.name}</p>
                <p className="text-xs text-gray-500">Jenis Tiket</p>
                <p className="font-bold text-gray-800">{payload.ticket}</p>
              </div>
              <button onClick={closeModal} className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-md">Scan Tiket Berikutnya</button>
            </>
          )}

          {type === 'scan_result' && payload?.status === 'failed' && (
            <>
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-red-50">
                <XCircle size={40} className="text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-red-600">TIKET DITOLAK</h3>
              <p className="text-sm font-medium text-gray-700 mb-6 bg-red-50 p-3 rounded-lg border border-red-100">{payload.reason}</p>
              <button onClick={closeModal} className="w-full bg-gray-100 text-gray-800 py-3.5 rounded-xl font-bold hover:bg-gray-200">Tutup</button>
            </>
          )}

          {type === 'view_cv' && (
            <div className="text-left mt-2">
              <h3 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">Detail Pelamar</h3>
              
              {/* TOMBOL AI ANALYZER */}
              <button 
                onClick={handleAIAnalyzeApplicant}
                disabled={isAnalyzing}
                className="w-full bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 text-purple-700 py-2.5 rounded-xl font-bold text-sm mb-4 hover:shadow-md transition flex items-center justify-center gap-2"
              >
                {isAnalyzing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                {isAnalyzing ? 'Menganalisis profil...' : '✨ Analisis Potensi Pelamar dengan AI'}
              </button>

              {aiAnalysis && (
                <div className="bg-purple-600 text-white p-4 rounded-xl mb-4 text-xs leading-relaxed shadow-inner animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center gap-1 mb-2 font-bold opacity-80 border-b border-purple-400 pb-1">
                    <Sparkles size={12}/> Gemini HR Insight
                  </div>
                  {aiAnalysis}
                </div>
              )}

              <div className="space-y-3 mb-2">
                <div>
                  <p className="text-xs text-gray-500">Nama & NIM</p>
                  <p className="font-semibold text-sm text-gray-800">{payload?.name} ({payload?.nim})</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Jurusan</p>
                  <p className="font-semibold text-sm text-gray-800">{payload?.jurusan || '-'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Pilihan Divisi</p>
                  <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded font-bold">{payload?.division}</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Tautan Portofolio / CV</p>
                  <a href="#" className="flex items-center gap-2 text-sm text-blue-600 underline bg-blue-50 p-3 rounded-xl border border-blue-100 hover:bg-blue-100 transition">
                    <FileText size={16}/> {payload?.cv || 'Tidak melampirkan link'}
                  </a>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    );
  };

  // --- RENDER ROUTER LOGIC ---
  return (
    <div className="flex justify-center bg-gray-900 min-h-screen font-sans selection:bg-blue-200">
      {/* Mobile Device Container Simulation */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative overflow-x-hidden">
        
        {/* Router Sederhana */}
        {currentView === 'login' && <LoginScreen />}
        {currentView === 'register' && <RegisterScreen />}
        
        {/* Mahasiswa Routes */}
        {currentView === 'home' && <HomeScreen />}
        {currentView === 'detail' && <DetailScreen />}
        {currentView === 'my-tickets' && <MyTicketsScreen />}
        {currentView === 'profile' && <ProfileScreen />}
        {currentView === 'profile-edit' && <ProfileEditScreen />}
        
        {/* Panitia Routes */}
        {currentView === 'panitia-dashboard' && <PanitiaDashboard />}
        {currentView === 'panitia-create' && <CreateEventScreen />}
        {currentView === 'panitia-scan' && <ScannerScreen />}

        {/* Global Components */}
        <DynamicModal />
        <ToastMessage />

      </div>
    </div>
  );
}