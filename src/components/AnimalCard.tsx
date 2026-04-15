import { Heart, MapPin, Calendar } from 'lucide-react';
import type { Animal } from '../types/database';

interface AnimalCardProps {
  animal: Animal;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (animal: Animal) => void;
  isLoggedIn: boolean;
}

const TYPE_LABELS: Record<string, string> = {
  dog: 'Собака',
  cat: 'Кошка',
};

const TYPE_COLORS: Record<string, string> = {
  dog: 'bg-amber-100 text-amber-700',
  cat: 'bg-sky-100 text-sky-700',
};

export function AnimalCard({ animal, isFavorite, onToggleFavorite, onSelect, isLoggedIn }: AnimalCardProps) {
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
      onClick={() => onSelect(animal)}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={animal.image_url}
          alt={animal.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=400';
          }}
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${TYPE_COLORS[animal.type]}`}>
            {TYPE_LABELS[animal.type]}
          </span>
        </div>
        {isLoggedIn && (
          <button
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
              isFavorite
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-white/80 text-gray-400 hover:text-rose-500 hover:bg-white'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(animal.id);
            }}
          >
            <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-lg leading-tight">{animal.name}</h3>
        <p className="text-sm text-gray-500 mt-0.5">{animal.breed}</p>

        <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {animal.age} {getAgeLabel(animal.age)}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={12} />
            {animal.city}
          </span>
        </div>
      </div>
    </div>
  );
}

function getAgeLabel(age: number): string {
  if (age === 1) return 'год';
  if (age >= 2 && age <= 4) return 'года';
  return 'лет';
}
