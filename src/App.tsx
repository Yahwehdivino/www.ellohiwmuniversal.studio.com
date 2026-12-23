import { AdminLayout } from './components/admin/AdminLayout';
import { LoginView } from './components/auth/LoginView';
import { AboutSection } from './components/public/AboutSection';
import { AmbientAudioPlayer } from './components/public/AmbientAudioPlayer';
import { CertificationsSection } from './components/public/CertificationsSection';
import { ContactSection } from './components/public/ContactSection';
import { CorporatePresentationModal } from './components/public/CorporatePresentationModal';
import { DivisionsSection } from './components/public/DivisionsSection';
import { HeroSection } from './components/public/HeroSection';
import { LeadershipAndFoundationSection } from './components/public/LeadershipAndFoundationSection';
import { PlatformSection } from './components/public/PlatformSection';
import { PublicFooter } from './components/public/PublicFooter';
import { PublicHeader } from './components/public/PublicHeader';
import { ServicesSection } from './components/public/ServicesSection';
import { TechnologySection } from './components/public/TechnologySection';
import { EmblemBackdrop5D } from './components/three/EmblemBackdrop5D';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { ThemeTransitionOverlay } from './components/ui/ThemeTransitionOverlay';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppRouter() {
  const { view, language } = useApp();
  const { isAuthenticated, authReady } = useAuth();

  if (view === 'login') {
    return <LoginView />;
  }

  if (view === 'admin') {
    if (!authReady) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#061A40] text-[#F7F4E8] text-sm">
          JOURNEY ELLOHIWM® ...
        </div>
      );
    }
    return isAuthenticated ? <AdminLayout /> : <LoginView />;
  }

  return (
    <div className="relative min-h-screen flex flex-col text-[#061A40] dark:text-[#F7F4E8]">
      {/* Full-page 5D Emblem & Official Figure Background spanning the entire website */}
      <EmblemBackdrop5D />

      <div className="relative z-10 min-h-screen flex flex-col">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#06489A] focus:text-[#F7F4E8] focus:text-xs focus:font-medium focus:border focus:border-[#D99A24]"
        >
          {language === 'es' ? 'Saltar al contenido principal' : 'Skip to main content'}
        </a>
        <PublicHeader />
        <main id="contenido-principal" tabIndex={-1} className="flex-1 focus:outline-none">
          <HeroSection />
          <AboutSection />
          <DivisionsSection />
          <LeadershipAndFoundationSection />
          <TechnologySection />
          <ServicesSection />
          <CertificationsSection />
          <PlatformSection />
          <ContactSection />
        </main>
        <PublicFooter />
        <AmbientAudioPlayer />
        <CorporatePresentationModal />
        <ThemeTransitionOverlay />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </AppProvider>
    </ErrorBoundary>
  );
}
