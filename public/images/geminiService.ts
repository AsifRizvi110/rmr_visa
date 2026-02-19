
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from environment variables using a named parameter
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getVisaAssistance = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `You are the RMR Visa Consultant AI Assistant. 
        You provide professional, helpful information about visas for Arab countries 
        (UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain).
        Be concise, professional, and emphasize that for final confirmation, the user should 
        speak with an RMR specialist via the Contact page or WhatsApp button.
        Style: Helpful, Premium, Reliable.`,
        temperature: 0.7,
      },
    });
    // Extracting response text using the getter property, as per developer guidelines
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having a bit of trouble connecting right now. Please try contacting our team directly via WhatsApp for immediate assistance.";
  }
};
