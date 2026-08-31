import React from 'react';
import { cn } from '@/utils/cn';

export interface ErrorStateProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ 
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

export const ErrorStateVariant0: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant1: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant2: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant3: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant4: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant5: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant6: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant7: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant8: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant9: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant10: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant11: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant12: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant13: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant14: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant15: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant16: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant17: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant18: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant19: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant20: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant21: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant22: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant23: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant24: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant25: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant26: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant27: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant28: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant29: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant30: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant31: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant32: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant33: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant34: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant35: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant36: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant37: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant38: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant39: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ErrorStateVariant40: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ErrorStateVariant41: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ErrorStateVariant42: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ErrorStateVariant43: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ErrorStateVariant44: React.FC<ErrorStateProps> = (props) => {
  return <ErrorState {...props} className={cn(props.className, "opacity-0.9")} />;
};
