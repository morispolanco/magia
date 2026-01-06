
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
  // Using the API key from environment variables as requested
  const apiKey = process.env.API_KEY;
  const endpoint = "https://openrouter.ai/api/v1/chat/completions";
  const model = "xiaomi/mimo-v2-flash:free";

  if (!apiKey) {
    return "<p><strong>Error de Configuración:</strong> No se encontró la API Key en el servidor. Contacta al administrador.</p>";
  }

  const messages: { role: string; content: string }[] = [
    { role: "system", content: SYSTEM_INSTRUCTION }
  ];

  chatHistory.slice(-10).forEach(msg => {
    messages.push({ 
      role: msg.role === 'assistant' ? 'assistant' : 'user', 
      content: msg.content 
    });
  });

  let userPrompt = "";
  if (typeof input === 'string') {
    userPrompt = `USER PROBLEM: ${input}\n\nProvide analysis and solution in HTML.`;
  } else {
    userPrompt = `COMBINATOR MODE:
    Reality 1: ${input.r1}
    Reality 2: ${input.r2}
    Reality 3: ${input.r3 || 'N/A'}
    
    Use Agudeza and Arbitraje Intelectual to find a business opportunity connecting these realities. Respond in HTML.`;
  }

  messages.push({ role: "user", content: userPrompt });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "omit",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://nomagicnomethod.app",
        "X-Title": "No Magic No Method Chatbot"
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        temperature: 0.8,
        top_p: 0.9
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API Error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;
    
    return text || "<p>La realidad se resiste a ser descifrada. Inténtalo de nuevo.</p>";
  } catch (error) {
    console.error("OpenRouter Service Error:", error);
    return `<p><strong>Error del Sistema:</strong> ${error instanceof Error ? error.message : 'Error desconocido'}. Revisa la conexión con OpenRouter.</p>`;
  }
}
