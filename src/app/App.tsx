import { AppProvider, useApp } from './context/AppContext';

// Auth
import { LoginScreen } from './components/auth/LoginScreen';
import { RegisterScreen } from './components/auth/RegisterScreen';

// Mahasiswa
import { HomeScreen } from './components/mahasiswa/HomeScreen';
import { DetailScreen } from './components/mahasiswa/DetailScreen';
import { MyTicketsScreen } from './components/mahasiswa/MyTicketsScreen';
import { ProfileScreen } from './components/mahasiswa/ProfileScreen';
import { ProfileEditScreen } from './components/mahasiswa/ProfileEditScreen';
import { NotifScreen } from './components/mahasiswa/NotifScreen';

// Panitia
import { PanitiaDashboard } from './components/panitia/PanitiaDashboard';
import { CreateEventScreen } from './components/panitia/CreateEventScreen';
import { ScannerScreen } from './components/panitia/ScannerScreen';

// Shared
import { Toast } from './components/shared/Toast';
import { DynamicModal } from './components/shared/DynamicModal';

// ─── Router (must be inside AppProvider) ─────────────────────────
function AppRouter() {
  const { currentView } = useApp();

  return (
    <div
      className="w-full max-w-[390px] mx-auto relative overflow-x-hidden min-h-screen"
      style={{ background: 'white' }}
    >
      {currentView === 'login'             && <LoginScreen />}
      {currentView === 'register'          && <RegisterScreen />}
      {currentView === 'home'              && <HomeScreen />}
      {currentView === 'detail'            && <DetailScreen />}
      {currentView === 'my-tickets'        && <MyTicketsScreen />}
      {currentView === 'notifications'     && <NotifScreen />}
      {currentView === 'profile'           && <ProfileScreen />}
      {currentView === 'profile-edit'      && <ProfileEditScreen />}
      {currentView === 'panitia-dashboard' && <PanitiaDashboard />}
      {currentView === 'panitia-create'    && <CreateEventScreen />}
      {currentView === 'panitia-scan'      && <ScannerScreen />}

      <DynamicModal />
      <Toast />
    </div>
  );
}

// ─── Root (wraps with AppProvider) ───────────────────────────────
export default function App() {
  return (
    <div
      className="min-h-screen w-full flex items-start justify-center"
      style={{ background: '#0F172A' }}
    >
      <AppProvider>
        <AppRouter />
      </AppProvider>
    </div>
  );
}