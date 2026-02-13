
import { GoogleGenAI } from "@google/genai";

export const performAiTransformation = async (text: string, prompt: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key not found");

  const ai = new GoogleGenAI({ apiKey });
  const model = 'gemini-3-flash-preview';

  const systemInstruction = `You are "AI Mechanic", a world-class text manipulation tool. 
  The user will provide a block of text and an instruction. 
  Perform exactly what is asked. 
  DO NOT add preamble like "Sure, here is the text". 
  Output ONLY the resulting transformed text.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `INSTRUCTION: ${prompt}\n\nTEXT:\n${text}`,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    return response.text || "Error: No response from AI";
  } catch (error) {
    console.error("AI Transformation Error:", error);
    throw error;
  }
};
