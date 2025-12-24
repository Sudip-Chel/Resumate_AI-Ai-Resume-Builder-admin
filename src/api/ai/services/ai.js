import { GoogleGenAI } from "@google/genai";

console.log("USING @google/genai SDK");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

export default {
  async generate(prompt) {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // ✅ fallback
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    return response.text;
  },
};
