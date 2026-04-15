import { PawPrint, Heart } from 'lucide-react';
import type { Page } from '../types/database';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-orange-500 font-bold text-xl mb-3"
            >
              <PawPrint size={24} strokeWidth={2.5} />
              <span>ПриютПоиск</span>
            </button>
            <p className="text-sm text-gray-500 leading-relaxed">
              Помогаем животным из приютов найти любящий дом. Работаем по всей России с 2019 года.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 text-sm mb-3">Навигация</h3>
            <ul className="space-y-2">
              {([
                ['home', 'Найти питомца'],
                ['stories', 'Истории усыновления'],
                ['about', 'О нас'],
                ['contacts', 'Контакты'],
              ] as [Page, string][]).map(([page, label]) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-sm text-gray-500 hover:text-orange-500 transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 text-sm mb-3">Контакты</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-500">info@priutpoisk.ru</li>
              <li className="text-sm text-gray-500">+7 (800) 555-01-20</li>
              <li className="text-sm text-gray-500">Пн–Пт: 9:00 – 18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">© 2024 ПриютПоиск. Все права защищены.</p>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            Сделано с <Heart size={12} className="text-rose-400 fill-rose-400" /> для животных
          </p>
        </div>
      </div>
    </footer>
  );
}
