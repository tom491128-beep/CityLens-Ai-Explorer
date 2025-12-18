
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { LandmarkInfo } from "../types";

const API_KEY = process.env.API_KEY || "";

export const identifyLandmark = async (base64Image: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = 'gemini-3-pro-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image.split(',')[1] } },
        { text: "Identify the landmark in this photo. Return ONLY the common name of the landmark. If there is no specific landmark, say 'unknown city scene'." }
      ]
    }
  });

  return response.text?.trim() || "Unknown";
};

export const fetchLandmarkHistory = async (name: string): Promise<LandmarkInfo> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = 'gemini-3-flash-preview';

  const prompt = `Provide a detailed history and interesting facts about "${name}". Include its architectural significance and cultural impact. Use Google Search for the most up-to-date info. Return the result in JSON format with properties: name, description (brief), history (detailed), and include coordinates if known.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          history: { type: Type.STRING },
          locations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                lat: { type: Type.NUMBER },
                lng: { type: Type.NUMBER },
                label: { type: Type.STRING }
              }
            }
          }
        },
        required: ["name", "description", "history"]
      }
    }
  });

  const rawJson = JSON.parse(response.text || "{}");
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
    title: chunk.web?.title || "Reference",
    uri: chunk.web?.uri || "#"
  })) || [];

  return {
    ...rawJson,
    sources
  };
};

export const generateNarration = async (text: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-2.5-flash-preview-tts";

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [{ text: `Narrate this history naturally for a tourist: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) throw new Error("Audio generation failed");
  return base64Audio;
};
