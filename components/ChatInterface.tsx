
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { getOpenRouterSolution } from '../services/openRouterService';

interface ChatInterfaceProps {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  onReset: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, setMessages, onReset }) => {
  const [mode, setMode] = useState<'direct' | 'combinator'>('direct');
  const [input, setInput] = useState('');
  const [realities, setRealities] = useState({ r1: '', r2: '', r3: '' });
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    let userMessageContent = "";
    let payload: string | { r1: string, r2: string, r3?: string };

    if (mode === 'direct') {
      if (!input.trim()) return;
      userMessageContent = input;
      payload = input;
    } else {
      if (!realities.r1.trim() || !realities.r2.trim()) return;
      userMessageContent = `Combinando: "${realities.r1}" + "${realities.r2}"${realities.r3 ? ` + "${realities.r3}"` : ""}`;
      payload = realities;
    }

    const userMessage: Message = { role: 'user', content: userMessageContent };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    if (mode === 'combinator') setRealities({ r1: '', r2: '', r3: '' });
    setIsLoading(true);

    try {
      const solution = await getOpenRouterSolution(payload, messages);
      const assistantMessage: Message = { role: 'assistant', content: solution };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `<h3>Error de Realidad</h3><p>El oráculo ha fallado: ${error.message || 'Anomalía desconocida'}.</p>` 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl h-[85vh] flex flex-col bg-neutral-900 border border-neutral-800 rounded-lg shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-black">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">Ni Magia Ni Método</h3>
            <p className="text-[10px] mono text-neutral-500 uppercase">ORÁCULO PRUDENCIAL V2</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex bg-neutral-800 rounded p-1">
            <button 
              onClick={() => setMode('direct')}
              className={`px-3 py-1 text-[10px] mono uppercase rounded transition-all ${mode === 'direct' ? 'bg-white text-black' : 'text-neutral-500 hover:text-white'}`}
            >
              Problema
            </button>
            <button 
              onClick={() => setMode('combinator')}
              className={`px-3 py-1 text-[10px] mono uppercase rounded transition-all ${mode === 'combinator' ? 'bg-white text-black' : 'text-neutral-500 hover:text-white'}`}
            >
              Combinador
            </button>
          </div>
          <button 
            onClick={onReset}
            className="text-[10px] mono bg-red-900/20 text-red-400 hover:bg-red-900/40 hover:text-red-300 transition-colors border border-red-900/50 px-3 py-1 rounded font-bold uppercase"
          >
            BORRAR CHAT
          </button>
        </div>
      </div>

      {/* Messages & Intro */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth bg-[#0d0d0d]"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center space-y-8">
            <div className="text-center max-w-2xl">
              <h2 className="text-3xl font-black uppercase mb-4 tracking-tighter text-white">
                El Oráculo de la Realidad
              </h2>
              <p className="text-sm text-neutral-400 mono leading-relaxed">
                Este chatbot aplica los principios de <strong>"Ni Magia Ni Método"</strong> de Moris Polanco. 
                No es un buscador de respuestas fáciles, sino un catalizador de <em>Agudeza</em>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              <div className="bg-neutral-800/50 p-4 border border-neutral-700 rounded">
                <h4 className="text-[10px] font-bold text-emerald-400 uppercase mb-2 mono">¿Qué hace?</h4>
                <p className="text-xs text-neutral-300">
                  Desmonta problemas reales usando la <strong>Tópica</strong> para encontrar soluciones abductivas u oportunidades de mercado ocultas (Pivots).
                </p>
              </div>
              <div className="bg-neutral-800/50 p-4 border border-neutral-700 rounded">
                <h4 className="text-[10px] font-bold text-emerald-400 uppercase mb-2 mono">Diferenciador</h4>
                <p className="text-xs text-neutral-300">
                  Rechaza los métodos rígidos. Utiliza el <strong>Ingenio</strong> para conectar realidades inconexas y el <strong>Arbitraje Intelectual</strong>.
                </p>
              </div>
              <div className="bg-neutral-800/50 p-4 border border-neutral-700 rounded">
                <h4 className="text-[10px] font-bold text-emerald-400 uppercase mb-2 mono">Originalidad</h4>
                <p className="text-xs text-neutral-300">
                  Es un <strong>motor barroco de invención</strong>: prefiere la conjetura prudencial y el juicio situado a la verificación lógica estéril.
                </p>
              </div>
            </div>

            <p className="text-[10px] text-neutral-600 uppercase tracking-[0.2em] animate-pulse">
              Selecciona un modo abajo para comenzar la abducción
            </p>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-lg p-5 ${
              msg.role === 'user' 
                ? 'bg-neutral-800 border border-neutral-700 text-neutral-100' 
                : 'bg-black border border-neutral-800 text-neutral-200 shadow-lg'
            }`}>
              <div className="text-[10px] mono uppercase text-neutral-500 mb-2">
                {msg.role === 'user' ? 'Input de Realidad' : 'Oráculo Prudencial'}
              </div>
              <div 
                className="leading-relaxed prose prose-invert prose-sm max-w-none prose-headings:tracking-tighter prose-headings:uppercase prose-h3:text-emerald-400"
                dangerouslySetInnerHTML={{ __html: msg.content }}
              />
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-black border border-neutral-800 p-5 rounded-lg">
              <div className="flex space-x-2">
                <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 bg-black border-t border-neutral-800">
        {mode === 'direct' ? (
          <div className="relative flex items-center">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe tu situación real o problema..."
              className="w-full bg-neutral-900 border border-neutral-700 rounded-lg py-4 pl-4 pr-16 focus:border-white focus:outline-none transition-all text-neutral-200 text-sm"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-2 bg-white text-black rounded-md hover:bg-neutral-200 disabled:bg-neutral-700 disabled:text-neutral-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input 
                type="text"
                value={realities.r1}
                onChange={(e) => setRealities({...realities, r1: e.target.value})}
                placeholder="Realidad A (ej. Logística)"
                className="bg-neutral-900 border border-neutral-700 rounded p-3 text-sm focus:border-emerald-500 outline-none"
              />
              <input 
                type="text"
                value={realities.r2}
                onChange={(e) => setRealities({...realities, r2: e.target.value})}
                placeholder="Realidad B (ej. Apicultura)"
                className="bg-neutral-900 border border-neutral-700 rounded p-3 text-sm focus:border-emerald-500 outline-none"
              />
              <input 
                type="text"
                value={realities.r3}
                onChange={(e) => setRealities({...realities, r3: e.target.value})}
                placeholder="Realidad C (Opcional)"
                className="bg-neutral-900 border border-neutral-700 rounded p-3 text-sm focus:border-emerald-500 outline-none"
              />
            </div>
            <button 
              type="submit"
              disabled={!realities.r1.trim() || !realities.r2.trim() || isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded uppercase tracking-widest transition-colors disabled:bg-neutral-800 disabled:text-neutral-600"
            >
              Hallar Correspondencia
            </button>
          </div>
        )}
        <p className="text-[9px] mono text-neutral-600 mt-2 text-center uppercase tracking-tight">
          La realidad no es un dato, es una interpretación aguda.
        </p>
      </form>
    </div>
  );
};

export default ChatInterface;
