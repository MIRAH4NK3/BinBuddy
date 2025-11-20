import { useState } from 'react';
import { Header } from './components/Header';
import { StartScreen } from './components/StartScreen';
import { AnalysisResult } from './components/AnalysisResult';
import { LoadingState } from './components/LoadingState';
import { SettingsModal } from './components/SettingsModal';
import { analyzeWasteItem } from './services/geminiService';
import { AppView } from './types';
import type { BinAnalysisResult, LocationConfig, Language } from './types';

const DEFAULT_LOCATION: LocationConfig = {
  city: 'Dresden',
  state: 'Saxony',
};

function App() {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [location, setLocation] = useState<LocationConfig>(DEFAULT_LOCATION);
  const [language, setLanguage] = useState<Language>('de'); // Default to German
  const [result, setResult] = useState<BinAnalysisResult | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleImageSelect = async (file: File) => {
    // Create preview
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
    setView(AppView.ANALYZING);

    try {
      // Pass selected language to service
      const analysis = await analyzeWasteItem(file, location, language);
      setResult(analysis);
      setView(AppView.RESULT);
    } catch (error) {
      console.error('Analysis failed', error);
      // In a real app, show error toast. For now, go back to home.
      const msg =
        language === 'de'
          ? 'Fehler bei der Analyse. Bitte versuchen Sie es erneut.'
          : 'Something went wrong analyzing the image. Please try again.';
      alert(msg);
      setView(AppView.HOME);
    }
  };

  const handleReset = () => {
    setView(AppView.HOME);
    setResult(null);
    // Clean up old preview URL to prevent memory leaks
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
    }
  };

  const handleSaveSettings = (
    newLocation: LocationConfig,
    newLanguage: Language
  ) => {
    setLocation(newLocation);
    setLanguage(newLanguage);
  };

  return (
    <div className="min-h-screen bg-gray-950 max-w-md mx-auto shadow-2xl shadow-black relative overflow-hidden text-gray-100">
      {/* Conditionally render Header based on view */}
      {view !== AppView.RESULT && (
        <Header
          location={location}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onReset={handleReset}
        />
      )}

      {/* View Controller */}
      {view === AppView.HOME && (
        <StartScreen onImageSelect={handleImageSelect} language={language} />
      )}

      {view === AppView.ANALYZING && (
        <LoadingState imagePreview={imagePreview} language={language} />
      )}

      {view === AppView.RESULT && result && (
        <AnalysisResult
          result={result}
          imagePreview={imagePreview}
          onScanAgain={handleReset}
          language={language}
        />
      )}

      {/* Modals */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentLocation={location}
        currentLanguage={language}
        onSave={handleSaveSettings}
      />
    </div>
  );
}

export default App;
