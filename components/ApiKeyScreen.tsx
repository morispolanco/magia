
import React, { useState } from 'react';

interface ApiKeyScreenProps {
  onKeySubmit: (key: string) => void;
}

const ApiKeyScreen: React.FC<ApiKeyScreenProps> = ({ onKeySubmit }) => {
  const [key, setKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim().startsWith('sk-or-')) {
      onKeySubmit(key.trim());
    } else {
      alert('Por favor, ingresa una clave válida de OpenRouter (debe empezar con sk-or-)');
    }
  };

  return (
    <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 p-8 rounded-lg shadow-2xl">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold tracking-tighter uppercase mb-2">Configuración de API</h2>
        <p className="text-neutral-500 text-sm mono">Ingresa tu API Key de OpenRouter</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs uppercase mono text-neutral-400 mb-2">OpenRouter API Key</label>
          <input 
            type="password" 
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full bg-black border border-neutral-700 p-3 rounded focus:border-white transition-colors outline-none text-white text-sm"
            placeholder="sk-or-v1-..."
          />
          <p className="text-[10px] text-neutral-600 mt-2 mono">
            Usaremos el modelo: xiaomi/mimo-v2-flash:free
          </p>
        </div>

        <button 
          type="submit"
          className="w-full bg-emerald-600 text-white font-bold py-3 rounded uppercase tracking-widest hover:bg-emerald-500 transition-colors"
        >
          Conectar Oráculo
        </button>
      </form>
      
      <div className="mt-6 pt-4 border-t border-neutral-800 text-[10px] text-neutral-600 text-center uppercase mono">
        Tus credenciales se mantienen solo en esta sesión local.
      </div>
    </div>
  );
};

export default ApiKeyScreen;
