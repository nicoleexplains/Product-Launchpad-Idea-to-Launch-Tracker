
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

interface SuggestedFeature {
  name: string;
  description: string;
}

export const suggestFeatureFromPainPoint = async (painPoint: string): Promise<SuggestedFeature> => {
  if (!API_KEY) {
    throw new Error("API key is not configured.");
  }
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following customer pain point, suggest a concise feature name and a one-sentence description for a new software feature. Pain point: "${painPoint}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: "A concise, catchy name for the feature."
            },
            description: {
              type: Type.STRING,
              description: "A single sentence describing what the feature does."
            }
          },
          required: ["name", "description"]
        }
      }
    });

    const jsonText = response.text.trim();
    const suggestedFeature: SuggestedFeature = JSON.parse(jsonText);
    return suggestedFeature;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get feature suggestion from AI. Please try again.");
  }
};
