import { GoogleGenAI, Type } from "@google/genai";
import { District, AnalysisReport } from "../types";

const apiKey = process.env.API_KEY || ''; // Injected by environment
const ai = new GoogleGenAI({ apiKey });

/**
 * Predicts disaster impact based on weather data using Gemini Thinking model (if available) or standard model.
 */
export const predictDisasterImpact = async (district: District): Promise<string> => {
  if (!apiKey) return "API Key missing. Cannot generate prediction.";

  try {
    const prompt = `
      Analyze the following weather data for ${district.name}, Andhra Pradesh:
      Temperature: ${district.weather.temp}°C
      Rainfall: ${district.weather.rainfall}mm
      Wind Speed: ${district.weather.windSpeed}km/h
      Population: ${district.population}

      Current Alert Level: ${district.alertLevel}

      Provide a concise 2-sentence early warning assessment. 
      If risk is high, suggest immediate actions for local authorities.
      Focus on potential floods, cyclones, or heatwaves relevant to AP geography.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "No prediction available.";
  } catch (error) {
    console.error("Gemini Prediction Error:", error);
    return "AI Service Unavailable for Prediction.";
  }
};

/**
 * Analyzes an image for damage assessment.
 */
export const analyzeDamageImage = async (base64Image: string, districtId: string): Promise<Partial<AnalysisReport>> => {
    if (!apiKey) throw new Error("API Key missing");

    try {
        // Remove header if present (data:image/jpeg;base64,)
        const base64Data = base64Image.split(',')[1] || base64Image;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: 'image/jpeg',
                            data: base64Data
                        }
                    },
                    {
                        text: `Analyze this image from a disaster site in Andhra Pradesh (District ID: ${districtId}). 
                        Return a JSON object with the following fields:
                        - damageScore (number 0-100)
                        - summary (string, brief description of damage)
                        - hazards (array of strings, visible dangers like 'fallen power lines', 'flood water')
                        - recommendedActions (array of strings, e.g., 'Evacuate area', 'Send medical team')`
                    }
                ]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        damageScore: { type: Type.NUMBER },
                        summary: { type: Type.STRING },
                        hazards: { type: Type.ARRAY, items: { type: Type.STRING } },
                        recommendedActions: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                }
            }
        });

        const text = response.text;
        if (!text) throw new Error("Empty response from AI");
        
        return JSON.parse(text);

    } catch (error) {
        console.error("Gemini Image Analysis Error:", error);
        throw error;
    }
};

/**
 * Validates a news snippet for misinformation.
 */
export const verifyNews = async (newsText: string): Promise<{verified: boolean, reasoning: string}> => {
    if (!apiKey) return { verified: false, reasoning: "API Key Missing" };

    try {
        const prompt = `
            Act as a Disaster Misinformation Filter for Andhra Pradesh.
            Analyze this news snippet: "${newsText}"
            
            Determine if this sounds like a plausible official alert based on standard protocol or if it has signs of fear-mongering/fake news.
            
            Return JSON:
            { "verified": boolean, "reasoning": string }
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });

        return JSON.parse(response.text || '{}');
    } catch (e) {
        return { verified: false, reasoning: "AI Verification Failed" };
    }
}
