
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "../types";

const BRAND_TEXT = "WIFI Wien KI";

export const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Mandatory integration of the brand text as per user requirement
  const augmentedPrompt = `${prompt}. You must prominently and aesthetically feature the text "${BRAND_TEXT}" within the image, integrated naturally into the composition. Ensure the text is clear and legible.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: augmentedPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
        },
      },
    });

    let imageUrl = '';
    
    // Check all candidates and parts for inlineData
    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          imageUrl = `data:image/png;base64,${base64EncodeString}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      throw new Error("No image was returned from the API.");
    }

    return imageUrl;
  } catch (error) {
    console.error("Image generation failed:", error);
    throw error;
  }
};
