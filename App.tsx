
import React, { useState, useEffect } from 'react';
import { Message } from './types';
import ChatInterface from './components/ChatInterface';

const STORAGE_KEY = 'nomagic_chat_history';

const App: React.FC = () => {
  // Initialize state from localStorage if available
  const [messages, setMessages] = useState<Message[]>(() => {
    const savedHistory = localStorage.getItem(STORAGE_KEY);
    if (savedHistory) {
      try {
        return JSON.parse(savedHistory);
      } catch (error) {
        console.error("Failed to parse chat history from localStorage:", error);
        return [];
      }
    }
    return [];
  });

  // Persist messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const resetSession = () => {
    if (window.confirm("¿Estás seguro de que deseas borrar todo el historial del chat?")) {
      setMessages([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <ChatInterface 
        messages={messages} 
        setMessages={setMessages} 
        onReset={resetSession}
      />

      <footer className="mt-8 text-xs text-neutral-600 mono uppercase tracking-widest text-center max-w-lg">
        "La realidad no tiene atajos. La estructura no tiene secretos."
        <br/>
        <span className="opacity-50 mt-1 block">Basado en "Ni Magia Ni Método" de Moris Polanco</span>
      </footer>
    </div>
  );
};

export default App;
