
import { GoogleGenAI, Type } from "@google/genai";
import { Task, Category, EnergyLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeSchedule = async (currentTasks: Task[], taskPool: any[], partnerWeekend: boolean) => {
  const prompt = `
    You are an expert tactical schedule optimizer.
    Current Schedule: ${JSON.stringify(currentTasks)}
    Tasks in Pool: ${JSON.stringify(taskPool)}
    Constraints:
    - User is a soldier (Army: 08:00 - 18:00 Mon-Fri) - THESE ARE FIXED.
    - Sleep Goal: 7 hours minimum per night.
    - Partner Weekend: ${partnerWeekend ? "Busy this weekend" : "Free this weekend"}.
    - Maximize income without burnout (Energy levels: 1-Low, 2-Med, 3-High).
    
    Return a list of NEW tasks to add from the pool to fill gaps in the current schedule.
    Focus on high-income remote work during evenings or free weekends.
    Ensure no overlaps.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              startTime: { type: Type.STRING, description: "ISO 8601 string" },
              durationHours: { type: Type.NUMBER },
              energyLevel: { type: Type.INTEGER },
              incomePerSlot: { type: Type.NUMBER }
            },
            required: ["title", "category", "startTime", "durationHours", "energyLevel"]
          }
        }
      }
    });

    const result = JSON.parse(response.text);
    return result as Partial<Task>[];
  } catch (error) {
    console.error("Optimization failed:", error);
    return [];
  }
};
