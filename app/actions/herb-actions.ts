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

    // 2. Enhanced Base64 Extraction and Validation
    let base64Data: string;
    
    // Check if it's a data URL (starts with 'data:image/')
    if (base64Image.startsWith('data:image/')) {
      const parts = base64Image.split(',');
      if (parts.length < 2) {
        throw new Error("Invalid data URL format: missing comma separator");
      }
      base64Data = parts[1];
    } else {
      // Assume it's already a raw base64 string
      base64Data = base64Image;
    }

    // Validate base64 data
    if (!base64Data || base64Data.length < 100) { // Increased minimum length check
      console.error('Invalid base64 data:', base64Data ? `${base64Data.substring(0, 30)}...` : 'empty');
      throw new Error("Image data is too small or invalid");
    }

    // 3. Prepare the prompt with strict JSON format
    const prompt = `
      Analyze this image of a plant and return a JSON object with the following structure:
      {
        "herb": "The most likely name of the plant",
        "confidence": 95,
        "description": "A brief description of the plant"
      }
      
      Important:
      - Return ONLY the JSON object, no other text
      - Ensure the JSON is properly formatted
      - If the image doesn't contain a plant, set "herb" to "Not a plant"
      - Confidence should be between 0-100
    `;

    console.log('Sending image to Gemini API. Data length:', base64Data.length);
    
    // 4. API Call with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
    
    try {
      const result = await model.generateContent([
        {
          text: prompt
        },
        {
          inlineData: {
            data: base64Data,
            mimeType: "image/jpeg",
          },
        },
      ], {
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);

      const response = await result.response;
      const text = response.text().trim();
      
      // 5. Clean and parse the response
      let jsonText = text;
      // Try to extract JSON if it's wrapped in markdown
      const jsonMatch = text.match(/```(?:json)?\n([\s\S]*?)\n```/);
      if (jsonMatch) {
        jsonText = jsonMatch[1];
      }
      
      // Clean up any remaining markdown or special characters
      jsonText = jsonText.replace(/```/g, '').trim();
      
      console.log('Raw response:', jsonText);
      
      const parsed = JSON.parse(jsonText);
      
      // Validate required fields with fallbacks
      return {
        herb: parsed.herb || "Unknown plant",
        confidence: Math.min(100, Math.max(0, Number(parsed.confidence) || 0)),
        description: parsed.description || "No description available"
      };
      
    } catch (apiError: any) {
      clearTimeout(timeoutId);
      console.error("API Error:", apiError);
      throw new Error(apiError.message || "Failed to process image with AI");
    }

  } catch (error: any) {
    console.error("Error in predictHerb:", error);
    return { 
      herb: "Error", 
      confidence: 0, 
      description: error.message || "An error occurred while analyzing the image"
    };
  }
}
