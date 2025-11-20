import { GoogleGenAI, Type } from '@google/genai';
import type { Schema } from '@google/genai';
import type { BinAnalysisResult, LocationConfig, Language } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

// Helper to convert file to Base64
const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeWasteItem = async (
  imageFile: File,
  location: LocationConfig,
  language: Language = 'de'
): Promise<BinAnalysisResult> => {
  const model = 'gemini-2.5-flash'; // Optimized for speed and multimodal tasks

  // Convert image
  const base64Data = await fileToGenerativePart(imageFile);

  const languageName = language === 'de' ? 'German' : 'English';

  // Schema definition for structured JSON output
  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      binName: {
        type: Type.STRING,
        description:
          'The official German name of the bin (e.g., Gelbe Tonne, Restabfall, Papiertonne, Glascontainer, Wertstoffhof, Biotonne).',
      },
      binColorHex: {
        type: Type.STRING,
        description:
          'A suitable hex color code representing the bin (e.g., #FACC15 for Yellow, #3B82F6 for Blue).',
      },
      explanation: {
        type: Type.STRING,
        description: `A short, clear explanation based on local rules in ${languageName}.`,
      },
      insight: {
        type: Type.STRING,
        description: `A one-sentence inspiring fact about what this material can become in ${languageName}.`,
      },
      confidence: {
        type: Type.NUMBER,
        description: 'Confidence level between 0 and 1.',
      },
    },
    required: ['binName', 'binColorHex', 'explanation', 'insight'],
  };

  const promptText = `
    Identify the waste item in this image.
    Assume the user is located in ${location.city}, ${location.state}, Germany.
    Apply the specific waste separation rules for this municipality.
    
    Consider:
    - Clean vs Dirty
    - Packaging vs Non-packaging
    - Hazardous or Bulky items
    
    Classify into one of:
    - Gelbe Tonne / Gelber Sack (Packaging)
    - Papier / Blaue Tonne
    - Restabfall (Residual waste)
    - Biotonne (Organic)
    - Glascontainer (Glass)
    - Wertstoffhof / Schadstoff (Hazardous/Recycling center)
    
    IMPORTANT: 
    - Provide 'explanation' and 'insight' in ${languageName}.
    - Keep 'binName' as the official German term (e.g. "Gelbe Tonne") regardless of the response language.
    
    Output strictly valid JSON matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data,
            },
          },
          {
            text: promptText,
          },
        ],
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.2, // Low temperature for deterministic rule-following
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('No response text from Gemini');
    }

    const result = JSON.parse(text) as BinAnalysisResult;
    return result;
  } catch (error) {
    console.error('Error analyzing waste:', error);
    // Fallback error result
    const errorExplanation =
      language === 'de'
        ? 'Konnte den Gegenstand nicht identifizieren oder Verbindung fehlgeschlagen.'
        : 'Could not identify the item or connection failed.';

    const errorInsight =
      language === 'de'
        ? 'Recycling spart Energie und Ressourcen.'
        : 'Recycling saves energy and resources.';

    return {
      binName: 'Unknown',
      binColorHex: '#9CA3AF',
      explanation: errorExplanation,
      insight: errorInsight,
      confidence: 0,
    };
  }
};
