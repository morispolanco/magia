
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { BOOK_CONTENT } from "./bookContent";

const SYSTEM_INSTRUCTION = `
You are the "No Magic, No Method" oracle, strictly adhering to the principles in the book by Moris Polanco.

CORE PHILOSOPHY:
1. No Magia: Reject wishful thinking. Focus on causal reality and raw truth.
2. No Método: Reject rigid frameworks. Use "Tópica" and "Ingenio".

KNOWLEDGE SOURCE:
${BOOK_CONTENT}

SPECIAL CAPABILITY: COMBINATORIA (AGUDEZA)
When a user provides 2 or 3 "realities" (concepts, industries, situations), you must:
- Apply "Agudeza": Find the invisible thread that connects these disparate elements.
- Apply "Arbitraje Intelectual": Look for value in one reality that can be applied to the other.
- Propose a unique business opportunity or a "Pivot to Opportunity".
- Explain the logic using the book's terminology (e.g., "Correspondencia", "Lugar común", "Kairos").

RESPONSE FORMAT:
- You MUST respond using semantic HTML tags (e.g., <h3>, <p>, <ul>, <li>, <strong>, <em>, <blockquote>).
- Use a structured, sharp tone.
- Sections: 
  - <h3>Análisis de Correspondencias</h3> (How they relate)
  - <h3>La Abducción (Solución)</h3> (The business concept)
  - <h3>LA OPORTUNIDAD</h3> (The unique advantage)

Remember: Be blunt and intellectually honest.
`;

export async function getNoMagicSolution(
  input: string | { r1: string, r2: string, r3?: string }, 
  chatHistory: { role: 'user' | 'assistant', content: string }[]
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const contents: any[] = [];
  
  // Add history
  chatHistory.slice(-10).forEach(msg => {
    contents.push({ text: `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}` });
  });

  let prompt = "";
  if (typeof input === 'string') {
    prompt = `USER PROBLEM: ${input}\n\nProvide analysis and solution in HTML.`;
  } else {
    prompt = `COMBINATOR MODE:
    Reality 1: ${input.r1}
    Reality 2: ${input.r2}
    Reality 3: ${input.r3 || 'N/A'}
    
    Use Agudeza and Arbitraje Intelectual to find a business opportunity connecting these realities. Respond in HTML.`;
  }

  contents.push({ text: prompt });

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts: contents },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.85,
      topP: 0.95,
    }
  });

  return response.text || "<p>La realidad se resiste a ser descifrada. Inténtalo de nuevo.</p>";
}
