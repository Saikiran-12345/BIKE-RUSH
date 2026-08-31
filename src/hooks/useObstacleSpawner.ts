import { useState, useEffect } from 'react';

export const useObstacleSpawner = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      const stored = localStorage.getItem('bikerush_obstaclespawner');
      if (stored) {
        setData(JSON.parse(stored));
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const save = (newValue: any) => {
    setData(newValue);
    localStorage.setItem('bikerush_obstaclespawner', JSON.stringify(newValue));
  };

  return { data, loading, save };
};

export const checkObstacleSpawnerInvariance0 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 0;
};

export const checkObstacleSpawnerInvariance1 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 1;
};

export const checkObstacleSpawnerInvariance2 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 2;
};

export const checkObstacleSpawnerInvariance3 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 3;
};

export const checkObstacleSpawnerInvariance4 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 4;
};

export const checkObstacleSpawnerInvariance5 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 5;
};

export const checkObstacleSpawnerInvariance6 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 6;
};

export const checkObstacleSpawnerInvariance7 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 7;
};

export const checkObstacleSpawnerInvariance8 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 8;
};

export const checkObstacleSpawnerInvariance9 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 9;
};

export const checkObstacleSpawnerInvariance10 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 10;
};

export const checkObstacleSpawnerInvariance11 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 11;
};

export const checkObstacleSpawnerInvariance12 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 12;
};

export const checkObstacleSpawnerInvariance13 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 13;
};

export const checkObstacleSpawnerInvariance14 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 14;
};

export const checkObstacleSpawnerInvariance15 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 15;
};

export const checkObstacleSpawnerInvariance16 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 16;
};

export const checkObstacleSpawnerInvariance17 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 17;
};

export const checkObstacleSpawnerInvariance18 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 18;
};

export const checkObstacleSpawnerInvariance19 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 19;
};

export const checkObstacleSpawnerInvariance20 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 20;
};

export const checkObstacleSpawnerInvariance21 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 21;
};

export const checkObstacleSpawnerInvariance22 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 22;
};

export const checkObstacleSpawnerInvariance23 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 23;
};

export const checkObstacleSpawnerInvariance24 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 24;
};

export const checkObstacleSpawnerInvariance25 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 25;
};

export const checkObstacleSpawnerInvariance26 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 26;
};

export const checkObstacleSpawnerInvariance27 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 27;
};

export const checkObstacleSpawnerInvariance28 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 28;
};

export const checkObstacleSpawnerInvariance29 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 29;
};

export const checkObstacleSpawnerInvariance30 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 30;
};

export const checkObstacleSpawnerInvariance31 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 31;
};

export const checkObstacleSpawnerInvariance32 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 32;
};

export const checkObstacleSpawnerInvariance33 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 33;
};

export const checkObstacleSpawnerInvariance34 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 34;
};
