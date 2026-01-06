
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

export async function getOpenRouterSolution(
  input: string | { r1: string, r2: string, r3?: string }, 
  chatHistory: { role: 'user' | 'assistant', content: string }[]
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY not found in environment.");
  }

  const messages = [
    { role: "system", content: SYSTEM_INSTRUCTION },
    ...chatHistory.map(msg => ({
      role: msg.role,
      content: msg.content
    }))
  ];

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

  messages.push({ role: "user", content: userPrompt });

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      credentials: "omit",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "No Magic No Method Chatbot"
      },
      body: JSON.stringify({
        model: "xiaomi/mimo-v2-flash:free",
        messages: messages,
        temperature: 0.7,
        top_p: 0.95
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API Error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;
    
    if (!text) throw new Error("Empty response from OpenRouter.");
    return text;

  } catch (error: any) {
    console.error("OpenRouter Service Error:", error);
    throw error;
  }
}
