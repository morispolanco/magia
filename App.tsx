
import React, { useState } from 'react';
import { AppStage, Message } from './types';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [stage] = useState<AppStage>(AppStage.CHAT);
  const [messages, setMessages] = useState<Message[]>([]);

  const resetSession = () => {
    setMessages([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      {stage === AppStage.CHAT && (
        <ChatInterface 
          messages={messages} 
          setMessages={setMessages} 
          onReset={resetSession}
        />
      )}

      <footer className="mt-8 text-xs text-neutral-600 mono uppercase tracking-widest text-center max-w-lg">
        "La realidad no tiene atajos. La estructura no tiene secretos."
        <br/>
        <span className="opacity-50 mt-1 block">Basado en "Ni Magia Ni Método" de Moris Polanco</span>
      </footer>
    </div>
  );
};

export default App;
