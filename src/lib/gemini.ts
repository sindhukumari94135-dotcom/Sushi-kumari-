import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateColoringPage(prompt: string): Promise<string | null> {
  const enhancedPrompt = `Black and white coloring book page, heavy clean black line art on pure white background, no gray shading, no gradients, high contrast, minimalist, simple for kids. Subject: ${prompt}`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [{ text: enhancedPrompt }],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("AI Generation Error:", error);
  }
  return null;
}
