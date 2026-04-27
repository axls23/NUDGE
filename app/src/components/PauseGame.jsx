import { useState, useEffect } from 'react';
import { addBuilding } from '../lib/cityEngine';

export default function PauseGame({ onComplete }) {
  const [phase, setPhase] = useState('intro'); // intro -> breathing -> checkin
  const [breathPhase, setBreathPhase] = useState('Inhale'); // Inhale -> Hold -> Exhale
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (phase !== 'breathing') return;

    const cycle = async () => {
      setBreathPhase('Inhale');
      await new Promise(r => setTimeout(r, 4000));
      setBreathPhase('Hold');
      await new Promise(r => setTimeout(r, 7000));
      setBreathPhase('Exhale');
      await new Promise(r => setTimeout(r, 8000));
      
      setCycles(c => {
        const next = c + 1;
        if (next >= 3) {
          setPhase('checkin');
          addBuilding('tower'); // Earn a tower for completing the pause
        }
        return next;
      });
    };

    cycle();
    const interval = setInterval(cycle, 19000);
    return () => clearInterval(interval);
  }, [phase]);

  if (phase === 'intro') {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-8 animate-in fade-in">
        <div className="w-32 h-32 rounded-full bg-[var(--color-brand-primary-light)]/30 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-[var(--color-brand-primary)]/20" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-[var(--color-brand-text)]">5-Minute Pause</h2>
          <p className="text-[var(--color-brand-text-muted)] max-w-[250px]">
            Cravings usually pass in a few minutes. Let's breathe and build a Resilience Tower for your city.
          </p>
        </div>
        <button 
          onClick={() => setPhase('breathing')}
          className="w-full bg-[var(--color-brand-primary)] text-white py-4 rounded-full font-bold shadow-lg"
        >
          Begin Breathing
        </button>
      </div>
    );
  }

  if (phase === 'checkin') {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-8 animate-in slide-in-from-right">
        <div className="w-24 h-24 rounded-2xl bg-[var(--color-brand-reward)] flex items-center justify-center shadow-lg">
          <span className="text-4xl">🏗️</span>
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-[var(--color-brand-text)]">Tower Built!</h2>
          <p className="text-[var(--color-brand-text-muted)]">Check in: did the craving pass?</p>
        </div>
        <div className="w-full space-y-3">
          <button 
            onClick={onComplete}
            className="w-full bg-[var(--color-brand-primary)] text-white py-4 rounded-full font-bold shadow-lg"
          >
            Yes, I feel better
          </button>
          <button 
            onClick={onComplete}
            className="w-full bg-[var(--color-brand-bg-dim)] text-[var(--color-brand-text)] py-4 rounded-full font-bold"
          >
            Mostly, I'll be okay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[var(--color-brand-text)] mb-2">{breathPhase}</h2>
        <p className="text-[var(--color-brand-outline)] font-label uppercase tracking-widest text-sm">
          Cycle {cycles + 1} of 3
        </p>
      </div>
      
      <div className="relative w-64 h-64 flex items-center justify-center">
        <div 
          className="absolute w-full h-full rounded-full border-4 border-[var(--color-brand-primary-light)]/30"
        />
        <div 
          className="absolute bg-[var(--color-brand-primary)] rounded-full transition-all ease-in-out"
          style={{
            width: breathPhase === 'Inhale' ? '100%' : breathPhase === 'Exhale' ? '30%' : '100%',
            height: breathPhase === 'Inhale' ? '100%' : breathPhase === 'Exhale' ? '30%' : '100%',
            transitionDuration: breathPhase === 'Inhale' ? '4000ms' : breathPhase === 'Exhale' ? '8000ms' : '7000ms',
            opacity: breathPhase === 'Hold' ? 0.8 : 0.4
          }}
        />
      </div>
    </div>
  );
}
