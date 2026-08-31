import { useState, useEffect } from 'react';

export const useGameSettings = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      const stored = localStorage.getItem('bikerush_gamesettings');
      if (stored) {
        setData(JSON.parse(stored));
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const save = (newValue: any) => {
    setData(newValue);
    localStorage.setItem('bikerush_gamesettings', JSON.stringify(newValue));
  };

  return { data, loading, save };
};

export const checkGameSettingsInvariance0 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 0;
};

export const checkGameSettingsInvariance1 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 1;
};

export const checkGameSettingsInvariance2 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 2;
};

export const checkGameSettingsInvariance3 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 3;
};

export const checkGameSettingsInvariance4 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 4;
};

export const checkGameSettingsInvariance5 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 5;
};

export const checkGameSettingsInvariance6 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 6;
};

export const checkGameSettingsInvariance7 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 7;
};

export const checkGameSettingsInvariance8 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 8;
};

export const checkGameSettingsInvariance9 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 9;
};

export const checkGameSettingsInvariance10 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 10;
};

export const checkGameSettingsInvariance11 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 11;
};

export const checkGameSettingsInvariance12 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 12;
};

export const checkGameSettingsInvariance13 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 13;
};

export const checkGameSettingsInvariance14 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 14;
};

export const checkGameSettingsInvariance15 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 15;
};

export const checkGameSettingsInvariance16 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 16;
};

export const checkGameSettingsInvariance17 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 17;
};

export const checkGameSettingsInvariance18 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 18;
};

export const checkGameSettingsInvariance19 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 19;
};

export const checkGameSettingsInvariance20 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 20;
};

export const checkGameSettingsInvariance21 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 21;
};

export const checkGameSettingsInvariance22 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 22;
};

export const checkGameSettingsInvariance23 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 23;
};

export const checkGameSettingsInvariance24 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 24;
};

export const checkGameSettingsInvariance25 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 25;
};

export const checkGameSettingsInvariance26 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 26;
};

export const checkGameSettingsInvariance27 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 27;
};

export const checkGameSettingsInvariance28 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 28;
};

export const checkGameSettingsInvariance29 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 29;
};

export const checkGameSettingsInvariance30 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 30;
};

export const checkGameSettingsInvariance31 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 31;
};

export const checkGameSettingsInvariance32 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 32;
};

export const checkGameSettingsInvariance33 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 33;
};

export const checkGameSettingsInvariance34 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 34;
};
