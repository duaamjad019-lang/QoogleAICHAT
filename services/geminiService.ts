import { GoogleGenAI } from "@google/genai";
import { type Source } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface GeminiResponse {
  text: string;
  sources: Source[];
}

export async function getChatResponse(prompt: string): Promise<GeminiResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    const text = response.text;
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources: Source[] = rawChunks
      .map(chunk => chunk.web)
      .filter((web): web is { uri: string; title: string; } => !!web && !!web.uri && !!web.title);

    return { text, sources };

  } catch (error) {
    console.error("Error calling QOOGLE API:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      text: `Sorry, I encountered an error. Please try again. \n\n**Error:** ${errorMessage}`,
      sources: [],
    };
  }
}