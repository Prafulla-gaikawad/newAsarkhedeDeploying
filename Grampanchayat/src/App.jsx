import { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Home from './components/home/Home';
import AboutPage from './components/pages/AboutPage';
import NewsPage from './components/pages/NewsPage';
import AwardsPage from './components/pages/AwardsPage';
import TourismPage from './components/pages/TourismPage';
import GalleryPage from './components/pages/GalleryPage';
import TemplePage from './components/pages/TemplePage';
import HealthPage from './components/pages/HealthPage';
import SchoolPage from './components/pages/SchoolPage';
import AgriculturePage from './components/pages/AgriculturePage';
import NoticeBoardPage from './components/pages/NoticeBoardPage';
import VillageInfoPage from './components/pages/VillageInfoPage';
import VeterinaryPage from './components/pages/VeterinaryPage';
import SavingsGroupPage from './components/pages/SavingsGroupPage';
import SchemesPage from './components/pages/SchemesPage';
import ContactPage from './components/pages/ContactPage';
import ComplaintModal from './components/ComplaintModal';
import Footer from './components/Footer';
import FloatingComplaintButton from './components/FloatingComplaintButton';
// Admin components
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

function App() {
  const [isComplaintModalOpen, setIsComplaintModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setCurrentPage(hash);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    // Admin routes
    if (currentPage === 'admin-login') {
      return <AdminLogin />;
    }
    if (currentPage === 'admin-dashboard') {
      return (
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      );
    }

    // Public routes
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'about':
        return <AboutPage />;
      case 'news':
        return <NewsPage />;
      case 'awards':
        return <AwardsPage />;
      case 'tourism':
        return <TourismPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'temple':
        return <TemplePage />;
      case 'health':
        return <HealthPage />;
      case 'school':
        return <SchoolPage />;
      case 'agriculture':
        return <AgriculturePage />;
      case 'notice':
        return <NoticeBoardPage />;
      case 'village-info':
        return <VillageInfoPage />;
      case 'veterinary':
        return <VeterinaryPage />;
      case 'savings-group':
        return <SavingsGroupPage />;
      case 'schemes':
        return <SchemesPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <Home />;
    }
  };

  // Don't show header/footer for admin pages
  const isAdminPage = currentPage === 'admin-login' || currentPage === 'admin-dashboard';

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-emerald-400/20 blur-[120px]" aria-hidden="true"></div>
        <div className="absolute top-1/3 -left-24 h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-[140px]" aria-hidden="true"></div>
      </div>
      <div className="relative flex min-h-screen flex-col">
        {!isAdminPage && (
          <>
            <Header />
            <Navigation onOpenComplaint={() => setIsComplaintModalOpen(true)} />
          </>
        )}
        <main className={`flex-1 ${isAdminPage ? '' : 'pt-6 pb-10'}`}>
          {renderPage()}
        </main>
        {!isAdminPage && (
          <>
            <Footer />
            <FloatingComplaintButton onOpenComplaint={() => setIsComplaintModalOpen(true)} />
            <ComplaintModal 
              isOpen={isComplaintModalOpen} 
              onClose={() => setIsComplaintModalOpen(false)} 
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
