
import { GoogleGenAI } from "@google/genai";

export const getAIHelp = async (query: string) => {
  try {
    // Initializing GoogleGenAI directly with process.env.API_KEY as per coding guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert career counselor for the "DREAM JOB" education platform. Balram Sir is the lead instructor. Answer this student query concisely and encouragingly: ${query}`,
      config: {
        temperature: 0.7,
        topP: 0.95,
        // Removed maxOutputTokens to adhere to guidelines since thinkingBudget was not specified
      }
    });

    // Access the .text property directly (not a method) as per guidelines
    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI Assistant. Please try again later.";
  }
};
