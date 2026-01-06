
import React, { useState } from 'react';

interface AuthScreenProps {
  onLogin: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified "authentication" for the purpose of the demo
    if (password === 'oracle' || password === 'nomagic') {
      onLogin();
    } else {
      setError('Invalid Access Key. Hint: "nomagic"');
    }
  };

  return (
    <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 p-8 rounded-lg shadow-2xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-tighter uppercase mb-2">No Magic <span className="text-neutral-500">No Method</span></h1>
        <p className="text-neutral-500 text-sm mono">Enter the restricted environment</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs uppercase mono text-neutral-400 mb-2">Access Key</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-neutral-700 p-3 rounded focus:border-white transition-colors outline-none text-white"
            placeholder="••••••••"
          />
          {error && <p className="text-red-500 text-xs mt-2 mono">{error}</p>}
        </div>

        <button 
          type="submit"
          className="w-full bg-white text-black font-bold py-3 rounded uppercase tracking-widest hover:bg-neutral-200 transition-colors"
        >
          Initialize Session
        </button>
      </form>
    </div>
  );
};

export default AuthScreen;
