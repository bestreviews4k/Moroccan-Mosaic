import { GoogleGenAI, Type, Schema } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to get a word puzzle
export const fetchWordPuzzle = async (): Promise<{ word: string; definition: string; hint: string } | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Generate a single word related to Moroccan culture (e.g., places, objects, food, customs). Provide the word, a clear definition, and a helpful hint. The word should be between 4 and 8 letters long.',
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            definition: { type: Type.STRING },
            hint: { type: Type.STRING },
          },
          required: ["word", "definition", "hint"],
        },
      },
    });
    
    if (response.text) {
      return JSON.parse(response.text);
    }
    return null;
  } catch (error) {
    console.error("Gemini Word API Error:", error);
    // Fallback
    return {
      word: "KASBAH",
      definition: "A type of medina, Islamic city, or fortress (citadel).",
      hint: "A fortress with high walls."
    };
  }
};

// Helper for Sahara Adventure Riddles
export const fetchAdventureRiddle = async (currentLocation: string, nextLocation: string): Promise<string> => {
  try {
    const prompt = `We are travelling in Morocco from ${currentLocation} to ${nextLocation}. Write a short, poetic riddle (maximum 2 sentences) where the answer is the destination city: "${nextLocation}". Do not include the answer in the riddle itself.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || `I am a city known for... (Error loading riddle for ${nextLocation})`;
  } catch (error) {
    console.error("Gemini Adventure API Error:", error);
    return `Guess the next stop after ${currentLocation}!`;
  }
};

// Helper helper to check answer loosely
export const checkRiddleAnswer = async (question: string, userAnswer: string, correctAnswer: string): Promise<boolean> => {
    // Simple client-side check usually suffices, but we can use AI for semantic matching if needed.
    // For this app, we will do exact match in the component to save tokens/latency, 
    // but let's provide a strict "Is this close enough?" helper if user types "Marrakech" vs "Marrakesh".
    
    const normUser = userAnswer.toLowerCase().trim();
    const normCorrect = correctAnswer.toLowerCase().trim();
    
    if (normUser === normCorrect) return true;
    
    // Levenshtein distance or simple inclusion check
    if (normCorrect.includes(normUser) && normUser.length > 3) return true;
    
    return false;
};