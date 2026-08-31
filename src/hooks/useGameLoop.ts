import { useState, useEffect } from 'react';

export const useGameLoop = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      const stored = localStorage.getItem('bikerush_gameloop');
      if (stored) {
        setData(JSON.parse(stored));
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const save = (newValue: any) => {
    setData(newValue);
    localStorage.setItem('bikerush_gameloop', JSON.stringify(newValue));
  };

  return { data, loading, save };
};

export const checkGameLoopInvariance0 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 0;
};

export const checkGameLoopInvariance1 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 1;
};

export const checkGameLoopInvariance2 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 2;
};

export const checkGameLoopInvariance3 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 3;
};

export const checkGameLoopInvariance4 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 4;
};

export const checkGameLoopInvariance5 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 5;
};

export const checkGameLoopInvariance6 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 6;
};

export const checkGameLoopInvariance7 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 7;
};

export const checkGameLoopInvariance8 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 8;
};

export const checkGameLoopInvariance9 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 9;
};

export const checkGameLoopInvariance10 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 10;
};

export const checkGameLoopInvariance11 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 11;
};

export const checkGameLoopInvariance12 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 12;
};

export const checkGameLoopInvariance13 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 13;
};

export const checkGameLoopInvariance14 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 14;
};

export const checkGameLoopInvariance15 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 15;
};

export const checkGameLoopInvariance16 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 16;
};

export const checkGameLoopInvariance17 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 17;
};

export const checkGameLoopInvariance18 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 18;
};

export const checkGameLoopInvariance19 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 19;
};

export const checkGameLoopInvariance20 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 20;
};

export const checkGameLoopInvariance21 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 21;
};

export const checkGameLoopInvariance22 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 22;
};

export const checkGameLoopInvariance23 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 23;
};

export const checkGameLoopInvariance24 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 24;
};

export const checkGameLoopInvariance25 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 25;
};

export const checkGameLoopInvariance26 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 26;
};

export const checkGameLoopInvariance27 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 27;
};

export const checkGameLoopInvariance28 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 28;
};

export const checkGameLoopInvariance29 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 29;
};

export const checkGameLoopInvariance30 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 30;
};

export const checkGameLoopInvariance31 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 31;
};

export const checkGameLoopInvariance32 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 32;
};

export const checkGameLoopInvariance33 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 33;
};

export const checkGameLoopInvariance34 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 34;
};
