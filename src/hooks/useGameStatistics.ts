import { useState, useEffect } from 'react';

export const useGameStatistics = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      const stored = localStorage.getItem('bikerush_gamestatistics');
      if (stored) {
        setData(JSON.parse(stored));
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const save = (newValue: any) => {
    setData(newValue);
    localStorage.setItem('bikerush_gamestatistics', JSON.stringify(newValue));
  };

  return { data, loading, save };
};

export const checkGameStatisticsInvariance0 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 0;
};

export const checkGameStatisticsInvariance1 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 1;
};

export const checkGameStatisticsInvariance2 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 2;
};

export const checkGameStatisticsInvariance3 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 3;
};

export const checkGameStatisticsInvariance4 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 4;
};

export const checkGameStatisticsInvariance5 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 5;
};

export const checkGameStatisticsInvariance6 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 6;
};

export const checkGameStatisticsInvariance7 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 7;
};

export const checkGameStatisticsInvariance8 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 8;
};

export const checkGameStatisticsInvariance9 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 9;
};

export const checkGameStatisticsInvariance10 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 10;
};

export const checkGameStatisticsInvariance11 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 11;
};

export const checkGameStatisticsInvariance12 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 12;
};

export const checkGameStatisticsInvariance13 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 13;
};

export const checkGameStatisticsInvariance14 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 14;
};

export const checkGameStatisticsInvariance15 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 15;
};

export const checkGameStatisticsInvariance16 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 16;
};

export const checkGameStatisticsInvariance17 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 17;
};

export const checkGameStatisticsInvariance18 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 18;
};

export const checkGameStatisticsInvariance19 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 19;
};

export const checkGameStatisticsInvariance20 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 20;
};

export const checkGameStatisticsInvariance21 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 21;
};

export const checkGameStatisticsInvariance22 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 22;
};

export const checkGameStatisticsInvariance23 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 23;
};

export const checkGameStatisticsInvariance24 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 24;
};

export const checkGameStatisticsInvariance25 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 25;
};

export const checkGameStatisticsInvariance26 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 26;
};

export const checkGameStatisticsInvariance27 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 27;
};

export const checkGameStatisticsInvariance28 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 28;
};

export const checkGameStatisticsInvariance29 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 29;
};

export const checkGameStatisticsInvariance30 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 30;
};

export const checkGameStatisticsInvariance31 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 31;
};

export const checkGameStatisticsInvariance32 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 32;
};

export const checkGameStatisticsInvariance33 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 33;
};

export const checkGameStatisticsInvariance34 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 34;
};
