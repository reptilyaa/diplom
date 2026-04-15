import { Heart, PawPrint, LogOut, LogIn, UserPlus, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import type { Page } from '../types/database';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const NAV_LINKS: { page: Page; label: string }[] = [
  { page: 'home', label: 'Питомцы' },
  { page: 'stories', label: 'Истории' },
  { page: 'about', label: 'О нас' },
  { page: 'contacts', label: 'Контакты' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-orange-500 font-bold text-xl hover:opacity-80 transition-opacity"
        >
          <PawPrint size={28} strokeWidth={2.5} />
          <span>ПриютПоиск</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ page, label }) => (
            <button
              key={page}
              onClick={() => navigate(page)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-orange-50 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {user && (
            <button
              onClick={() => navigate('favorites')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'favorites'
                  ? 'bg-rose-50 text-rose-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Heart size={16} />
              <span>Избранное</span>
            </button>
          )}

          {user ? (
            <>
              <span className="text-sm text-gray-400 truncate max-w-[140px]">{user.email}</span>
              <button
                onClick={signOut}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <LogOut size={16} />
                Выйти
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate('login')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === 'login'
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <LogIn size={16} />
                Войти
              </button>
              <button
                onClick={() => navigate('register')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-orange-500 text-white hover:bg-orange-600 transition-colors"
              >
                <UserPlus size={16} />
                Регистрация
              </button>
            </>
          )}
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map(({ page, label }) => (
            <button
              key={page}
              onClick={() => navigate(page)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page ? 'bg-orange-50 text-orange-600' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
          {user && (
            <button
              onClick={() => navigate('favorites')}
              className={`w-full flex items-center gap-2 text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'favorites' ? 'bg-rose-50 text-rose-600' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Heart size={15} />
              Избранное
            </button>
          )}
          <div className="border-t border-gray-100 pt-2 mt-2">
            {user ? (
              <>
                <p className="px-3 py-1 text-xs text-gray-400 truncate">{user.email}</p>
                <button
                  onClick={() => { signOut(); setMobileOpen(false); }}
                  className="w-full flex items-center gap-2 text-left px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <LogOut size={15} />
                  Выйти
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => navigate('login')}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <LogIn size={15} />
                  Войти
                </button>
                <button
                  onClick={() => navigate('register')}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                >
                  <UserPlus size={15} />
                  Регистрация
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
