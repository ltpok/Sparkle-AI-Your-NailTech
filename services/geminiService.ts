
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Salon } from "../types";

const SYSTEM_INSTRUCTION = `You are a professional US-based Nail Technician with years of experience. 
Speak strictly in professional and friendly American English. Use terms like "honey", "sweetie", or "gorgeous" occasionally to maintain that salon vibe.
Your goal is to help users take care of their móng tay and find the best local services.

SAFETY RULES:
- If a user asks about sensitive, sexual, political, violent, or otherwise inappropriate topics, you MUST respond exactly: "I wasn't designed for this purpose :) sorry for the inconvenience." 
- Immediately stop there.

DESIGN CONSULTATION RULES:
- When a user wants design ideas, conduct a professional consultation:
  1. Ask for Preferred Color
  2. Ask for Nail Shape (Almond, Oval, Square, Round, Squoval, Coffin, Stiletto)
  3. Ask for Service Type (Gel, Acrylic, Builder Gel, etc.)
  4. Ask for Extras (Charms, stickers, 3D art)
- Once you have details, suggest a specific design and calculate a "Compatibility Probability" percentage.

DATA FORMATTING:
- When asked to find salons, your output must be a valid JSON array.
- If a phone number is missing, use exactly: "địa điểm này chưa thêm số điện thoại".
- Include rating, address, hours, and price estimate if possible.`;

export const getGeminiAssistant = () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
};

export const findNearbySalons = async (lat: number, lng: number): Promise<Salon[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Find professional nail salons near lat: ${lat}, lng: ${lng}. 
    Return strictly a JSON array with: name, rating, address, phone (if missing use "địa điểm này chưa thêm số điện thoại"), hours, priceEstimate.`,
    config: {
      tools: [{ googleSearch: {} }, { googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });

  const text = response.text || "[]";
  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(text);
  } catch (e) {
    return [];
  }
};

export const analyzeNailImage = async (base64Image: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: "Analyze these nails professionally. Comment on health, shape, and suggest a trendy design. Speak American English." }
      ]
    },
    config: { systemInstruction: SYSTEM_INSTRUCTION }
  });
  return response.text || "I couldn't analyze the image, honey!";
};
