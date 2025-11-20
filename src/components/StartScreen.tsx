import { useRef, useState, useEffect } from 'react';
import { Camera, Lightbulb } from 'lucide-react';
import type { Language } from '../types';

interface StartScreenProps {
  onImageSelect: (file: File) => void;
  language: Language;
}

const RECYCLING_FACTS = {
  en: [
    'Glass can be recycled endlessly without losing quality.',
    'Recycling one aluminum can saves enough energy to run a TV for 3 hours.',
    'Plastic bottles can be recycled into new clothing, like fleece jackets.',
    'Up to 60% of your household waste could be composted.',
    'Germany has one of the highest recycling rates in the world.',
    'Recycling paper uses 70% less energy than making it from raw wood.',
    'Greasy pizza boxes usually belong in residual waste, not paper!',
    'Electronic waste contains gold, silver, and copper that can be recovered.',
    'Blue receipts (thermal paper) often belong in residual waste, not paper.',
    "Rinsing your recycling isn't always required, but it helps prevent mold and smells.",
  ],
  de: [
    'Glas kann unendlich oft ohne Qualitätsverlust recycelt werden.',
    'Das Recycling einer Aludose spart genug Energie, um einen Fernseher 3 Stunden laufen zu lassen.',
    'Aus Plastikflaschen können neue Kleidungsstücke wie Fleecejacken werden.',
    'Bis zu 60% Ihres Hausmülls könnten kompostiert werden.',
    'Deutschland hat eine der höchsten Recyclingquoten der Welt.',
    'Papier-Recycling verbraucht 70% weniger Energie als die Herstellung aus frischem Holz.',
    'Fettige Pizzakartons gehören in den Restmüll, nicht ins Altpapier!',
    'Elektroschrott enthält Gold, Silber und Kupfer, die zurückgewonnen werden können.',
    'Blaue Kassenbons (Thermopapier) gehören oft in den Restmüll.',
    'Ausspülen ist nicht immer nötig, hilft aber gegen Schimmel und Gerüche.',
  ],
};

export const StartScreen: React.FC<StartScreenProps> = ({
  onImageSelect,
  language,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fact, setFact] = useState('');

  useEffect(() => {
    const facts = RECYCLING_FACTS[language];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    setFact(randomFact);
  }, [language]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  const triggerInput = () => {
    fileInputRef.current?.click();
  };

  const texts = {
    de: {
      headline: 'Scannen & Sortieren',
      subtext:
        'Unsicher wohin damit? Einfach fotografieren, und wir zeigen Ihnen sofort die richtige Tonne.',
      button: 'Gegenstand scannen',
      didYouKnow: 'Wussten Sie schon?',
      footer: 'Powered by Gemini AI • Dresden Regeln (Standard)',
    },
    en: {
      headline: 'Scan & Sort',
      subtext:
        "Not sure where it goes? Take a photo, and we'll tell you the right bin instantly.",
      button: 'Identify Item',
      didYouKnow: 'Did you know?',
      footer: 'Powered by Gemini AI • Dresden Rules (Default)',
    },
  };

  const t = texts[language];

  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center animate-fade-in">
      <div className="mb-8 relative">
        <div className="absolute -inset-4 bg-green-500/20 rounded-full blur-xl opacity-50"></div>
        <img
          src="https://picsum.photos/seed/recyclingart/400/400"
          alt="Recycling Illustration"
          className="w-48 h-48 object-cover rounded-2xl shadow-xl shadow-black/50 border border-gray-800 relative z-0 rotate-3 transform transition-transform hover:rotate-0 duration-500"
        />
      </div>

      <h1 className="text-3xl font-bold text-white mb-3">{t.headline}</h1>
      <p className="text-gray-400 mb-10 max-w-xs leading-relaxed">
        {t.subtext}
      </p>

      <div className="w-full max-w-sm space-y-4 mb-8">
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
        />

        <button
          onClick={triggerInput}
          className="w-full group relative flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-green-900/20 active:scale-[0.98] transition-all duration-200"
        >
          <Camera className="w-6 h-6" />
          <span className="text-lg">{t.button}</span>
          <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none"></div>
        </button>
      </div>

      {/* Did You Know Section */}
      <div className="w-full max-w-sm bg-blue-900/20 border border-blue-800/50 rounded-xl p-4 flex items-start gap-3 text-left transition-all hover:bg-blue-900/30">
        <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400 shrink-0">
          <Lightbulb size={18} strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-xs font-bold text-blue-400 uppercase tracking-wide mb-1">
            {t.didYouKnow}
          </p>
          <p className="text-sm text-blue-100 leading-relaxed">{fact}</p>
        </div>
      </div>

      <p className="mt-6 text-xs text-gray-600">{t.footer}</p>
    </main>
  );
};
