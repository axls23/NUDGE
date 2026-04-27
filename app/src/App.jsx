import { useState, useEffect } from 'react';
import { Brain, Wind, Building2, User } from 'lucide-react';
import CravingDecoder from './components/CravingDecoder';
import CityView from './components/CityView';
import PauseGame from './components/PauseGame';
import { loadState, saveState } from './lib/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState('decoder');
  const [state, setState] = useState(null);

  useEffect(() => {
    // Seed initial demo data if empty
    let current = loadState();
    if (current.city.buildings.length === 0) {
      current.city.buildings = [
        { id: 1, type: 'market', earnedAt: new Date().toISOString() },
        { id: 2, type: 'tower', earnedAt: new Date().toISOString() }
      ];
      saveState(current);
    }
    setState(current);
  }, []);

  if (!state) return <div className="p-8 text-center">Loading NUDGE...</div>;

  const NavButton = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex flex-col items-center justify-center w-full py-3 space-y-1 transition-colors ${
        activeTab === id ? 'text-[var(--color-brand-primary)]' : 'text-[var(--color-brand-outline)]'
      }`}
    >
      <Icon size={24} strokeWidth={activeTab === id ? 2.5 : 2} />
      <span className="text-[10px] uppercase font-label tracking-wider">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[var(--color-brand-bg)] shadow-2xl overflow-hidden relative">
      {/* Header */}
      <header className="px-6 pt-12 pb-4">
        <h1 className="text-2xl font-bold text-[var(--color-brand-text)] font-sans">NUDGE</h1>
        {activeTab === 'decoder' && <p className="text-[var(--color-brand-text-muted)] mt-1">What is your body asking for?</p>}
        {activeTab === 'city' && <p className="text-[var(--color-brand-text-muted)] mt-1">Level {state.city.levelName}</p>}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-6 pb-24 hide-scrollbar">
        {activeTab === 'decoder' && <CravingDecoder onNavigate={setActiveTab} />}
        {activeTab === 'pause' && <PauseGame onComplete={() => setActiveTab('city')} />}
        {activeTab === 'city' && <CityView />}
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-[var(--color-brand-bg-dim)] flex items-center justify-between px-2 pb-safe">
        <NavButton id="decoder" icon={Brain} label="Craving" />
        <NavButton id="pause" icon={Wind} label="Pause" />
        <NavButton id="city" icon={Building2} label="My City" />
        <NavButton id="profile" icon={User} label="Profile" />
      </nav>
    </div>
  );
}
