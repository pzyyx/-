import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import EvolutionTimeline from './components/EvolutionTimeline';
import PortfolioSection from './components/PortfolioSection';
import NotesSection from './components/NotesSection';
import Footer from './components/Footer';
import AdminLogin from './components/admin/AdminLogin';
import AuthGuard from './components/admin/AuthGuard';
import AdminLayout from './components/admin/AdminLayout';
import OverviewPage from './components/admin/OverviewPage';
import PortfolioAdmin from './components/admin/PortfolioAdmin';
import NotesAdmin from './components/admin/NotesAdmin';

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HeroSection />
        <EvolutionTimeline />
        <PortfolioSection />
        <NotesSection />
      </main>
      <Footer />
    </div>
  );
}

function AdminApp() {
  return (
    <AdminLayout>
      <Routes>
        <Route index element={<OverviewPage />} />
        <Route path="portfolio" element={<PortfolioAdmin />} />
        <Route path="notes" element={<NotesAdmin />} />
      </Routes>
    </AdminLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/*"
            element={
              <AuthGuard>
                <AdminApp />
              </AuthGuard>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
