"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize with your API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function predictHerb(base64Image: string) {
  try {
    // 1. Using Gemini 3 Flash (Latest 2026 Release)
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3-flash-preview"
    });

    // 2. FIXED: Resilient Base64 Extraction
    // This handles both "data:image/jpeg;base64,xxxx" and raw "xxxx"
    const base64Data = base64Image.includes(",") 
      ? base64Image.split(",")[1] 
      : base64Image;

    if (!base64Data || base64Data.length < 10) {
      throw new Error("Image data is empty or invalid");
    }

    const prompt = `
      Identify the herb in this image. 
      Return ONLY a JSON object with:
      "herb": "Name",
      "confidence": 95,
      "description": "Short explanation"
    `;

    console.log('Sending image to Gemini API. Data length:', base64Data.length);
    
    // 3. API Call
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg",
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();
    
    // 4. Clean Markdown formatting if the AI includes it
    const cleanedJson = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleanedJson);
    
    // Validate required fields
    if (!parsed.herb || parsed.confidence === undefined || !parsed.description) {
      throw new Error("Invalid response format from AI model");
    }
    
    return {
      herb: parsed.herb,
      confidence: Math.min(100, Math.max(0, Number(parsed.confidence))), // Ensure 0-100 range
      description: parsed.description
    };

  } catch (error: any) {
    console.error("Gemini 3 API Error:", error.message);
    return { 
      herb: "Analysis Failed", 
      confidence: 0, 
      description: error.message.includes("API key") 
        ? "API authentication failed. Please check your API key."
        : "Please ensure your camera is clear and try again."
    };
  }
}
