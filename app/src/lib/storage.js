export const STORAGE_KEY = 'nudge_state_v1';

export const defaultState = {
  user: { name: 'Alex', cityLevel: 1, totalSwaps: 0, totalPauses: 0 },
  city: {
    levelName: 'Seed Village',
    buildings: [],
    weatherState: 'sunny',
    stormLevel: 0,
    lastEngagementTimestamp: new Date().toISOString(),
    missedDays: 0,
    recoveryQuestActive: false
  },
  cravings: []
};

export const loadState = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return defaultState;
    const state = JSON.parse(serialized);
    return state;
  } catch (err) {
    console.error('State load error:', err);
    return defaultState;
  }
};

export const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('State save error:', err);
  }
};

export const updateState = (updater) => {
  const current = loadState();
  const next = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
  saveState(next);
  return next;
};
