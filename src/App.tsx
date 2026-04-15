import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactsPage } from './pages/ContactsPage';
import { StoriesPage } from './pages/StoriesPage';
import type { Page } from './types/database';

function AppContent() {
  const [page, setPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header currentPage={page} onNavigate={setPage} />
      <main className="flex-1">
        {page === 'home' && <HomePage />}
        {page === 'favorites' && <FavoritesPage />}
        {page === 'login' && <LoginPage onNavigate={setPage} />}
        {page === 'register' && <RegisterPage onNavigate={setPage} />}
        {page === 'about' && <AboutPage onNavigate={setPage} />}
        {page === 'contacts' && <ContactsPage />}
        {page === 'stories' && <StoriesPage onNavigate={setPage} />}
      </main>
      <Footer onNavigate={setPage} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
