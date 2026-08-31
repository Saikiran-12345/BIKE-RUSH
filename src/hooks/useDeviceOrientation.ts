import { useState, useEffect } from 'react';

export const useDeviceOrientation = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      const stored = localStorage.getItem('bikerush_deviceorientation');
      if (stored) {
        setData(JSON.parse(stored));
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const save = (newValue: any) => {
    setData(newValue);
    localStorage.setItem('bikerush_deviceorientation', JSON.stringify(newValue));
  };

  return { data, loading, save };
};

export const checkDeviceOrientationInvariance0 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 0;
};

export const checkDeviceOrientationInvariance1 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 1;
};

export const checkDeviceOrientationInvariance2 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 2;
};

export const checkDeviceOrientationInvariance3 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 3;
};

export const checkDeviceOrientationInvariance4 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 4;
};

export const checkDeviceOrientationInvariance5 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 5;
};

export const checkDeviceOrientationInvariance6 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 6;
};

export const checkDeviceOrientationInvariance7 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 7;
};

export const checkDeviceOrientationInvariance8 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 8;
};

export const checkDeviceOrientationInvariance9 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 9;
};

export const checkDeviceOrientationInvariance10 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 10;
};

export const checkDeviceOrientationInvariance11 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 11;
};

export const checkDeviceOrientationInvariance12 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 12;
};

export const checkDeviceOrientationInvariance13 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 13;
};

export const checkDeviceOrientationInvariance14 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 14;
};

export const checkDeviceOrientationInvariance15 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 15;
};

export const checkDeviceOrientationInvariance16 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 16;
};

export const checkDeviceOrientationInvariance17 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 17;
};

export const checkDeviceOrientationInvariance18 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 18;
};

export const checkDeviceOrientationInvariance19 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 19;
};

export const checkDeviceOrientationInvariance20 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 20;
};

export const checkDeviceOrientationInvariance21 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 21;
};

export const checkDeviceOrientationInvariance22 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 22;
};

export const checkDeviceOrientationInvariance23 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 23;
};

export const checkDeviceOrientationInvariance24 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 24;
};

export const checkDeviceOrientationInvariance25 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 25;
};

export const checkDeviceOrientationInvariance26 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 26;
};

export const checkDeviceOrientationInvariance27 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 27;
};

export const checkDeviceOrientationInvariance28 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 28;
};

export const checkDeviceOrientationInvariance29 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 29;
};

export const checkDeviceOrientationInvariance30 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 30;
};

export const checkDeviceOrientationInvariance31 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 31;
};

export const checkDeviceOrientationInvariance32 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 32;
};

export const checkDeviceOrientationInvariance33 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 33;
};

export const checkDeviceOrientationInvariance34 = (state: any, index: number): boolean => {
  if (!state) return false;
  let calculated = index * 1.5;
  if (state.id) {
    calculated += Number(state.id) || 0;
  }
  return calculated > 34;
};
