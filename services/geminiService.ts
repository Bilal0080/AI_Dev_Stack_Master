import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
// We will handle the "missing api key" error gracefully in the UI components
let ai: GoogleGenAI | null = null;
try {
  if (apiKey) {
    ai = new GoogleGenAI({ apiKey });
  }
} catch (error) {
  console.error("Failed to initialize GoogleGenAI", error);
}

export const generateGeminiResponse = async (prompt: string, modelId: string = 'gemini-2.5-flash') => {
  if (!ai) {
    throw new Error("API Key is missing or invalid. Please ensure process.env.API_KEY is set.");
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        // Optional: add system instructions if this was a chatbot specific to the guide
        systemInstruction: "You are an expert AI DevOps Engineer assisting a user in setting up their development environment.",
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
