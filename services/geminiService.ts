
import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL, ACADEMIC_SYSTEM_PROMPT } from "../constants";
import { AnalysisRequest, UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePaperContent = async (
  request: AnalysisRequest, 
  userProfile: UserProfile
): Promise<string> => {
  try {
    // Construct User Context String
    const userContextStr = `
    Role: ${userProfile.role || 'PhD Student'}
    Research Interests: ${userProfile.researchInterests || 'General Quantitative Marketing'}
    User Name: ${userProfile.name || 'Researcher'}
    `;

    // Inject context into system prompt
    const systemPrompt = ACADEMIC_SYSTEM_PROMPT.replace('{{USER_CONTEXT}}', userContextStr);

    const parts: any[] = [];

    // Add text prompt
    parts.push({
      text: "Please analyze the following academic paper content according to the strict protocol provided."
    });

    // Add content based on type
    if (request.type === 'pdf') {
      parts.push({
        inlineData: {
          mimeType: 'application/pdf',
          data: request.content // Base64 string
        }
      });
    } else {
      parts.push({
        text: request.content
      });
    }

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          role: 'user',
          parts: parts
        }
      ],
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.2, // Low temperature for analytical rigor
      }
    });

    if (!response.text) {
      throw new Error("No analysis generated.");
    }

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
