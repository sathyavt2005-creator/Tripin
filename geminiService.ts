
import { GoogleGenAI } from "@google/genai";

export const getTravelRecommendation = async (prompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional travel advisor. Provide concise, friendly, and practical travel advice, itineraries, and packing lists.",
        temperature: 0.7,
      },
    });
    return response.text || "I couldn't generate a response at this time. Please try again.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error: Could not connect to the AI travel assistant.";
  }
};
