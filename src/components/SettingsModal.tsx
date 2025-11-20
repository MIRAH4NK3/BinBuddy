import { useState, useEffect } from 'react';
import { X, MapPin, Check } from 'lucide-react';
import type { LocationConfig, Language } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: LocationConfig;
  currentLanguage: Language;
  onSave: (location: LocationConfig, language: Language) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  currentLocation,
  currentLanguage,
  onSave,
}) => {
  const [city, setCity] = useState(currentLocation.city);
  const [state, setState] = useState(currentLocation.state);
  const [language, setLanguage] = useState<Language>(currentLanguage);

  useEffect(() => {
    if (isOpen) {
      setCity(currentLocation.city);
      setState(currentLocation.state);
      setLanguage(currentLanguage);
    }
  }, [isOpen, currentLocation, currentLanguage]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ city, state }, language);
    onClose();
  };

  const t = {
    de: {
      title: 'Einstellungen',
      cityLabel: 'Stadt / Gemeinde',
      stateLabel: 'Bundesland',
      langLabel: 'Sprache / Language',
      save: 'Änderungen speichern',
      hint: 'Abfallregeln werden automatisch basierend auf dem Standort aktualisiert.',
    },
    en: {
      title: 'Settings',
      cityLabel: 'Municipality / Town',
      stateLabel: 'Bundesland',
      langLabel: 'Language',
      save: 'Apply Changes',
      hint: 'Waste rules will automatically update based on this location.',
    },
  }[language]; // Use selected language for modal UI

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-gray-900 w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-gray-800 animate-in slide-in-from-bottom-10 duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">{t.title}</h3>
          <button
            onClick={onClose}
            className="p-2 bg-gray-800 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5">
            {/* Language Switcher */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 pl-1">
                {t.langLabel}
              </label>
              <div className="flex bg-gray-800 rounded-xl p-1 border border-gray-700">
                <button
                  type="button"
                  onClick={() => setLanguage('de')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    language === 'de'
                      ? 'bg-gray-700 text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Deutsch
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    language === 'en'
                      ? 'bg-gray-700 text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 pl-1">
                {t.cityLabel}
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-3.5 text-gray-500"
                  size={18}
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all placeholder-gray-600"
                  placeholder="e.g. Dresden"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 pl-1">
                {t.stateLabel}
              </label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all placeholder-gray-600"
                placeholder="e.g. Saxony"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-8 bg-green-600 hover:bg-green-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-green-900/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <Check size={20} />
            <span>{t.save}</span>
          </button>

          <p className="text-center mt-4 text-xs text-gray-500">{t.hint}</p>
        </form>
      </div>
    </div>
  );
};
