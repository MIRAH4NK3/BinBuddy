import { Loader2 } from 'lucide-react';
import type { Language } from '../types';

interface LoadingStateProps {
  imagePreview: string | null;
  language: Language;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  imagePreview,
  language,
}) => {
  const t = {
    de: {
      headline: 'Abfall wird analysiert...',
      subtext: 'Prüfe lokale Regeln für Ihren Gegenstand.',
    },
    en: {
      headline: 'Analyzing Waste...',
      subtext: 'Checking local rules for your item.',
    },
  }[language];

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] px-6 text-center">
      <div className="relative w-48 h-48 mb-8 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-gray-700">
        {imagePreview && (
          <img
            src={imagePreview}
            alt="Analyzing"
            className="w-full h-full object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
          <div className="bg-gray-900 p-4 rounded-full shadow-xl border border-gray-700 animate-pulse">
            <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-100 mb-2">{t.headline}</h2>
      <p className="text-sm text-gray-500">{t.subtext}</p>
    </div>
  );
};
