import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function processCommand(query: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [{ text: `You are Echo, an Autonomous Sustainability Officer. The user has entered a command in a command bar. Analyze the intent and provide a brief AI insight. 
          
          Query: "${query}"
          
          Provide a response in JSON format:
          {
            "intent": "string",
            "insight": "string",
            "action": "string (e.g. SHOW_CHART, NAVIGATE_GEO, RUN_SIMULATION, NONE)"
          }` }]
        }
      ],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Command Error:", error);
    return { intent: "Error", insight: "Neural link interrupted. Please retry vector identification.", action: "NONE" };
  }
}

export async function generateSustainabilitySummary(actions: string[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [{ text: `As Echo, generate an executive summary for these sustainability actions: ${actions.join(', ')}. Keep it futuristic, intelligent, and decisive. 2 sentences max.` }]
        }
      ],
    });

    return response.text;
  } catch (error) {
    return "Neural synthesis failed. Manual oversight recommended.";
  }
}

export async function generateMicroActions(goal: string, targetYear: number) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [{ text: `As Echo, break down this goal into 4 micro-actions: "${goal}" by year ${targetYear}. 
          Return a JSON array of objects: { "title": string, "impact": string, "category": string }.
          Available categories: Operational, Infrastructure, Policy, Energy.` }]
        }
      ],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Micro-actions error:", error);
    return [];
  }
}
