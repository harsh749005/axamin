import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_GENAI_API_KEY,
});

async function main(userMessage) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: userMessage,
    config: {
      thinkingConfig: {
        thinkingBudget: 0, // Disables thinking
      },
    },
  });

  // Extract the text from the response
  return (
    response.text ||
    response.candidates?.[0]?.content?.parts?.[0]?.text ||
    "No response"
  );
}

export default main;
