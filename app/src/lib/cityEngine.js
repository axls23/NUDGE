import { updateState } from './storage';

export const LEVEL_THRESHOLDS = [
  { level: 1, minActions: 0, name: 'Seed Village' },
  { level: 2, minActions: 8, name: 'Growing Town' },
  { level: 3, minActions: 20, name: 'Thriving City' },
  { level: 4, minActions: 40, name: 'Flourishing Metropolis' },
  { level: 5, minActions: 70, name: 'Utopian City' },
];

export const calculateWeatherState = (stormLevel, recoveryActive) => {
  if (recoveryActive) return 'storm-eye';
  if (stormLevel === 0) return 'sunny';
  if (stormLevel === 1) return 'cloudy';
  if (stormLevel === 2) return 'rainy';
  if (stormLevel >= 3) return 'stormy';
  return 'sunny';
};

export const getCityLevel = (totalActions) => {
  let currentLevel = LEVEL_THRESHOLDS[0];
  for (const t of LEVEL_THRESHOLDS) {
    if (totalActions >= t.minActions) {
      currentLevel = t;
    }
  }
  return currentLevel;
};

// Actions
export const addBuilding = (type) => {
  return updateState((state) => {
    const totalActions = state.user.totalSwaps + state.user.totalPauses + 1; // Increment actions
    const levelInfo = getCityLevel(totalActions);
    
    // Decrement storm on healthy action
    const newStormLevel = Math.max(0, state.city.stormLevel - 1);
    
    return {
      ...state,
      user: {
        ...state.user,
        totalSwaps: state.user.totalSwaps + (type === 'market' ? 1 : 0),
        totalPauses: state.user.totalPauses + (type === 'tower' ? 1 : 0)
      },
      city: {
        ...state.city,
        levelName: levelInfo.name,
        stormLevel: newStormLevel,
        weatherState: calculateWeatherState(newStormLevel, state.city.recoveryQuestActive),
        lastEngagementTimestamp: new Date().toISOString(),
        missedDays: 0, // Reset on engagement
        buildings: [
          ...state.city.buildings,
          { id: Date.now(), type, earnedAt: new Date().toISOString() }
        ]
      }
    };
  });
};

export const triggerStormIncrement = () => {
  return updateState((state) => {
    const newStormLevel = Math.min(4, state.city.stormLevel + 1);
    const needsRecovery = newStormLevel >= 3;
    
    return {
      ...state,
      city: {
        ...state.city,
        stormLevel: newStormLevel,
        recoveryQuestActive: needsRecovery,
        weatherState: calculateWeatherState(newStormLevel, needsRecovery)
      }
    };
  });
};

export const completeRecovery = () => {
  return updateState((state) => ({
    ...state,
    city: {
      ...state.city,
      stormLevel: 0,
      recoveryQuestActive: false,
      weatherState: 'rainbow', // Trigger sequence
      missedDays: 0,
      lastEngagementTimestamp: new Date().toISOString()
    }
  }));
};
