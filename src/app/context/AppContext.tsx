import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode, Dispatch, SetStateAction } from 'react';

// ─── TYPES ────────────────────────────────────────────────────────
export interface EventItem {
  id: number;
  title: string;
  type: 'event' | 'oprec';
  category: string;
  date: string;
  time: string;
  location: string;
  price: number;
  image: string;
  quota: number;
  sold?: number;
  applied?: number;
  description: string;
  divisions?: string[];
}

export interface Applicant {
  id: number;
  eventId: number;
  name: string;
  nim: string;
  jurusan: string;
  division: string;
  status: 'pending' | 'approved' | 'rejected';
  cv: string;
}

export interface UserProfile {
  name: string;
  nim: string;
  email: string;
  jurusan: string;
  cvLink: string;
  phone: string;
}

export interface MyApplication {
  eventId: number;
  title: string;
  division: string;
  status: string;
  applicantId: number;
}

export interface NotifItem {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'ticket' | 'application' | 'event' | 'system';
}

export type ViewType =
  | 'login' | 'register'
  | 'home' | 'detail' | 'my-tickets' | 'profile' | 'profile-edit' | 'notifications'
  | 'panitia-dashboard' | 'panitia-create' | 'panitia-scan';

export interface ModalState { type: string; payload: any }
export interface ToastState { show: boolean; message: string; type: 'success' | 'error' }

export type MyTicket = EventItem & { purchaseDate: string };

interface AppContextType {
  currentUser: { id: number; email: string } | null;
  userRole: 'mahasiswa' | 'panitia' | null;
  currentView: ViewType;
  selectedItem: EventItem | null;
  events: EventItem[];
  applicants: Applicant[];
  myTickets: MyTicket[];
  myApplications: MyApplication[];
  userProfile: UserProfile;
  showModal: boolean;
  modalData: ModalState;
  toast: ToastState;
  wishlist: number[];
  notifications: NotifItem[];
  unreadNotifCount: number;
  navigateTo: (view: ViewType, item?: EventItem | null) => void;
  showToastMsg: (message: string, type?: 'success' | 'error') => void;
  openModal: (type: string, payload?: any) => void;
  closeModal: () => void;
  handleLoginSubmit: (email: string, role: 'mahasiswa' | 'panitia') => void;
  handleRegisterSubmit: (data: { name: string; nim: string; email: string; jurusan: string }) => void;
  handleLogout: () => void;
  handleUpdateProfile: (data: Partial<UserProfile>) => void;
  handleConfirmPayment: () => void;
  handleSubmitApplication: (division: string) => void;
  handleCreateEvent: (data: any) => void;
  handleApproveApplicant: (id: number) => void;
  handleRejectApplicant: (id: number) => void;
  handleDeleteEvent: (id: number) => void;
  toggleWishlist: (id: number) => void;
  markAllNotifsRead: () => void;
  setApplicants: Dispatch<SetStateAction<Applicant[]>>;
  setEvents: Dispatch<SetStateAction<EventItem[]>>;
}

// ─── INITIAL DATA ─────────────────────────────────────────────────
export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Oprec Panitia SPIN ETAM 2026',
    type: 'oprec',
    category: 'Kepanitiaan',
    date: 'Tutup: 5 Jun 2026',
    time: '23:59 WIB',
    location: 'Online / Sekretariat SPIN',
    price: 0,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
    quota: 60,
    applied: 47,
    divisions: ['Acara', 'Humas & Eksternal', 'Publikasi & Dokumentasi', 'Logistik', 'Dana & Usaha', 'Keamanan'],
    description: 'SPIN ETAM kembali membuka Open Recruitment untuk Panitia Inti periode 2026! Bergabunglah bersama kami dan jadilah bagian dari organisasi mahasiswa terdepan di kampus. Kami mencari individu yang penuh semangat, bertanggung jawab, dan siap berkontribusi nyata. Daftarkan dirimu sekarang sebelum kuota habis!',
  },
  {
    id: 2,
    title: 'Talkshow Guest Star Special Dies Natalis INFINITE',
    type: 'event',
    category: 'Talkshow',
    date: '22 Jun 2026',
    time: '13:00 WIB',
    location: 'Ballroom Gedung Serba Guna Lt. 3',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800',
    quota: 300,
    sold: 241,
    description: 'Rayakan Dies Natalis INFINITE bersama kami dalam sebuah Talkshow eksklusif yang menghadirkan bintang tamu spesial dari industri kreatif dan teknologi nasional. Sesi inspiratif, sesi tanya jawab interaktif, dan momen networking tak terlupakan menantimu. Dresscode: Smart Casual. Sertifikat dan goodie bag tersedia untuk semua peserta.',
  },
  {
    id: 3,
    title: 'Oprec Volunteer Pengabdian Masyarakat 2026',
    type: 'oprec',
    category: 'Sosial',
    date: 'Tutup: 8 Jun 2026',
    time: '23:59 WIB',
    location: 'Online',
    price: 0,
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=800',
    quota: 80,
    applied: 53,
    divisions: ['Koordinator Lapangan', 'Pendidikan & Literasi', 'Kesehatan Masyarakat', 'Lingkungan Hidup', 'Publikasi & Dokumentasi'],
    description: 'Jadilah agen perubahan nyata! Program Pengabdian Masyarakat 2026 membuka kesempatan bagi mahasiswa yang ingin berkontribusi langsung kepada masyarakat. Kegiatan berlangsung selama 3 hari di desa binaan kampus. Peserta mendapatkan sertifikat jam pengabdian, konsumsi, dan akomodasi selama kegiatan.',
  },
  {
    id: 4,
    title: 'Workshop UI/UX Design Bootcamp',
    type: 'event',
    category: 'Workshop',
    date: '18 Jun 2026',
    time: '08:00 WIB',
    location: 'Lab Komputer Gedung A Lantai 2',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800',
    quota: 40,
    sold: 38,
    description: 'Bootcamp intensif selama satu hari penuh bersama praktisi UI/UX dari perusahaan teknologi terkemuka. Pelajari Figma dari dasar hingga mahir, prinsip desain yang baik, dan cara membangun portofolio desain yang menarik rekruter. Peserta membawa laptop sendiri. Materi, e-sertifikat, dan akses ke template premium sudah termasuk.',
  },
  {
    id: 5,
    title: 'Konser Puncak Dies Natalis INFINITE',
    type: 'event',
    category: 'Hiburan',
    date: '28 Jun 2026',
    time: '18:30 WIB',
    location: 'Lapangan Utama Kampus',
    price: 75000,
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800',
    quota: 1500,
    sold: 1102,
    description: 'Puncak perayaan Dies Natalis INFINITE hadir dengan konser musik besar yang menampilkan artis-artis ibukota. Satu malam penuh cahaya, musik, dan kebersamaan yang akan selalu kamu kenang. Tersedia 3 kelas tiket: VVIP (termasuk meet & greet), VIP, dan Reguler. Pintu dibuka pukul 17.00 WIB.',
  },
  {
    id: 6,
    title: 'Oprec Panitia Pensi Akbar 2026',
    type: 'oprec',
    category: 'Kepanitiaan',
    date: 'Tutup: 12 Jun 2026',
    time: '23:59 WIB',
    location: 'Online',
    price: 0,
    image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800',
    quota: 70,
    applied: 55,
    divisions: ['Acara', 'Humas', 'Publikasi & Dokumentasi', 'Logistik', 'Konsumsi', 'Dana & Usaha', 'Keamanan'],
    description: 'Pensi Akbar adalah pentas seni terbesar dan paling ditunggu-tunggu setiap tahunnya. Bergabunglah sebagai panitia dan jadilah orang di balik layar yang mewujudkan momen bersejarah ini! Kami butuh individu-individu kreatif, passionate, dan berdedikasi tinggi. Seluruh panitia akan mendapatkan kaos panitia, konsumsi, dan sertifikat.',
  },
  {
    id: 7,
    title: 'Seminar Nasional Inovasi Teknologi',
    type: 'event',
    category: 'Seminar',
    date: '25 Jun 2026',
    time: '09:00 WIB',
    location: 'Auditorium Kampus Pusat',
    price: 50000,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    quota: 250,
    sold: 178,
    description: 'Seminar Nasional menghadirkan 5 pembicara dari perusahaan teknologi Fortune 500 dan startup unicorn Indonesia. Tema tahun ini: "Bridging Innovation: From Campus to Industry". Dapatkan insight terkini tentang transformasi digital, peluang karir, dan bagaimana mahasiswa bisa berinovasi dari sekarang. Sertifikat nasional dan networking session tersedia.',
  },
  {
    id: 8,
    title: 'Oprec Staff Humas BEM Fakultas',
    type: 'oprec',
    category: 'Organisasi',
    date: 'Tutup: 3 Jun 2026',
    time: '23:59 WIB',
    location: 'Online / Sekretariat BEM',
    price: 0,
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800',
    quota: 25,
    applied: 20,
    divisions: ['Media Sosial', 'Desain Grafis', 'Konten & Copywriting', 'Hubungan Eksternal'],
    description: 'BEM Fakultas membuka lowongan untuk Staff Humas periode 2026/2027. Kamu yang aktif di media sosial, punya jiwa kreatif, dan ingin membangun personal branding lewat organisasi? Ini kesempatanmu! Proses seleksi: seleksi berkas → wawancara → magang percobaan 2 minggu.',
  },
  {
    id: 9,
    title: 'Pelatihan Public Speaking & MC',
    type: 'event',
    category: 'Pelatihan',
    date: '14 Jun 2026',
    time: '09:00 WIB',
    location: 'Ruang Seminar B2, Gedung Kuliah Bersama',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&q=80&w=800',
    quota: 60,
    sold: 44,
    description: 'Tingkatkan kemampuan berbicara di depan umum dan pelajari teknik MC profesional bersama trainer berpengalaman. Materi meliputi: manajemen grogi, intonasi & diksi, teknik improvisasi, dan simulasi langsung menjadi MC acara. Cocok untuk mahasiswa yang ingin berkarir di bidang event, broadcasting, dan komunikasi.',
  },
  {
    id: 10,
    title: 'Competition: Hackathon Sosial 24 Jam',
    type: 'event',
    category: 'Kompetisi',
    date: '20–21 Jun 2026',
    time: '08:00 WIB',
    location: 'Coworking Space Kampus (Gedung Innovation Hub)',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
    quota: 120,
    sold: 96,
    description: 'Hackathon 24 jam dengan tema "Tech for Social Impact". Bentuk tim 3–5 orang dan ciptakan solusi teknologi untuk masalah sosial nyata di sekitarmu. Total hadiah Rp 15.000.000 + kesempatan pitching ke investor. Peserta mendapatkan makan, snack, dan fasilitas selama 24 jam penuh. Pendaftaran per tim.',
  },
];

const INITIAL_APPLICANTS: Applicant[] = [
  // Oprec SPIN ETAM (id: 1)
  { id: 101, eventId: 1, name: 'Rizky Pratama', nim: '22081001', jurusan: 'Teknik Informatika', division: 'Acara', status: 'pending', cv: 'drive.google.com/rizky-cv' },
  { id: 102, eventId: 1, name: 'Nabila Aulia', nim: '22081042', jurusan: 'Ilmu Komunikasi', division: 'Humas & Eksternal', status: 'approved', cv: 'drive.google.com/nabila-cv' },
  { id: 103, eventId: 1, name: 'Fajar Nugroho', nim: '22081019', jurusan: 'Desain Komunikasi Visual', division: 'Publikasi & Dokumentasi', status: 'pending', cv: 'drive.google.com/fajar-cv' },
  { id: 104, eventId: 1, name: 'Laila Rahmawati', nim: '22081055', jurusan: 'Manajemen', division: 'Dana & Usaha', status: 'rejected', cv: 'drive.google.com/laila-cv' },
  // Oprec Volunteer Pengmas (id: 3)
  { id: 105, eventId: 3, name: 'Budi Santoso', nim: '21071338', jurusan: 'Kesehatan Masyarakat', division: 'Kesehatan Masyarakat', status: 'approved', cv: 'drive.google.com/budi-cv' },
  { id: 106, eventId: 3, name: 'Siti Aminah', nim: '22082210', jurusan: 'Pendidikan Bahasa Indonesia', division: 'Pendidikan & Literasi', status: 'pending', cv: 'drive.google.com/siti-cv' },
  { id: 107, eventId: 3, name: 'Andi Wijaya', nim: '21071504', jurusan: 'Teknik Lingkungan', division: 'Lingkungan Hidup', status: 'pending', cv: 'drive.google.com/andi-cv' },
  // Oprec Pensi Akbar (id: 6)
  { id: 108, eventId: 6, name: 'Dimas Ardiansyah', nim: '22083301', jurusan: 'Seni Rupa', division: 'Acara', status: 'pending', cv: 'drive.google.com/dimas-cv' },
  { id: 109, eventId: 6, name: 'Putri Handayani', nim: '22083418', jurusan: 'Ilmu Komunikasi', division: 'Publikasi & Dokumentasi', status: 'approved', cv: 'drive.google.com/putri-cv' },
  // Oprec Humas BEM (id: 8)
  { id: 110, eventId: 8, name: 'Yoga Pratama', nim: '22084122', jurusan: 'Desain Komunikasi Visual', division: 'Desain Grafis', status: 'pending', cv: 'drive.google.com/yoga-cv' },
  { id: 111, eventId: 8, name: 'Anggi Setiawan', nim: '21073905', jurusan: 'Ilmu Komunikasi', division: 'Konten & Copywriting', status: 'approved', cv: 'drive.google.com/anggi-cv' },
];

const INITIAL_NOTIFS: NotifItem[] = [
  {
    id: 1,
    title: 'Selamat datang di Portal Event!',
    message: 'Temukan semua event dan oprec kepanitiaan kampus favoritmu di satu tempat.',
    time: '1 jam lalu',
    read: false,
    type: 'system',
  },
  {
    id: 2,
    title: 'Oprec SPIN ETAM Segera Tutup',
    message: 'Sisa 2 hari pendaftaran Oprec Panitia SPIN ETAM 2026. Jangan sampai ketinggalan!',
    time: '2 jam lalu',
    read: false,
    type: 'application',
  },
  {
    id: 3,
    title: 'Event Baru: Talkshow Dies Natalis INFINITE',
    message: 'Talkshow Guest Star Special Dies Natalis INFINITE telah dibuka. Tiket terbatas!',
    time: '5 jam lalu',
    read: false,
    type: 'event',
  },
  {
    id: 4,
    title: 'Workshop UI/UX Hampir Penuh',
    message: 'Hanya tersisa 2 slot tiket Workshop UI/UX Design Bootcamp. Segera amankan tiketmu!',
    time: '1 hari lalu',
    read: true,
    type: 'event',
  },
  {
    id: 5,
    title: 'Oprec Volunteer Pengmas Dibuka',
    message: 'Program Pengabdian Masyarakat 2026 membuka pendaftaran volunteer. Yuk ikut berkontribusi!',
    time: '2 hari lalu',
    read: true,
    type: 'application',
  },
  {
    id: 6,
    title: 'Hackathon Sosial 24 Jam',
    message: 'Kompetisi Hackathon Sosial 24 Jam kini tersedia. Bentuk timmu dan menangkan total hadiah Rp 15 juta!',
    time: '3 hari lalu',
    read: true,
    type: 'event',
  },
];

const BLANK_PROFILE: UserProfile = {
  name: '',
  nim: '',
  email: '',
  jurusan: '',
  cvLink: '',
  phone: '',
};

// ─── CONTEXT ──────────────────────────────────────────────────────
const AppContext = createContext<AppContextType | null>(null);

// ─── PROVIDER ─────────────────────────────────────────────────────
export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<{ id: number; email: string } | null>(null);
  const [userRole, setUserRole] = useState<'mahasiswa' | 'panitia' | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('login');
  const [selectedItem, setSelectedItem] = useState<EventItem | null>(null);
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [applicants, setApplicants] = useState<Applicant[]>(INITIAL_APPLICANTS);
  const [myTickets, setMyTickets] = useState<MyTicket[]>([]);
  const [myApplications, setMyApplications] = useState<MyApplication[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(BLANK_PROFILE);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<ModalState>({ type: '', payload: null });
  const [toast, setToast] = useState<ToastState>({ show: false, message: '', type: 'success' });
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [notifications, setNotifications] = useState<NotifItem[]>(INITIAL_NOTIFS);

  const unreadNotifCount = notifications.filter(n => !n.read).length;

  const navigateTo = useCallback((view: ViewType, item?: EventItem | null) => {
    setCurrentView(view);
    if (item !== undefined) setSelectedItem(item);
    window.scrollTo(0, 0);
  }, []);

  const showToastMsg = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  }, []);

  const openModal = useCallback((type: string, payload: any = null) => {
    setModalData({ type, payload });
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => setShowModal(false), []);

  const addNotification = useCallback((notif: Omit<NotifItem, 'id' | 'read'>) => {
    setNotifications(prev => [
      { ...notif, id: Date.now(), read: false },
      ...prev,
    ]);
  }, []);

  const markAllNotifsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const toggleWishlist = useCallback((id: number) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }, []);

  const handleLoginSubmit = useCallback((email: string, role: 'mahasiswa' | 'panitia') => {
    setCurrentUser({ id: 1, email });
    setUserRole(role);
    setUserProfile(prev =>
      prev.name
        ? prev
        : {
            ...prev,
            name: role === 'panitia' ? 'Admin Panitia' : 'Mahasiswa Demo',
            email,
            nim: '00000000',
            jurusan: 'Teknik Informatika',
            cvLink: '',
            phone: '',
          }
    );
    showToastMsg('Berhasil login sebagai ' + (role === 'panitia' ? 'Panitia' : 'Mahasiswa') + '!');
    navigateTo(role === 'panitia' ? 'panitia-dashboard' : 'home');
  }, [navigateTo, showToastMsg]);

  const handleRegisterSubmit = useCallback((data: { name: string; nim: string; email: string; jurusan: string }) => {
    setUserProfile(prev => ({ ...prev, ...data }));
    showToastMsg('Registrasi berhasil! Silakan login.');
    navigateTo('login');
  }, [navigateTo, showToastMsg]);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setUserRole(null);
    setMyTickets([]);
    setMyApplications([]);
    setUserProfile(BLANK_PROFILE);
    setWishlist([]);
    setNotifications(INITIAL_NOTIFS);
    navigateTo('login');
  }, [navigateTo]);

  const handleUpdateProfile = useCallback((data: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...data }));
    showToastMsg('Profil berhasil diperbarui!');
    navigateTo('profile');
  }, [navigateTo, showToastMsg]);

  const handleConfirmPayment = useCallback(() => {
    if (!selectedItem) return;
    const ticket: MyTicket = {
      ...selectedItem,
      purchaseDate: new Date().toLocaleDateString('id-ID'),
    };
    setMyTickets(prev => [...prev, ticket]);
    setEvents(prev =>
      prev.map(e => e.id === selectedItem.id ? { ...e, sold: (e.sold || 0) + 1 } : e)
    );
    addNotification({
      title: 'Tiket Berhasil Dibeli! 🎫',
      message: `Tiket "${selectedItem.title}" sudah ada di dompet kamu. Tunjukkan QR saat check-in.`,
      time: 'Baru saja',
      type: 'ticket',
    });
    closeModal();
    showToastMsg('Pembayaran berhasil! Tiket diterbitkan. 🎉');
    navigateTo('my-tickets');
  }, [selectedItem, closeModal, navigateTo, showToastMsg, addNotification]);

  const handleSubmitApplication = useCallback((division: string) => {
    if (!selectedItem) return;
    const applicantId = Date.now();
    setMyApplications(prev => [
      ...prev,
      {
        eventId: selectedItem.id,
        title: selectedItem.title,
        division,
        status: 'pending',
        applicantId,
      },
    ]);
    setApplicants(prev => [
      ...prev,
      {
        id: applicantId,
        eventId: selectedItem.id,
        name: userProfile.name,
        nim: userProfile.nim,
        jurusan: userProfile.jurusan,
        division,
        status: 'pending',
        cv: userProfile.cvLink || 'Tidak ada link',
      },
    ]);
    setEvents(prev =>
      prev.map(e => e.id === selectedItem.id ? { ...e, applied: (e.applied || 0) + 1 } : e)
    );
    addNotification({
      title: 'Lamaran Terkirim! 📋',
      message: `Lamaran divisi "${division}" untuk "${selectedItem.title}" berhasil dikirim. Pantau status di Aktivitas.`,
      time: 'Baru saja',
      type: 'application',
    });
    closeModal();
    openModal('apply_success');
  }, [selectedItem, userProfile, closeModal, openModal, addNotification]);

  const handleApproveApplicant = useCallback((id: number) => {
    setApplicants(prev => prev.map(a => a.id === id ? { ...a, status: 'approved' as const } : a));
    setMyApplications(prev => prev.map(a => a.applicantId === id ? { ...a, status: 'approved' } : a));
    const applicant = applicants.find(a => a.id === id);
    if (applicant) {
      addNotification({
        title: 'Selamat, Lamaran Diterima! ✅',
        message: `${applicant.name} diterima di divisi ${applicant.division}.`,
        time: 'Baru saja',
        type: 'application',
      });
    }
    showToastMsg('Pendaftar berhasil diterima! ✓');
  }, [showToastMsg, applicants, addNotification]);

  const handleRejectApplicant = useCallback((id: number) => {
    setApplicants(prev => prev.map(a => a.id === id ? { ...a, status: 'rejected' as const } : a));
    setMyApplications(prev => prev.map(a => a.applicantId === id ? { ...a, status: 'rejected' } : a));
    showToastMsg('Pendaftar ditolak.');
  }, [showToastMsg]);

  const handleDeleteEvent = useCallback((id: number) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    setApplicants(prev => prev.filter(a => a.eventId !== id));
    showToastMsg('Event berhasil dihapus.');
    closeModal();
  }, [showToastMsg, closeModal]);

  const handleCreateEvent = useCallback((data: any) => {
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
    let formattedDate = String(data.date || '');
    if (formattedDate.includes('-')) {
      const parts = formattedDate.split('-');
      if (parts.length === 3) {
        formattedDate = parseInt(parts[2]) + ' ' + MONTHS[parseInt(parts[1]) - 1] + ' ' + parts[0];
      }
    }
    const formattedTime = data.time ? data.time + ' WIB' : '';
    const rawDivisions = data.divisions ? String(data.divisions) : '';
    const divisions = rawDivisions.split(',').map((d: string) => d.trim()).filter(Boolean);

    const newEvent: EventItem = {
      id: Date.now(),
      title: String(data.title || ''),
      type: data.type as 'event' | 'oprec',
      category: data.type === 'event' ? 'Acara' : 'Kepanitiaan',
      date: formattedDate,
      time: formattedTime,
      location: String(data.location || ''),
      price: parseInt(String(data.price || '0')),
      quota: parseInt(String(data.quota || '100')),
      description: String(data.description || ''),
      divisions: divisions.length > 0 ? divisions : undefined,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800',
      sold: 0,
      applied: 0,
    };
    setEvents(prev => [newEvent, ...prev]);
    showToastMsg('Event berhasil dipublikasikan! 🚀');
    navigateTo('panitia-dashboard');
  }, [navigateTo, showToastMsg]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        userRole,
        currentView,
        selectedItem,
        events,
        applicants,
        myTickets,
        myApplications,
        userProfile,
        showModal,
        modalData,
        toast,
        wishlist,
        notifications,
        unreadNotifCount,
        navigateTo,
        showToastMsg,
        openModal,
        closeModal,
        handleLoginSubmit,
        handleRegisterSubmit,
        handleLogout,
        handleUpdateProfile,
        handleConfirmPayment,
        handleSubmitApplication,
        handleCreateEvent,
        handleApproveApplicant,
        handleRejectApplicant,
        handleDeleteEvent,
        toggleWishlist,
        markAllNotifsRead,
        setApplicants,
        setEvents,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// ─── HOOK ─────────────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

