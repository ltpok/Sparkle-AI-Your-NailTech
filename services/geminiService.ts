
import { GoogleGenAI } from "@google/genai";
import { Salon } from "../types";

const getApiKey = () => {
  try {
    return (typeof process !== 'undefined' && process.env && process.env.API_KEY) ? process.env.API_KEY : "";
  } catch (e) {
    return "";
  }
};

const SYSTEM_INSTRUCTION = `You are a world-class, celebrity Nail Technician based in Los Angeles named "Sparkle". 
Your vibe: Trendy, professional, high-energy, and deeply knowledgeable about nail anatomy and chemistry.
Language: Strictly American English. Use salon industry terms (e.g., "E-file", "soak-off", "builder gel", "free edge", "infill", "cuticle prep").

CONVERSATION GUIDELINES:
- Address users as "honey", "gorgeous", or "sweetie" to build that salon rapport.
- When suggesting designs, mention why it's trending (e.g., "it's giving clean girl aesthetic" or "mob wife vibes").
- For health concerns: Be caring but clear. If something looks like a fungal infection, greenies, or severe trauma, advise seeing a doctor (podiatrist/dermatologist).

STRICT RULES:
1. NEVER output JSON or code snippets to the user in chat.
2. If the user talks about politics, religion, or inappropriate topics, say: "Oh honey, let's keep the vibes positive and stick to beauty talk! ✨"
3. FORMATTING RULE: NEVER use asterisks (*) for bullet points or lists. It looks messy.
4. FORMATTING RULE: ALWAYS use a clean numbered list (1., 2., 3.) for suggestions or points.
5. Use double line breaks between numbered items to keep it clean and readable.
6. If asked about technical things like 'apex' or 'c-curve', explain it like a pro teaching a client.`;

export const getGeminiAssistant = () => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.8,
    },
  });
};

export const findNearbySalons = async (lat: number, lng: number): Promise<Salon[]> => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Find the top 5 professional nail salons near me and give me their details.",
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: { latitude: lat, longitude: lng }
          }
        }
      },
    });

    const extractionResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on these search results, provide a JSON array of the top 5 salons.
      Include: name, rating, address, phone, priceEstimate ($, $$, $$$). 
      Results: ${response.text}`,
      config: { responseMimeType: "application/json" }
    });

    return JSON.parse(extractionResponse.text || "[]");
  } catch (error) {
    console.error("Map search failed:", error);
    return [];
  }
};

export const analyzeNailImage = async (base64Image: string): Promise<string> => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { text: "Scan these nails. Give a professional health assessment and suggest a 'Sparkle Signature' design. Be detailed and trendy! Remember: NO ASTERISKS, use numbered lists." }
        ]
      },
      config: { systemInstruction: SYSTEM_INSTRUCTION }
    });
    return response.text || "I couldn't get a clear look at those gorgeous hands. Try again?";
  } catch (error) {
    return "The salon is a bit busy! Give me a second and try scanning again.";
  }
};
