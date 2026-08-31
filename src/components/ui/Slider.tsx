import React from 'react';
import { cn } from '@/utils/cn';

export interface SliderProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Slider: React.FC<SliderProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  isActive, 
  isDisabled,
  className,
  children,
  ...props 
}) => {
  const baseStyle = "transition-all duration-200 flex items-center justify-center";
  return (
    <div className={cn(baseStyle, className, isDisabled && "opacity-50 pointer-events-none")} {...props as any}>
      {children}
    </div>
  );
};

export const SliderVariant0: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant1: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant2: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant3: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant4: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant5: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant6: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant7: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant8: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant9: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant10: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant11: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant12: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant13: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant14: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant15: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant16: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant17: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant18: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant19: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant20: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant21: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant22: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant23: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant24: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant25: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant26: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant27: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant28: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant29: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant30: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant31: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant32: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant33: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant34: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant35: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant36: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant37: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant38: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant39: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SliderVariant40: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SliderVariant41: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SliderVariant42: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SliderVariant43: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SliderVariant44: React.FC<SliderProps> = (props) => {
  return <Slider {...props} className={cn(props.className, "opacity-0.9")} />;
};
