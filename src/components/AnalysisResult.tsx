import type { BinAnalysisResult, Language } from '../types';
import { CheckCircle2, RefreshCcw } from 'lucide-react';

interface AnalysisResultProps {
  result: BinAnalysisResult;
  imagePreview: string | null;
  onScanAgain: () => void;
  language: Language;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({
  result,
  imagePreview,
  onScanAgain,
  language,
}) => {
  // Dynamic style based on bin color for visual reinforcement
  const binStyle = {
    backgroundColor: result.binColorHex,
    color: isLightColor(result.binColorHex) ? '#111827' : '#ffffff', // gray-900 vs white
  };

  const t = {
    de: {
      destination: 'Entsorgung',
      didYouKnow: 'Wussten Sie schon?',
      scanNext: 'Nächstes Teil scannen',
    },
    en: {
      destination: 'Destination',
      didYouKnow: 'Did you know?',
      scanNext: 'Scan Next Item',
    },
  }[language];

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 animate-in slide-in-from-bottom-10 duration-500 fade-in p-6 pt-12">
      {/* Framed Image - Centered like Start Page */}
      <div className="flex justify-center mb-8">
        <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-gray-800">
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Scanned item"
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      {/* Main Content Card */}
      <div className="flex-1 z-10">
        <div className="bg-gray-900 rounded-3xl shadow-xl shadow-black/30 border border-gray-800 p-6 mb-6">
          {/* Bin Identifier */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">
                {t.destination}
              </p>
              <h2 className="text-3xl font-bold text-white leading-tight">
                {result.binName}
              </h2>
            </div>
            <div
              className="w-16 h-16 rounded-2xl shadow-lg flex items-center justify-center text-2xl border border-white/10 ring-1 ring-black/20"
              style={binStyle}
            >
              <CheckCircle2 size={32} />
            </div>
          </div>

          {/* Rule Explanation */}
          <div className="mb-6">
            <div className="flex items-start gap-3 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
              <div className="mt-0.5 min-w-[20px]">
                <div className="w-2 h-2 bg-gray-500 rounded-full mt-2"></div>
              </div>
              <p className="text-gray-300 font-medium leading-relaxed">
                {result.explanation}
              </p>
            </div>
          </div>

          {/* Insight / Sustainability Fact */}
          <div className="bg-green-900/20 rounded-xl p-5 border border-green-800/50 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-10">
              <RefreshCcw size={100} className="text-green-400" />
            </div>
            <p className="text-green-500 text-sm font-medium uppercase tracking-wide mb-1">
              {t.didYouKnow}
            </p>
            <p className="text-green-100 text-lg font-medium leading-snug relative z-10">
              "{result.insight}"
            </p>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={onScanAgain}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 rounded-2xl shadow-lg border border-gray-700 flex items-center justify-center gap-2 active:scale-[0.99] transition-all"
        >
          <RefreshCcw size={20} />
          <span>{t.scanNext}</span>
        </button>
      </div>
    </div>
  );
};

// Helper to determine text color contrast
function isLightColor(hexColor: string) {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 128; // returns true if light
}
