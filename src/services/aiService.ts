import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function solveWithAI(expression: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `You are a mathematical expert. Solve the following expression or problem: "${expression}". 
      Provide a clear, step-by-step explanation if it's complex. 
      Format your response in Markdown. 
      If it's a simple calculation, just give the result first, then the explanation.`,
      config: {
        temperature: 0.2,
      }
    });

    return response.text || "Sorry, I couldn't solve that.";
  } catch (error) {
    console.error("AI Error:", error);
    return "An error occurred while consulting the AI.";
  }
}
