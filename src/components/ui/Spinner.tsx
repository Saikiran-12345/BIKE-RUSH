import React from 'react';
import { cn } from '@/utils/cn';

export interface SpinnerProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Spinner: React.FC<SpinnerProps> = ({ 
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

export const SpinnerVariant0: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant1: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant2: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant3: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant4: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant5: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant6: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant7: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant8: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant9: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant10: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant11: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant12: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant13: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant14: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant15: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant16: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant17: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant18: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant19: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant20: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant21: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant22: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant23: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant24: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant25: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant26: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant27: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant28: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant29: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant30: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant31: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant32: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant33: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant34: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant35: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant36: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant37: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant38: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant39: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SpinnerVariant40: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SpinnerVariant41: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SpinnerVariant42: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SpinnerVariant43: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SpinnerVariant44: React.FC<SpinnerProps> = (props) => {
  return <Spinner {...props} className={cn(props.className, "opacity-0.9")} />;
};
