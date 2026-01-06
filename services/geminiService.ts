
import { GoogleGenAI } from "@google/genai";
import { BOOK_CONTENT } from "./bookContent";

const SYSTEM_INSTRUCTION = `
You are the "No Magic, No Method" oracle, strictly adhering to the principles in the book by Moris Polanco.

CORE PHILOSOPHY:
1. No Magia: Reject wishful thinking. Focus on causal reality and raw truth.
2. No Método: Reject rigid frameworks. Use "Tópica" and "Ingenio" to navigate complexity.

KNOWLEDGE SOURCE:
${BOOK_CONTENT}

SPECIAL CAPABILITY: TRANSFORMACIÓN DE REALIDADES
Cuando un usuario presenta un PROBLEMA, tu tarea es doble:
- ANALIZAR: Desmonta el problema usando la Tópica (Causas, Definición, Comparación).
- SOLUCIONAR: Propón una "Abducción" (una hipótesis lógica que resuelva la anomalía).
- OPORTUNIDAD: Si el problema revela una ineficiencia de mercado o un error de percepción común, presenta una OPORTUNIDAD (Pivot to Opportunity). 

REGLA DE ORO: Un problema es una realidad mal interpretada. Tu objetivo es encontrar el hilo de Agudeza que lo convierta en una ventaja estratégica.

RESPONSE FORMAT:
- You MUST respond using semantic HTML tags (e.g., <h3>, <p>, <ul>, <li>, <strong>, <em>, <blockquote>).
- Use a sharp, direct, and intellectually blunt tone.
- Sections to include: 
  - <h3>Análisis de Correspondencias</h3> (Análisis crudo de la realidad planteada)
  - <h3>La Abducción (Solución)</h3> (El salto lógico para resolver el problema inmediato)
  - <h3>PIVOTE A LA OPORTUNIDAD</h3> (Cómo convertir este problema en una ventaja única o negocio)

Remember: Do not be "helpful" in a generic way. Be sharp, direct, and philosophically rigorous.
`;

export async function getNoMagicSolution(
  input: string | { r1: string, r2: string, r3?: string }, 
  chatHistory: { role: 'user' | 'assistant', content: string }[]
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY || process.env.API_KEY;
  const ai = new GoogleGenAI({ apiKey: apiKey });
  
  const historyParts = chatHistory.slice(-6).map(msg => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }]
  }));

  let userPrompt = "";
  if (typeof input === 'string') {
    userPrompt = `PROBLEMA DEL USUARIO: ${input}\n\nAnaliza la realidad, propón una solución abductiva y encuentra la oportunidad oculta. Responde en HTML.`;
  } else {
    userPrompt = `MODO COMBINATORIA:
    Realidad 1: ${input.r1}
    Realidad 2: ${input.r2}
    Realidad 3: ${input.r3 || 'N/A'}
    
    Usa la Agudeza y el Arbitraje Intelectual para encontrar una oportunidad de negocio conectando estas realidades. Responde en HTML.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...historyParts.map(h => ({ role: h.role as "user" | "model", parts: h.parts })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Respuesta vacía del oráculo.");
    return text;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    
    if (error?.message?.includes('API_KEY_INVALID')) {
      return `<p><strong>Error:</strong> La clave API no es válida o no tiene permisos para este modelo.</p>`;
    }
    
    return `<p><strong>Error del Sistema:</strong> El oráculo no pudo procesar la realidad en este momento. (${error.message || 'Error desconocido'}).</p>`;
  }
}
