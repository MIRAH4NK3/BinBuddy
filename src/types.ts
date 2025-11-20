export interface LocationConfig {
  city: string;
  state: string; // Bundesland
}

export type Language = 'de' | 'en';

export interface BinAnalysisResult {
  binName: string; // e.g., "Gelbe Tonne", "Restabfall"
  binColorHex: string; // CSS Hex code for the UI
  explanation: string; // Rule explanation
  insight: string; // Material value insight
  confidence: number;
}

export const AppView = {
  HOME: 'HOME',
  ANALYZING: 'ANALYZING',
  RESULT: 'RESULT',
} as const;

export type AppView = typeof AppView[keyof typeof AppView];
