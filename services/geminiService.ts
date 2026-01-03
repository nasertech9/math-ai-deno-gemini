
import { GoogleGenAI, Type } from "@google/genai";
import { MathSolution } from "../types";

export const solveMathProblem = async (problem: string): Promise<MathSolution> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  
  // Gemini 3 Pro is excellent for complex reasoning and math.
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Solve this math problem accurately and provide step-by-step explanations. 
    Use LaTeX for all mathematical expressions (surround them with $$). 
    Ensure the final answer is clearly stated.
    Problem: ${problem}`,
    config: {
      temperature: 0.1, // Low temperature for high accuracy in math
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          finalAnswer: {
            type: Type.STRING,
            description: "The final concise answer to the problem, using LaTeX where appropriate."
          },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Short title of the step" },
                explanation: { type: Type.STRING, description: "Detailed explanation of what was done in this step" },
                formula: { type: Type.STRING, description: "The LaTeX formula or derivation for this step" }
              },
              required: ["title", "explanation"]
            }
          }
        },
        required: ["finalAnswer", "steps"]
      }
    }
  });

  const resultStr = response.text;
  const parsed = JSON.parse(resultStr);

  return {
    id: crypto.randomUUID(),
    question: problem,
    finalAnswer: parsed.finalAnswer,
    steps: parsed.steps,
    timestamp: Date.now()
  };
};
