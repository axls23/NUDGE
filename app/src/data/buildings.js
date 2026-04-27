// Building definitions mapping to SVG assets (we will use generic SVGs for the demo)
export const BUILDINGS = {
  market: { 
    type: 'market', 
    label: 'Market Stall',
    color: 'var(--color-brand-reward)', // Amber
    roofColor: 'var(--color-brand-cta)' // Terracotta
  },
  tower: { 
    type: 'tower', 
    label: 'Resilience Tower',
    color: '#8B9E6E', 
    roofColor: 'var(--color-brand-primary)' 
  },
  park: { 
    type: 'park', 
    label: 'Green Park',
    color: 'var(--color-brand-primary-light)', 
    roofColor: 'transparent'
  }
};

export const preseedDemoState = () => {
  const { loadState, saveState, defaultState } = require('../lib/storage');
  let state = loadState();
  
  if (state.city.buildings.length === 0) {
    // Seed some initial buildings to make the city look nice
    state.city.buildings = [
      { id: 1, type: 'market', earnedAt: new Date(Date.now() - 86400000).toISOString() },
      { id: 2, type: 'tower', earnedAt: new Date(Date.now() - 40000000).toISOString() },
      { id: 3, type: 'market', earnedAt: new Date().toISOString() },
    ];
    state.user.totalSwaps = 2;
    state.user.totalPauses = 1;
    state.city.levelName = 'Seed Village';
    saveState(state);
  }
};
