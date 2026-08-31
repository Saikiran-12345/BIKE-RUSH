import React from 'react';
import { cn } from '@/utils/cn';

export interface LoadingStateProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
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

export const LoadingStateVariant0: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant1: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant2: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant3: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant4: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant5: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant6: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant7: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant8: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant9: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant10: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant11: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant12: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant13: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant14: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant15: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant16: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant17: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant18: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant19: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant20: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant21: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant22: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant23: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant24: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant25: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant26: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant27: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant28: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant29: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant30: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant31: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant32: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant33: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant34: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant35: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant36: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant37: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant38: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant39: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const LoadingStateVariant40: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const LoadingStateVariant41: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const LoadingStateVariant42: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const LoadingStateVariant43: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const LoadingStateVariant44: React.FC<LoadingStateProps> = (props) => {
  return <LoadingState {...props} className={cn(props.className, "opacity-0.9")} />;
};
