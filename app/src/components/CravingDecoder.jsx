import { useState, useEffect } from 'react';
import { decodeCravingWithAI } from '../lib/ai';
import { addBuilding, triggerStormIncrement } from '../lib/cityEngine';
import { ArrowRight, Loader2, Zap, Droplets, HeartPulse, Key } from 'lucide-react';

export default function CravingDecoder({ onNavigate }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [missingKey, setMissingKey] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');

  useEffect(() => {
    if (!localStorage.getItem('GROQ_API_KEY') && !import.meta.env.VITE_GROQ_API_KEY) {
      setMissingKey(true);
    }
  }, []);

  const handleDecode = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    setResult(null);
    
    try {
      // Artificial minimum delay so the user feels the "AI thinking"
      const [aiResponse] = await Promise.all([
        decodeCravingWithAI(input),
        new Promise(r => setTimeout(r, 1200))
      ]);
      setResult(aiResponse);
    } catch (err) {
      if (err.message === "MISSING_API_KEY") {
        setMissingKey(true);
      } else {
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    if (apiKeyInput.trim()) {
      localStorage.setItem('GROQ_API_KEY', apiKeyInput.trim());
      setMissingKey(false);
    }
  };

  const handleTakeSwap = () => {
    addBuilding('market');
    onNavigate('city');
  };

  const handleAteItAnyway = () => {
    triggerStormIncrement();
    onNavigate('city');
  };

  if (missingKey) {
    return (
      <div className="h-full flex flex-col justify-center pb-20 animate-in fade-in zoom-in-95 duration-300">
        <form onSubmit={handleSaveKey} className="space-y-6">
          <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-lg border border-[var(--color-brand-bg-dim)]">
            <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-4">
              <Key size={24} />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-brand-text)] mb-2">API Key Required</h3>
            <p className="text-sm text-[var(--color-brand-text-muted)] mb-6 leading-relaxed">
              To decode your cravings, NUDGE needs a Groq API key. Your key is stored securely in your browser's local storage.
            </p>
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="gsk_..."
              className="w-full bg-[var(--color-brand-bg)] rounded-xl p-4 border border-transparent focus:border-[var(--color-brand-primary)] focus:ring-0 outline-none text-[var(--color-brand-text)] transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={!apiKeyInput.trim()}
            className="w-full bg-[var(--color-brand-primary)] text-white py-4 rounded-full font-bold text-lg shadow-lg disabled:opacity-50 transition-all flex justify-center"
          >
            Save & Continue
          </button>
        </form>
      </div>
    );
  }

  if (result) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[var(--color-brand-bg-dim)]">
          <div className="flex items-center justify-between mb-4">
            <span className="bg-[var(--color-brand-reward)]/20 text-[var(--color-brand-text)] px-3 py-1 rounded-full text-xs font-label uppercase tracking-wider">
              {result.cravingCategory || 'Insight'}
            </span>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i < (result.satisfactionScore/2) ? 'bg-[var(--color-brand-reward)]' : 'bg-gray-200'}`} />
              ))}
            </div>
          </div>
          
          <h3 className="text-sm font-label text-[var(--color-brand-outline)] mb-1">ROOT CAUSE</h3>
          <p className="text-lg font-medium text-[var(--color-brand-text)] mb-6">{result.rootCause}</p>
          
          <div className="bg-[var(--color-brand-bg)] rounded-xl p-4 mb-6">
            <h3 className="text-sm font-label text-[var(--color-brand-primary)] mb-1">YOUR SWAP</h3>
            <p className="text-xl font-bold text-[var(--color-brand-primary-dark)]">{result.swap}</p>
          </div>
          
          <p className="text-sm text-[var(--color-brand-text-muted)] italic leading-relaxed">
            "{result.scienceNote}"
          </p>
        </div>

        <div className="space-y-3">
          <button 
            onClick={() => onNavigate('pause')}
            className="w-full bg-[var(--color-brand-bg-dim)] text-[var(--color-brand-text)] py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-300 transition-colors"
          >
            Start 5-Min Pause
          </button>
          <button 
            onClick={handleTakeSwap}
            className="w-full bg-[var(--color-brand-primary)] text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[var(--color-brand-primary-dark)] transition-colors"
          >
            I'll go for the swap <ArrowRight size={18} />
          </button>
          <button 
            onClick={handleAteItAnyway}
            className="w-full py-4 text-sm font-medium text-[var(--color-brand-outline)] hover:text-[var(--color-brand-cta)] transition-colors"
          >
            I ate it anyway
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col justify-center pb-20">
      <form onSubmit={handleDecode} className="space-y-6">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I really want a huge bag of salty chips right now..."
          className="w-full h-40 bg-white rounded-[var(--radius-card)] p-6 shadow-inner border-2 border-transparent focus:border-[var(--color-brand-primary)] focus:ring-0 resize-none text-lg text-[var(--color-brand-text)] placeholder:text-gray-400 transition-all"
        />
        
        <button
          disabled={!input.trim() || loading}
          type="submit"
          className="w-full bg-[var(--color-brand-cta)] text-white py-4 rounded-full font-bold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <><Loader2 className="animate-spin" /> Decoding...</>
          ) : (
            'Decode Craving'
          )}
        </button>
      </form>
    </div>
  );
}
